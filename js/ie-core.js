/* =====================================================================
   AXIOM · IELTS Studio — core
   Registries for the content files, the question engine (TRUE/FALSE/NOT
   GIVEN, YES/NO/NOT GIVEN, multiple choice, choose TWO, matching, gap
   filling), scoring with a rough band estimate, saved progress (S.ielts)
   and the vocabulary trainer (Leitner boxes).
   Content files call IETOPIC / IELISTEN / IEW1 / IEW2 / IERTEST.
   Practice texts stay in English (it is an English exam); everything
   around them is in English, Russian and Uzbek.
   ===================================================================== */
(function(){
var IE=window.IE=window.IE||{topics:[],listen:[],w1:[],w2:[],rtests:[],ltests:[]};
/* extra content for a topic (more articles, model essays, prompts, ideas); it may arrive before or after the topic */
IE.pend=IE.pend||{};
function addTo(t,o){["arts","samples","write","phrases","vocab"].forEach(function(k){if(o[k]&&o[k].length)t[k]=(t[k]||[]).concat(o[k])});
 if(o.ideas){t.ideas=t.ideas||{};["sides","facts"].forEach(function(k){if(o.ideas[k])t.ideas[k]=(t.ideas[k]||[]).concat(o.ideas[k])})}
 if(o.cat&&!t.cat)t.cat=o.cat}
window.IETOPIC=function(id,o){o.id=id;IE.topics.push(o);if(IE.pend[id]){IE.pend[id].forEach(function(x){addTo(o,x)});delete IE.pend[id]}};
window.IEMORE=function(id,o){var t=null;for(var i=0;i<IE.topics.length;i++)if(IE.topics[i].id===id)t=IE.topics[i];if(t)addTo(t,o);else(IE.pend[id]=IE.pend[id]||[]).push(o)};
IE.samplesOf=function(t){return [t.sample].concat(t.samples||[]).filter(Boolean)};
/* the big content packs (new topics, articles, more essays) load only when the Studio opens */
IE.PACKS=IE.PACKS||[];IE.packsOK=false;
IE.ensure=function(){if(IE.packsOK)return Promise.resolve();if(!IE.PACKS.length){IE.packsOK=true;return Promise.resolve()}if(IE._ld)return IE._ld;
 IE._ld=new Promise(function(done){var left=IE.PACKS.length,end=function(){if(IE.packsOK)return;IE.packsOK=true;done()},fin=function(){if(--left<=0)end()};
  setTimeout(end,25000);
  IE.PACKS.forEach(function(src){var sc=document.createElement("script");sc.src=src;sc.async=false;sc.onload=fin;sc.onerror=function(){try{console.warn("IELTS pack failed: "+src)}catch(e){}fin()};document.head.appendChild(sc)})});
 return IE._ld};
window.IELISTEN=function(id,o){o.id=id;IE.listen.push(o)};
window.IEW1=function(id,o){o.id=id;IE.w1.push(o)};
window.IEW2=function(id,o){o.id=id;IE.w2.push(o)};
window.IERTEST=function(id,o){o.id=id;IE.rtests.push(o)};
window.IELTEST=function(id,o){o.id=id;IE.ltests.push(o)};
IE.find=function(list,id){var L=IE[list]||[];for(var i=0;i<L.length;i++)if(L[i].id===id)return L[i];return null};

/* ---------- language helpers ---------- */
IE.lang=function(){var l=typeof LANG==="function"?LANG():(window.S&&S.uiLang)||"en";return l==="ru"||l==="uz"?l:"en"};
IE.tx=function(o){return o==null?"":typeof o==="object"&&!Array.isArray(o)?(o[IE.lang()]||o.en||""):String(o)};
IE.t3=function(en,ru,uz){var l=IE.lang();return l==="ru"?ru:l==="uz"?uz:en};
/* count + noun with the right plural: IE.pl(n,"essay","essays","эссе-1","эссе-2..4","эссе-5..",uz) */
IE.pl=function(n,e1,eN,r1,r2,r5,uz){var l=IE.lang(),v=Math.abs(+n||0);if(l==="uz")return uz;if(l==="ru"){var a=v%10,b=v%100;return a===1&&b!==11?r1:a>=2&&a<=4&&(b<12||b>14)?r2:r5}return v===1?e1:eN};
IE.esc=function(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")};

/* ---------- saved progress ---------- */
IE.st=function(){if(!window.S)window.S={};var s=S.ielts;if(!s||typeof s!=="object")s=S.ielts={};s.sc=s.sc||{};s.v=s.v||{};s.d=s.d||{};s.seen=s.seen||{};s.tg=s.tg||7;s.xpd=s.xpd||{};return s};
IE.save=function(){try{saveS()}catch(e){}};
IE.today=function(){return Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)};
IE.xp=function(n,key){if(!n)return;var s=IE.st();if(key){if(s.xpd[key])return;s.xpd[key]=1}try{addXp(n)}catch(e){IE.save()}};
IE.record=function(key,score,total){var s=IE.st(),old=s.sc[key];if(!old||score>=old.s)s.sc[key]={s:score,n:total,at:Date.now()};else old.last=score;IE.save()};

/* ---------- rough band estimate (scaled to 40 questions) ---------- */
var LB=[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[0,0]];
var RB=[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[0,0]];
IE.band=function(kind,score,total){if(!total)return 0;var raw=Math.round(score*40/total),T=kind==="reading"?RB:LB;for(var i=0;i<T.length;i++)if(raw>=T[i][0])return T[i][1];return 0};

/* ---------- answer checking ---------- */
var NUMW={one:1,two:2,three:3};
IE.norm=function(s){return String(s==null?"":s).toLowerCase().replace(/[’‘`ʼ]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g," ").replace(/^[\s"'.,;:!?()-]+|[\s"'.,;:!?()]+$/g,"").replace(/\s*([:/.-])\s*/g,"$1").trim()};
IE.words=function(s){return String(s||"").trim().split(/\s+/).filter(function(w){return w&&!/^[-–—]$/.test(w)}).length};
IE.limit=function(n){if(!n)return 0;var m=/(ONE|TWO|THREE)\s+WORDS?/i.exec(n);return m?NUMW[m[1].toLowerCase()]:0};
IE.gapOK=function(q,val){var v=IE.norm(val);if(!v)return false;var lim=IE.limit(q.n);if(lim){var wc=IE.words(String(val).replace(/\b\d+([.:,]\d+)*\b/g,""));if(wc>lim)return false}
 return (q.a||[]).some(function(x){var n=IE.norm(x);return n===v||n.replace(/^(the|a|an) /,"")===v.replace(/^(the|a|an) /,"")})};

/* ---------- question engine ----------
   q types: {t:"h",h,i}  header with instructions
            {t:"tfng"|"ynng",s,a:"T|F|NG" / "Y|N|NG",x}
            {t:"mcq",q,o:[],a:index,x}
            {t:"multi",q,o:[],a:[i,j],x}          one mark per correct choice
            {t:"match",q,o:[],items:[{s,a}],x,lab}  choose from a list (letters / roman numerals)
            {t:"gap",s:"text with ___",a:[accepted],n:"ONE WORD …",x}
   Numbering runs through the whole set; multi counts as a.length marks. */
var ROMAN=["i","ii","iii","iv","v","vi","vii","viii","ix","x","xi","xii"];
IE.letter=function(i,kind){return kind==="roman"?ROMAN[i]:"ABCDEFGHIJKL"[i]};
IE.marks=function(qs){var n=0;(qs||[]).forEach(function(q){if(q.t==="h")return;if(q.t==="multi")n+=q.a.length;else if(q.t==="match")n+=q.items.length;else n++});return n};

IE.renderQs=function(qs,key){var num=0,h='<div class="ieq-set" data-key="'+IE.esc(key)+'">';
 (qs||[]).forEach(function(q,qi){
  if(q.t==="h"){h+='<div class="ieq-head"><b>'+IE.esc(q.h)+'</b>'+(q.i?'<span>'+q.i+'</span>':'')+(q.box?'<div class="ieq-box prose">'+q.box+'</div>':'')+'</div>';return}
  if(q.t==="tfng"||q.t==="ynng"){num++;var opts=q.t==="tfng"?[["T","TRUE"],["F","FALSE"],["NG","NOT GIVEN"]]:[["Y","YES"],["N","NO"],["NG","NOT GIVEN"]];
   h+='<div class="ieq" data-qi="'+qi+'"><div class="ieq-n">'+num+'</div><div class="ieq-b"><p class="ieq-s">'+q.s+'</p><div class="ieq-seg">'+opts.map(function(o){return '<button type="button" data-v="'+o[0]+'">'+o[1]+'</button>'}).join("")+'</div><div class="ieq-fb"></div></div></div>';return}
  if(q.t==="mcq"){num++;h+='<div class="ieq" data-qi="'+qi+'"><div class="ieq-n">'+num+'</div><div class="ieq-b"><p class="ieq-s">'+q.q+'</p><div class="ieq-opts">'+q.o.map(function(o,i){return '<button type="button" data-v="'+i+'"><i>'+"ABCDEFG"[i]+'</i><span>'+o+'</span></button>'}).join("")+'</div><div class="ieq-fb"></div></div></div>';return}
  if(q.t==="multi"){var a=num+1;num+=q.a.length;h+='<div class="ieq ieq-multi" data-qi="'+qi+'"><div class="ieq-n">'+a+'–'+num+'</div><div class="ieq-b"><p class="ieq-s">'+q.q+'</p><div class="ieq-opts">'+q.o.map(function(o,i){return '<button type="button" data-v="'+i+'"><i>'+"ABCDEFG"[i]+'</i><span>'+o+'</span></button>'}).join("")+'</div><div class="ieq-fb"></div></div></div>';return}
  if(q.t==="match"){h+='<div class="ieq ieq-match" data-qi="'+qi+'">'+(q.q?'<p class="ieq-s ieq-mq">'+q.q+'</p>':'')+(q.o&&q.list!==false?'<ol class="ieq-list prose">'+q.o.map(function(o,i){return '<li><b>'+IE.letter(i,q.lab)+'</b> '+o+'</li>'}).join("")+'</ol>':'')+
   q.items.map(function(it,ii){num++;return '<div class="ieq-mi" data-ii="'+ii+'"><div class="ieq-n">'+num+'</div><div class="ieq-b"><label class="ieq-ml"><span class="ieq-s">'+it.s+'</span><select><option value="">—</option>'+q.o.map(function(o,i){return '<option value="'+i+'">'+IE.letter(i,q.lab)+'</option>'}).join("")+'</select></label><div class="ieq-fb"></div></div></div>'}).join("")+'</div>';return}
  if(q.t==="gap"){num++;var parts=String(q.s).split("___"),inp='<input class="ieq-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="'+num+'" placeholder="'+num+'">';
   h+='<div class="ieq ieq-gap" data-qi="'+qi+'"><div class="ieq-n">'+num+'</div><div class="ieq-b"><p class="ieq-s">'+parts[0]+inp+(parts[1]||"")+'</p>'+(q.n?'<small class="ieq-lim">'+IE.esc(q.n)+'</small>':'')+'<div class="ieq-fb"></div></div></div>';return}
 });
 return h+'</div>'};

IE.bindQs=function(root){root.querySelectorAll(".ieq-seg,.ieq-opts").forEach(function(g){var multi=!!g.closest(".ieq-multi");g.querySelectorAll("button").forEach(function(b){b.onclick=function(){if(g.closest(".ieq").classList.contains("done"))return;
   if(multi){b.classList.toggle("on");var on=g.querySelectorAll("button.on");var max=(g.closest(".ieq").getAttribute("data-max")|0)||2;if(on.length>max)b.classList.remove("on")}
   else{g.querySelectorAll("button").forEach(function(x){x.classList.remove("on")});b.classList.add("on")}}})})};

/* checks every question in root; returns {score,total,items:[…]} and paints feedback */
IE.check=function(root,qs){var score=0,total=0,res=[];
 root.querySelectorAll(".ieq").forEach(function(box){var q=qs[+box.getAttribute("data-qi")];if(!q)return;box.classList.add("done");
  function fb(el,ok,ans,x){el.innerHTML='<span class="'+(ok?"ok":"bad")+'">'+(ok?"✓ "+IE.t3("Correct","Верно","Toʻgʻri"):"✗ "+IE.t3("Answer: ","Ответ: ","Javob: ")+'<b>'+ans+'</b>')+'</span>'+(x?'<span class="ieq-x prose">'+x+'</span>':'')}
  if(q.t==="tfng"||q.t==="ynng"){total++;var on=box.querySelector(".ieq-seg button.on"),v=on?on.getAttribute("data-v"):"",ok=v===q.a;if(ok)score++;
   box.querySelectorAll(".ieq-seg button").forEach(function(b){b.disabled=true;if(b.getAttribute("data-v")===q.a)b.classList.add("ok");else if(b===on)b.classList.add("bad")});
   var full={T:"TRUE",F:"FALSE",NG:"NOT GIVEN",Y:"YES",N:"NO"}[q.a];fb(box.querySelector(".ieq-fb"),ok,full,q.x);res.push(ok);box.classList.add(ok?"right":"wrong");return}
  if(q.t==="mcq"){total++;var on2=box.querySelector(".ieq-opts button.on"),v2=on2?+on2.getAttribute("data-v"):-1,ok2=v2===q.a;if(ok2)score++;
   box.querySelectorAll(".ieq-opts button").forEach(function(b){b.disabled=true;var i=+b.getAttribute("data-v");if(i===q.a)b.classList.add("ok");else if(b===on2)b.classList.add("bad")});
   fb(box.querySelector(".ieq-fb"),ok2,"ABCDEFG"[q.a],q.x);res.push(ok2);box.classList.add(ok2?"right":"wrong");return}
  if(q.t==="multi"){var chosen=[].map.call(box.querySelectorAll(".ieq-opts button.on"),function(b){return +b.getAttribute("data-v")}),got=0;
   q.a.forEach(function(i){total++;if(chosen.indexOf(i)>-1){got++;score++}});
   box.querySelectorAll(".ieq-opts button").forEach(function(b){b.disabled=true;var i=+b.getAttribute("data-v");if(q.a.indexOf(i)>-1)b.classList.add("ok");else if(b.classList.contains("on"))b.classList.add("bad")});
   fb(box.querySelector(".ieq-fb"),got===q.a.length,q.a.map(function(i){return "ABCDEFG"[i]}).join(" + ")+(got&&got<q.a.length?" ("+got+"/"+q.a.length+")":""),q.x);res.push(got===q.a.length);box.classList.add(got===q.a.length?"right":"wrong");return}
  if(q.t==="match"){box.querySelectorAll(".ieq-mi").forEach(function(mi){var it=q.items[+mi.getAttribute("data-ii")],sel=mi.querySelector("select"),v=sel.value===""?-1:+sel.value,ok=v===it.a;total++;if(ok)score++;sel.disabled=true;
    mi.classList.add(ok?"right":"wrong");fb(mi.querySelector(".ieq-fb"),ok,IE.letter(it.a,q.lab),it.x);res.push(ok)});if(q.x)box.insertAdjacentHTML("beforeend",'<div class="ieq-x prose">'+q.x+'</div>');return}
  if(q.t==="gap"){total++;var inp=box.querySelector(".ieq-in"),val=inp.value,ok3=IE.gapOK(q,val);if(ok3)score++;inp.disabled=true;
   var note="";if(!ok3&&val&&IE.limit(q.n)&&IE.words(val.replace(/\b\d+([.:,]\d+)*\b/g,""))>IE.limit(q.n))note=IE.t3(" (too many words for the limit)"," (слов больше, чем разрешено)"," (soʻzlar chegaradan koʻp)");
   fb(box.querySelector(".ieq-fb"),ok3,IE.esc(q.a[0])+note,q.x);res.push(ok3);box.classList.add(ok3?"right":"wrong");return}
 });
 return {score:score,total:total,items:res}};

/* the standard "check" footer: button + result line; onDone(result) */
IE.checkBar=function(root,qs,key,kind,onDone){var bar=document.createElement("div");bar.className="ieq-bar";
 bar.innerHTML='<button class="btn pri ieq-go">'+ic("check")+'<span>'+IE.t3("Check answers","Проверить ответы","Javoblarni tekshirish")+'</span></button><button class="btn ieq-retry" hidden>'+ic("refresh")+'<span>'+IE.t3("Try again","Ещё раз","Qayta urinish")+'</span></button><div class="ieq-res" aria-live="polite"></div>';
 root.appendChild(bar);
 bar.querySelector(".ieq-go").onclick=function(){var r=IE.check(root,qs),first=!IE.st().sc[key];IE.record(key,r.score,r.total);
  var b=kind?IE.band(kind,r.score,r.total):0,pct=r.total?Math.round(r.score*100/r.total):0;
  bar.querySelector(".ieq-res").innerHTML='<b>'+r.score+' / '+r.total+'</b> · '+pct+'%'+(b?' · <span class="ie-band">'+IE.t3("rough band ","примерно band ","taxminiy band ")+b+'</span><small>'+IE.t3("scaled to a 40-question test; real tests vary slightly","пересчёт на тест из 40 вопросов; в реальных тестах шкала немного отличается","40 savollik testga hisoblangan; haqiqiy testlarda shkala biroz farq qiladi")+'</small>':'');
  this.hidden=true;bar.querySelector(".ieq-retry").hidden=false;if(first)IE.xp(r.score,"set:"+key);try{qsfx(pct>=70?"select":"hurt")}catch(e){}
  if(onDone)onDone(r);var f=root.querySelector(".ieq.wrong,.ieq-mi.wrong");if(f&&f.scrollIntoView)f.scrollIntoView({block:"center",behavior:"smooth"})};
 bar.querySelector(".ieq-retry").onclick=function(){if(onDone&&onDone.retry)onDone.retry();else{try{router()}catch(e){location.reload()}}};
 return bar};

/* ---------- vocabulary (Leitner boxes) ---------- */
var GAP=[0,1,3,7,16,35];
IE.vocabAll=function(topicId){var out=[];IE.topics.forEach(function(t){if(topicId&&t.id!==topicId)return;(t.vocab||[]).forEach(function(v,i){out.push({id:t.id+":"+i,topic:t,w:v[0],pos:v[1],def:v[2],ex:v[3],ru:v[4],uz:v[5]})})});return out};
IE.vstate=function(id){var s=IE.st().v[id];return s?{box:s[0],due:s[1]}:null};
IE.vdue=function(topicId){var d=IE.today();return IE.vocabAll(topicId).filter(function(v){var s=IE.vstate(v.id);return s&&s.due<=d})};
IE.vnew=function(topicId){return IE.vocabAll(topicId).filter(function(v){return !IE.vstate(v.id)})};
IE.vgrade=function(id,g){var s=IE.st(),cur=s.v[id]||[0,0],box=cur[0];box=g===0?1:g===1?Math.max(1,box):g===2?Math.min(5,box+1):Math.min(5,box+2);s.v[id]=[box,IE.today()+GAP[box]];
 var key="v:"+IE.today();s.xpd[key]=(s.xpd[key]|0)+1;if(g>=2&&s.xpd[key]<=30){try{addXp(1)}catch(e){}}IE.save()};
IE.vlearned=function(){var n=0,v=IE.st().v;for(var k in v)if(v[k][0]>=3)n++;return n};

/* ---------- small helpers for pages ---------- */
IE.wc=function(text){return String(text||"").trim()?String(text).trim().split(/\s+/).length:0};
IE.shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
IE.fmtTime=function(sec){sec=Math.max(0,Math.round(sec));return Math.floor(sec/60)+":"+("0"+sec%60).slice(-2)};
/* a countdown that survives re-renders; returns stop() */
IE.timer=function(el,sec,onEnd){var end=Date.now()+sec*1000,id;function tick(){if(!el.isConnected){clearInterval(id);return}var left=(end-Date.now())/1000;el.textContent=IE.fmtTime(left);el.classList.toggle("low",left<120);if(left<=0){clearInterval(id);if(onEnd)onEnd()}}tick();id=setInterval(tick,500);return function(){clearInterval(id)}};
})();
