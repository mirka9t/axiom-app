/* =====================================================================
   AXIOM 3D — quests (#/quests)
   · Today: three small quests, new every day, picked to mix learning,
     practice and exploring; finishing all three opens a bonus;
   · This week: three longer ones;
   · The Five Stars: a story with a chapter for each star S·M·A·R·T and a
     finale at the citadel. Every step is real learning — a lesson, a
     passed quiz, a beaten boss — never a purchase, never a countdown.
   Progress is read from what the app already records, so everything a
   learner did before this version counts. Rewards are taken by hand.
   Kept in S.x3 (saved and synced with the rest of the progress).
   ===================================================================== */
var X3Q=window.X3Q=(function(){
var Q={};
function n(o){return Object.keys(o||{}).length}
function q80(){var c=0,q=S.quiz||{};for(var k in q)if(q[k]>=80)c++;return c}
function bosses(){var c=0,b=S.qboss||{};for(var k in b)if(b[k]&&b[k].win)c++;return c}
function shards(){return window.X3HOME?X3HOME.shardTotal():0}
function streak(){return Math.max(S.bestStreak||0,(S.streak&&S.streak.c)||0)}
function monday(){var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d}
function iso(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}

/* ---------- counters that start fresh each day and week ---------- */
function day(){var t=dayStr(),d=X3S.day;if(!d||d.d!==t)d=X3S.day={d:t,l0:n(S.lessons),q0:q80(),b0:bosses(),s0:shards(),chat:0,got:{}};return d}
function week(){var t=iso(monday()),w=X3S.week;if(!w||w.d!==t)w=X3S.week={d:t,l0:n(S.lessons),b0:bosses(),q0:q80(),got:{}};return w}
function daysThisWeek(){var c=0,m=monday();for(var i=0;i<7;i++){var k=new Date(m);k.setDate(m.getDate()+i);var x=(S.log||{})[iso(k)];if(x&&(x.xp||x.q))c++}return c}
NX.on("chat",function(){day().chat++;Q.check()});

/* ---------- today's pool ---------- */
var POOL={
 lesson:["bookOpen",tri("Finish a lesson","Пройди урок","Bitta dars tugat"),1,15,function(){return n(S.lessons)-day().l0},"continue"],
 lesson2:["bookOpen",tri("Finish 2 lessons","Пройди 2 урока","2 ta dars tugat"),2,25,function(){return n(S.lessons)-day().l0},"continue"],
 ask10:["pen",tri("Answer 10 questions","Ответь на 10 вопросов","10 ta savolga javob ber"),10,15,function(){return (S.days&&S.days[dayStr()])||0},"#/qb"],
 quiz:["target",tri("Pass a unit quiz with 80%","Сдай тест раздела на 80%","Boʻlim testini 80% bilan topshir"),1,25,function(){return q80()-day().q0},"continue"],
 boss:["swords",tri("Defeat a boss","Победи босса","Bossni yeng"),1,25,function(){var d=(S.qday||{})[dayStr()];return (d&&d.b)||0},"#/world"],
 min:["timer",tri("Study for 10 minutes","Позанимайся 10 минут","10 daqiqa shugʻullan"),10,15,function(){return Math.floor((S.nx&&S.nx.min&&S.nx.min[dayStr()])||0)},"continue"],
 stars:["universe",tri("Visit 2 stars","Побывай у 2 звёзд","2 ta yulduzga bor"),2,10,function(){return X3S.dv&&X3S.dv.d===dayStr()?n(X3S.dv.v):0},"#/world"],
 shard:["sparkle4",tri("Collect 5 star shards in flight","Собери 5 звёздных осколков в полёте","Parvozda 5 ta yulduz parchasi yigʻ"),5,15,function(){return shards()-day().s0},"fly"],
 axi:["chat",tri("Ask Axilotti a question","Задай вопрос Аксилотти","Aksilottiga savol ber"),1,10,function(){return day().chat},"chat"]};
function pick(){var d=dayStr(),h=0,i;for(i=0;i<d.length;i++)h=(h*31+d.charCodeAt(i))>>>0;var a=["lesson","lesson2"][h%2],b=["ask10","quiz","min"][(h>>3)%3],cs=X3UI.live()&&shards()<60?["stars","shard","axi","boss"]:["stars","axi","boss"];return [a,b,cs[(h>>6)%cs.length]]}
Q.today=function(){return pick().map(function(k){var p=POOL[k],v=Math.max(0,Math.min(p[2],p[4]()));return {id:"d:"+k,key:k,icon:p[0],name:T(p[1]),need:p[2],have:v,gn:p[3],done:v>=p[2],got:!!day().got[k],act:p[5]}})};
Q.weekly=function(){var w=week();return [["l","bookOpen",tri("Finish 5 lessons","Пройди 5 уроков","5 ta dars tugat"),5,60,n(S.lessons)-w.l0,"continue"],["d","flame",tri("Learn on 4 different days","Занимайся в 4 разных дня","4 xil kunda oʻqi"),4,60,daysThisWeek(),"continue"],["b","swords",tri("Defeat 2 new bosses","Победи 2 новых боссов","2 ta yangi bossni yeng"),2,60,bosses()-w.b0,"#/world"]].map(function(x){var v=Math.max(0,Math.min(x[3],x[5]));return {id:"w:"+x[0],key:x[0],icon:x[1],name:T(x[2]),need:x[3],have:v,gn:x[4],done:v>=x[3],got:!!w.got[x[0]],act:x[6]}})};

/* ---------- the story ---------- */
function sys(id){var r={l:0,s:0,q:0,b:0};uPlanets(USYS[USYSI[id]]).forEach(function(p){if(ULABS[p])return;var q=qStats(p);r.l+=q.ld;if(q.ld)r.s++;r.q+=q.qm;r.b+=q.bw});return r}
var STORY={
 S:{name:tri("The Tree of Life","Древо жизни","Hayot daraxti"),text:tri("A tree grew from the first question ever asked about nature. Its leaves have gone dim. Every lesson brings one back.","Из первого вопроса о природе выросло дерево. Его листья потускнели. Каждый урок возвращает один из них.","Tabiat haqidagi birinchi savoldan daraxt oʻsib chiqqan. Barglari xiralashib qoldi. Har bir dars bittasini jonlantiradi."),n:20,sub:2},
 M:{name:tri("The Hall of Proof","Зал доказательств","Isbotlar saroyi"),text:tri("Nothing in this hall is taken on trust. Its arches stand only because someone proved they would.","Здесь ничего не принимают на веру. Арки стоят лишь потому, что кто-то доказал: они устоят.","Bu saroyda hech narsa shunchaki ishonchga olinmaydi. Ravoqlar turibdi, chunki kimdir ularning turishini isbotlagan."),n:20,five:1},
 A:{name:tri("The Lantern Library","Библиотека фонарей","Chiroqlar kutubxonasi"),text:tri("In the citadel every word read by someone keeps a lantern burning. Some halls are still dark.","В цитадели каждое прочитанное слово поддерживает огонь фонаря. В некоторых залах ещё темно.","Qalʼada oʻqilgan har bir soʻz bitta chiroqni yoniq tutadi. Baʼzi zallar hali qorongʻi."),n:15,sub:2},
 R:{name:tri("The Eye of the Observatory","Око обсерватории","Rasadxona koʻzi"),text:tri("The great telescope sees only as far as the question you put to it. Learn to ask better ones.","Большой телескоп видит ровно настолько далеко, насколько хорош вопрос. Научись спрашивать лучше.","Katta teleskop bergan savoling qanchalik yaxshi boʻlsa, shunchalik uzoqni koʻradi. Yaxshiroq soʻrashni oʻrgan."),n:8,sub:2},
 T:{name:tri("The City That Thinks","Думающий город","Oʻylaydigan shahar"),text:tri("A city wrote itself in code and forgot who is in charge. Remind it: people decide what machines do.","Город написал себя кодом и забыл, кто главный. Напомни ему: что делать машинам, решают люди.","Shahar oʻzini kod bilan yozdi-yu, kim boshliqligini unutdi. Eslat: mashinalar nima qilishini odamlar hal qiladi."),n:15,sub:2}};
function steps(id){if(id==="C"){var lit=["S","M","A","R","T"].filter(function(k){return Q.chapter(k).full}).length;return [
   ["c1","universe",tri("Visit all five stars","Побывай у всех пяти звёзд","Beshala yulduzga bor"),5,25,n(X3S.visit),"#/world"],
   ["c2","film",tri("Watch the story of three stars","Посмотри истории трёх звёзд","Uchta yulduz hikoyasini koʻr"),3,20,n(X3S.films),"#/cinema"],
   ["c3","sparkle4",tri("Collect 30 star shards in flight","Собери 30 звёздных осколков","30 ta yulduz parchasi yigʻ"),30,60,shards(),"fly"],
   ["c4","flame",tri("Keep a 7-day streak","Держи серию 7 дней","7 kunlik seriya saqla"),7,100,streak(),"#/streak"],
   ["c5","lantern",tri("Finish 100 lessons","Пройди 100 уроков","100 ta dars tugat"),100,250,n(S.lessons),"continue"],
   ["c6","crownf",tri("Bring back all five stars","Верни свет всем пяти звёздам","Beshala yulduz nurini qaytar"),5,500,lit,"#/quests"]]}
  var s=STORY[id],k=sys(id),nm=T(USYS[USYSI[id]].name),W="#/world/"+id;return [
   ["1","fly",tri("Land on this star","Приземлись у этой звезды","Shu yulduzga qoʻn"),1,5,X3S.visit&&X3S.visit[id]?1:0,W],
   ["2","play",tri("Finish your first lesson here","Пройди здесь первый урок","Bu yerda birinchi darsni tugat"),1,15,k.l,W],
   s.five?["3","bookOpen",tri("Finish 5 lessons here","Пройди здесь 5 уроков","Bu yerda 5 ta dars tugat"),5,25,k.l,W]:["3","planet",tri("Learn in two of its subjects","Учись в двух её предметах","Uning ikkita fanida oʻqi"),2,25,k.s,W],
   ["4","target",tri("Pass a quiz with 80%","Сдай тест на 80%","Testni 80% bilan topshir"),1,30,k.q,W],
   ["5","swords",tri("Defeat one of its bosses","Победи одного из её боссов","Uning bitta bossini yeng"),1,50,k.b,W],
   ["6","sparkles",tri("Finish "+s.n+" lessons: the star shines again","Пройди "+s.n+" уроков — звезда снова засияет","{n} ta dars tugat — yulduz yana porlaydi".replace("{n}",s.n)),s.n,120,k.l,W]]}
Q.chapter=function(id){var got=X3S.claim[id]||{},L=steps(id).map(function(x){var v=Math.max(0,Math.min(x[3],x[5]));return {id:"s:"+id+":"+x[0],key:x[0],icon:x[1],name:T(x[2]),need:x[3],have:v,gn:x[4],done:v>=x[3],got:!!got[x[0]],act:x[6]}}),d=L.filter(function(x){return x.done}).length;return {id:id,steps:L,done:d,full:d===L.length}};

/* ---------- rewards ---------- */
function all(){return Q.today().concat(Q.weekly(),["S","M","A","R","T","C"].reduce(function(a,k){return a.concat(Q.chapter(k).steps)},[]))}
Q.bonus=function(){var L=Q.today();return {done:L.every(function(x){return x.done}),got:!!day().got.bonus}};
Q.ready=function(){var c=all().filter(function(x){return x.done&&!x.got}).length,b=Q.bonus();return c+(b.done&&!b.got?1:0)};
Q.claim=function(id){var p=id.split(":"),x;if(id==="d:bonus"){var b=Q.bonus();if(!b.done||b.got)return 0;day().got.bonus=1;x={gn:30}}else{x=all().filter(function(q){return q.id===id})[0];if(!x||!x.done||x.got)return 0;if(p[0]==="d")day().got[p[1]]=1;else if(p[0]==="w")week().got[p[1]]=1;else{X3S.claim[p[1]]=X3S.claim[p[1]]||{};X3S.claim[p[1]][p[2]]=1}}
  gAdd(x.gn,"quest:"+id);if(id==="s:C:c6"&&typeof USHOPI!=="undefined"&&USHOPI.aurora){S.own.aurora=1;toast(T3("New skin: Aurora","Новый окрас: «Аврора»","Yangi rang: «Shafaq»"))}X3UI.save();try{qsfx("chest")}catch(e){}if(X3UI.live()){X3.axi("play","cheer");X3.axi("burst",40)}return x.gn};
/* a gentle note the moment something is finished */
var known=null;Q.check=function(){var now={};all().forEach(function(x){if(x.done&&!x.got)now[x.id]=x});if(known){for(var k in now)if(!known[k]){note(now[k]);break}}known=now;try{X3UI.paintNav()}catch(e){}};
function note(x){if(document.body.classList.contains("x3-film")||document.body.classList.contains("x3-booting"))return;var d=document.createElement("a");d.className="nx-ach x3-note";d.href="#/quests";d.innerHTML='<span class="nxa-ic">'+ic(x.icon)+'</span><div><small>'+T3("Quest complete","Квест выполнен","Kvest bajarildi")+'</small><b>'+esc(x.name)+'</b></div><span class="nxa-r">'+GEM(16)+'+'+x.gn+'</span>';document.body.appendChild(d);d.onclick=function(){d.remove()};setTimeout(function(){d.classList.add("out")},4200);setTimeout(function(){d.remove()},4700)}
["lesson","bossWin","route","world"].forEach(function(e){NX.on(e,function(){clearTimeout(Q._t);Q._t=setTimeout(Q.check,e==="route"?500:1500)})});

/* ---------- the page ---------- */
var open=null;
function go2(a){if(a==="continue")return uContinue();if(a==="chat")return X3UI.chat();if(a==="fly"){go("/world");setTimeout(function tryFly(){if(X3.busy)return setTimeout(tryFly,300);X3HOME.fly()},700);return}location.hash=a}Q.go=go2;
function card(x,big){return '<article class="xq-c'+(x.done?" done":"")+(x.got?" got":"")+'"><span class="xq-i">'+ic(x.got?"check":x.icon)+'</span><div class="xq-x"><b>'+esc(x.name)+'</b><div class="xq-p"><i style="width:'+Math.round(100*x.have/x.need)+'%"></i></div><small>'+fmtN(x.have)+' / '+fmtN(x.need)+'</small></div>'+act(x)+'</article>'}
function act(x){return x.got?'<span class="xq-r">'+GEM(17)+x.gn+'</span>':x.done?'<button type="button" class="x3b sm pri" data-claim="'+x.id+'">'+GEM(17)+'<span>+'+x.gn+'</span></button>':'<button type="button" class="x3b sm" data-go="'+esc(x.act)+'"><span>'+T3("Go","Вперёд","Olgʻa")+'</span></button>'}
function hours(){var d=new Date(),e=new Date(d);e.setHours(24,0,0,0);return Math.max(1,Math.round((e-d)/36e5))}
function draw(a){var td=Q.today(),b=Q.bonus(),wk=Q.weekly(),ch=["S","M","A","R","T","C"].map(function(k){return Q.chapter(k)}),r=Q.ready();
  if(!open){var f=ch.filter(function(c){return c.steps.some(function(x){return x.done&&!x.got})})[0]||ch.filter(function(c){return c.done&&!c.full})[0]||ch.filter(function(c){return !c.full})[0]||ch[5];open=f.id}
  var c=ch.filter(function(x){return x.id===open})[0],st=STORY[open],col=open==="C"?"#ffc27a":USYS[USYSI[open]].c1,nx=c.steps.filter(function(x){return !x.done})[0];
  var X=[8,25,42,59,76,92],Y=[64,30,58,24,54,22];
  a.innerHTML='<section class="x3p xq"><header class="x3h"><div><h1>'+T3("Quests","Квесты","Kvestlar")+'</h1><p>'+(r?T3(r===1?"One reward is waiting for you.":r+" rewards are waiting for you.","Наград ждут тебя: "+r+".",r+" ta mukofot seni kutyapti."):T3("Small steps for today, a long story for the whole year.","Маленькие шаги на сегодня и большая история на весь год.","Bugun uchun kichik qadamlar, butun yil uchun katta hikoya."))+'</p></div>'+AXI(r?"cheer":"happy",132,"x3h-a")+'</header>'+
   '<div class="xq-t"><section class="x3s"><div class="x3sh"><h2>'+T3("Today","Сегодня","Bugun")+'</h2><small>'+T3("New ones in "+hours()+" h","Новые через "+hours()+" ч","Yangilari "+hours()+" soatdan keyin")+'</small></div>'+td.map(card).join("")+'<div class="xq-bonus'+(b.got?" got":b.done?" done":"")+'"><span>'+ic("chest")+'</span><p>'+(b.got?T3("Bonus taken. See you tomorrow!","Бонус получен. До завтра!","Bonus olindi. Ertagacha!"):T3("Finish all three for a bonus","Выполни все три — получишь бонус","Uchalasini bajar — bonus olasan"))+'</p>'+(b.got?'':'<button type="button" class="x3b sm pri" data-claim="d:bonus"'+(b.done?"":" disabled")+'>'+GEM(17)+'<span>+30</span></button>')+'</div></section>'+
   '<section class="x3s"><div class="x3sh"><h2>'+T3("This week","На этой неделе","Shu hafta")+'</h2></div>'+wk.map(card).join("")+'</section></div>'+
   '<section class="x3s xq-st" style="--c:'+col+'"><div class="x3sh"><h2>'+T3("The Five Stars","Пять звёзд","Besh yulduz")+'</h2><small>'+T3("A story you write by learning","История, которую ты пишешь учёбой","Oʻqib yozadigan hikoyang")+'</small></div>'+
   '<div class="xq-tabs" role="tablist">'+ch.map(function(x){var C=x.id==="C",m=C?null:USYS[USYSI[x.id]];return '<button type="button" role="tab" aria-selected="'+(x.id===open)+'" class="'+(x.id===open?"on":"")+(x.full?" full":"")+'" data-ch="'+x.id+'" style="--c:'+(C?"#ffc27a":m.c1)+'"><b>'+(C?ic("crownf"):x.id)+'</b><span>'+esc(C?T3("Citadel","Цитадель","Qalʼa"):T(m.name))+'</span><i>'+x.done+'/6</i></button>'}).join("")+'</div>'+
   '<div class="xq-story"><h3>'+esc(open==="C"?T3("The Light of the Citadel","Свет цитадели","Qalʼa nuri"):T(st.name))+'</h3><p>'+esc(open==="C"?T3("When all five stars shine again, their light meets above the citadel. This is the last chapter — and it takes everything you have learned.","Когда все пять звёзд снова засияют, их свет встретится над цитаделью. Это последняя глава — и для неё понадобится всё, чему ты научился.","Beshala yulduz yana porlaganda, ularning nuri qalʼa ustida uchrashadi. Bu — soʻnggi bob va unga oʻrgangan hamma narsang kerak boʻladi."):T(st.text))+'</p></div>'+
   '<div class="xq-map"><svg viewBox="0 0 100 86" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+X.map(function(x,i){return x+","+Y[i]}).join(" ")+'"/><polyline class="v" points="'+X.slice(0,Math.max(1,c.done)).map(function(x,i){return x+","+Y[i]}).join(" ")+'"/></svg>'+c.steps.map(function(x,i){return '<div class="xq-n'+(x.done?" done":"")+(x.got?" got":"")+(nx===x?" next":"")+'" style="--x:'+X[i]+'%;--y:'+(Y[i]/86*100).toFixed(1)+'%"><span class="xq-star">'+ic(x.got?"check":x.icon)+'</span><div><b>'+esc(x.name)+'</b><small>'+(x.need>1&&!x.done?fmtN(x.have)+' / '+fmtN(x.need):x.done?(x.got?T3("Done","Готово","Bajarildi"):T3("Reward ready","Награда ждёт","Mukofot tayyor")):T3("Not yet","Впереди","Hali oldinda"))+'</small>'+(x.done&&!x.got?act(x):nx===x?act(x):'')+'</div></div>'}).join("")+'</div></section></section>';
  a.onclick=function(e){var t=e.target.closest("[data-claim],[data-go],[data-ch]");if(!t)return;if(t.dataset.ch){open=t.dataset.ch;draw(a);return}if(t.dataset.go){go2(t.dataset.go);return}var g=Q.claim(t.dataset.claim);if(g){try{confetti(50)}catch(x){}toast("+"+g+" "+gName(g));known=null;Q.check();X3UI.paintTop();draw(a)}}}
UROUTES.quests=[function(a){draw(a)},tri("Quests","Квесты","Kvestlar")];QGENERIC.quests=1;
return Q})();
