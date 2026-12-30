/* =====================================================================
   AXIOM 3D — what the student does, for the administrator
   While access is open, the app notes the learning steps: pages opened,
   questions answered (right or wrong), lessons, tests, bosses, minutes.
   They are sent together about once a minute, two small writes at a time,
   so the free database plan is enough for a whole school.
   Not recorded: what is typed to Axi, notes, or anything outside AXIOM.
   The student's own page "Me" says that this is recorded.
   ===================================================================== */
(function(){
var DB=AXDB,GAP=45000,q=[],inc={},by={},ans={},base=null,lastSend=0,timer=0,now=null,active=Date.now(),opened="";
["pointerdown","keydown","scroll","touchstart"].forEach(function(t){document.addEventListener(t,function(){active=Date.now()},{passive:true,capture:true})});
function on(){return !!(DB.user&&DB.me&&!DB.me.blocked&&!DB.admin)}
function sec(){return Math.round(DB.now()/1000)}
function add(k,r,x){if(!on()||!X3ACCESS.open())return;var e={t:sec(),k:k};if(r)e.r=String(r).slice(0,60);if(x!==undefined&&x!==null)e.x=x;q.push(e);if(q.length>60)q.shift();plan()}
function realm(uid){try{return nxRealmOfUid(uid)||(typeof qRealmOf==="function"&&qRealmOf(uid))||QCUR||"math"}catch(e){return "math"}}
function bases(){return {quiz:JSON.parse(JSON.stringify(S.quiz||{})),boss:JSON.parse(JSON.stringify(S.qboss||{})),min:(S.nx&&S.nx.min&&S.nx.min[dayStr()])||0,day:dayStr()}}
/* answers: right and wrong, by subject and by unit */
record=(function(f){return function(uid,ok){var r=f.apply(this,arguments);try{if(on()){inc.a=(inc.a||0)+1;if(ok)inc.c=(inc.c||0)+1;var m=realm(uid);by[m]=by[m]||[0,0];by[m][0]++;if(ok)by[m][1]++;ans[uid]=ans[uid]||[0,0];ans[uid][0]++;if(ok)ans[uid][1]++;plan()}}catch(e){}return r}})(record);
NX.on("lesson",function(o){if(!o)return;inc.l=(inc.l||0)+1;add("l",o.uid+"/"+o.lid)});
NX.on("chat",function(){add("c")});
function title(){var t=el("tbTitle"),h=document.querySelector("#app h1");return String((h&&h.textContent)||(t&&t.textContent)||"").trim().slice(0,70)}
NX.on("route",function(p){if(p[0]==="access"||p[0]==="admin")return;setTimeout(function(){var h=(location.hash||"#/").slice(1).split("?")[0]||"/";now={p:h.slice(0,80),t:p[0]==="world"?(p[2]?T(uPlanetMeta(p[2]).name):p[1]?T(USYS[USYSI[p[1]]].name):T3("Universe","Вселенная","Koinot")):title(),at:DB.now()};if(h!==opened&&/^\/(lesson|quiz|practice|boss|textbook|book|reader|read|mock|qb|ielts|cards|srs|drill|think|lab|coach|run)\b/.test(h))add("v",h.slice(1),now.t);opened=h;plan()},350)});

/* ---------- the short summary the admin sees in the list ---------- */
function summary(){var w={},i,k,L,sub={};for(i=0;i<14;i++){k=dayStr(-i);L=(S.log||{})[k];var m=Math.round((S.nx&&S.nx.min&&S.nx.min[k])||0);if(L||m)w[k]=[Math.max((L&&L.q)||0,(S.days&&S.days[k])||0),(L&&L.c)||0,m]}
  QORDER.forEach(function(r){try{var s=qStats(r);if(s.ld||s.qm||s.bw)sub[r]=[s.ld,s.lt,s.qm,s.bw]}catch(e){}});var bw=0;for(k in S.qboss||{})if(S.qboss[k]&&S.qboss[k].win)bw++;var qz=0;for(k in S.quiz||{})if(S.quiz[k]>=80)qz++;
  return {xp:S.xp||0,lv:level(),l:Object.keys(S.lessons||{}).length,a:S.answered||0,c:S.correctN||0,q:qz,b:bw,s:(S.streak&&S.streak.c)||0,g:S.gany||0,w:w,sub:sub}}
function changes(){var b=base||(base=bases()),k,d=dayStr();if(b.day!==d){base=b=bases();b.min=0}for(k in S.quiz||{})if(S.quiz[k]!==b.quiz[k]){inc.q=(inc.q||0)+1;q.push({t:sec(),k:"q",r:k,x:S.quiz[k]})}
  for(k in S.qboss||{}){var n=S.qboss[k]||{},o=b.boss[k]||{};if(n.win&&!o.win){inc.b=(inc.b||0)+1;q.push({t:sec(),k:"b",r:k,x:1})}else if((n.tries||0)>(o.tries||0))q.push({t:sec(),k:"b",r:k,x:0})}
  var m=(S.nx&&S.nx.min&&S.nx.min[d])||0,dm=Math.round((m-b.min)*4)/4;if(dm>0)inc.m=dm;b.quiz=Object.assign({},S.quiz);b.boss=JSON.parse(JSON.stringify(S.qboss||{}));b.min=m;for(k in ans)q.push({t:sec(),k:"a",r:k,x:ans[k]});ans={}}
function plan(){if(timer||!on())return;timer=setTimeout(send,Math.max(1500,GAP-(Date.now()-lastSend)))}
function send(){clearTimeout(timer);timer=0;if(!on())return Promise.resolve();lastSend=Date.now();var o={now:now||undefined,dev:DB.device(),lang:LANG()},open=X3ACCESS.open();if(open){changes();o.st=summary();if(q.length||Object.keys(inc).length){o.day=dayStr();o.inc=inc;o.by=by;o.ev=q}}var keep=[q,inc,by];q=[];inc={};by={};
  return DB.flush(o).catch(function(e){if(e.code!=="permission-denied"){q=keep[0].concat(q).slice(-60);for(var k in keep[1])inc[k]=(inc[k]||0)+keep[1][k];for(k in keep[2]){by[k]=by[k]||[0,0];by[k][0]+=keep[2][k][0];by[k][1]+=keep[2][k][1]}}})}
/* still here: keeps "online now" true while the student is active */
setInterval(function(){if(on()&&!document.hidden&&Date.now()-active<90000&&Date.now()-lastSend>=GAP*2)send()},15000);
document.addEventListener("visibilitychange",function(){if(document.hidden&&on()&&(q.length||Object.keys(inc).length||Object.keys(ans).length))send()});
var hello="";DB.on("me",function(){if(on()&&hello!==DB.user.uid){hello=DB.user.uid;base=bases();if(X3ACCESS.open())add("o",DB.device());setTimeout(send,2500)}});
window.X3TRACK={send:send,summary:summary};
})();
