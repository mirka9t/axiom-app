/* =====================================================================
   AXIOM 3D — the interface shell
   · one navigation everywhere: Universe · Learn · Quests · Library · Me
     (a slim rail on computers, a bottom bar with Axi in the middle on
     phones); every other page lives in the "All pages" sheet;
   · the 3D universe behind every page: each subject opens over its own
     landmark, long reading freezes the picture to save battery;
   · Axilotti is the 3D model everywhere — with the skin and outfit you
     chose — instead of the flat drawing;
   · the 3D quality switch in Settings.
   Loaded after every older layer and before x3-home.js.
   ===================================================================== */
var X3S=S.x3=S.x3||{};X3S.films=X3S.films||{};X3S.shards=X3S.shards||{};X3S.seen=X3S.seen||{};X3S.claim=X3S.claim||{};
var X3UI=window.X3UI=(function(){
var B=window.X3BOOT||{flat:true},U={},RT=document.documentElement,BD=document.body;
U.boot=B;
U.live=function(){return !!(window.X3&&X3.ready&&!B.flat)};
U.phone=function(){return innerWidth<=900};
U.save=function(){S.x3=X3S;saveS()};

/* ---------- language chosen on the first screen ---------- */
if(B.lang&&(!S.uiLang||(B.langPicked&&S.uiLang!==B.lang))){S.uiLang=B.lang;try{localStorage.setItem("axq_lang",B.lang)}catch(e){}saveS()}
RT.lang=LANG();
if(typeof QBOOT!=="undefined"&&(!location.hash||location.hash==="#"||location.hash==="#/"))QBOOT=0; /* open on the universe, on phones too */
if(S.seenVer!==undefined||S.xp===0)S.seenVer=typeof AXV!=="undefined"?AXV:S.seenVer;

S.seenHelp=1; /* the guide opens when asked for (All pages → Help), not by itself */

/* ---------- the old flat backgrounds are retired ---------- */
try{if(typeof NXC!=="undefined"&&NXC.off)NXC.off()}catch(e){}
try{["set","mode"].forEach(function(k){if(QW&&QW[k])QW[k]=function(){}});if(QW&&QW.stop)QW.stop()}catch(e){}
["qworld","nxCosmos"].forEach(function(i){var x=el(i);if(x)x.remove()});

/* ---------- icons ---------- */
Object.assign(ICONS,{universe:"M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z M3.6 16.6C1.9 13.9 5 9.3 10.500 6.300S21.700 4.700 20.400 7.400 M20.400 7.400C22.100 10.100 19 14.700 13.500 17.700S2.300 19.300 3.600 16.600",
  learn:"M3 6.500c3-1.300 6-1.300 9 .7 3-2 6-2 9-.7V19c-3-1.300-6-1.300-9 .7-3-2-6-2-9-.7z M12 7.200v12.500",
  flagq:"M6 21V4 M6 5c4-2.500 7 2 12-.5v9C13 16 10 11.500 6 14",
  me:"M12 12.500a4.200 4.200 0 1 0 0-8.400 4.200 4.200 0 0 0 0 8.400z M4.500 20.500c1-4 4-5.600 7.500-5.600s6.500 1.600 7.500 5.600",
  film:"M4 5h16v14H4z M8 5v14 M16 5v14 M4 9.700h4 M4 14.300h4 M16 9.700h4 M16 14.300h4",
  fly:"M21 3 10.500 13.500 M21 3l-6.500 18-4-7.500L3 9.500z",
  recenter:"M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z M12 2.500v3 M12 18.500v3 M2.500 12h3 M18.500 12h3",
  layers:"M12 3.500 21 8l-9 4.500L3 8z M3.500 12.200 12 16.500l8.500-4.300 M3.500 16.400 12 20.700l8.500-4.300",
  cap:"M2.500 9.500 12 5l9.500 4.500L12 14z M6.500 11.700V16c0 1.200 2.500 2.500 5.500 2.500s5.500-1.300 5.500-2.500v-4.300 M21.500 9.500v5",
  lantern:"M9 3h6 M12 3v2 M7.500 7.500h9l1 11h-11z M6 21h12 M12 10.500c1.800 1.700 1.800 3.300 0 5-1.800-1.700-1.800-3.300 0-5z",
  copy:"M9 9h11v11H9z M5 15H4V4h11v1",close:"M6 6l12 12 M18 6 6 18"});
U.SYSIC={S:"atom",M:"sigma",A:"cap",R:"layers",T:"code"};

/* ---------- Axilotti in 3D ---------- */
var SPR={},wait={},BASE="assets3d/axi/",MO={happy:1,cheer:1,think:1,wow:1,sad:1,sleep:1,wave:1},HAS={wizard:1,doppi:1,halo:1,helmet:1,glasses:1,scarf:1,jetpack:1,crown:1,cap:1,phones:1,star:1};
function worn(){var e=S.eq||{},o=S.own||{},f=[];["head","face","neck","back"].forEach(function(k){if(e[k]&&HAS[e[k]]&&o[e[k]])f.push(e[k])});return f}
function skin(){try{return (typeof nxSkinCur==="function"?nxSkinCur():"")||""}catch(e){return ""}}
U.look=function(){var f=worn(),l=typeof axiLook==="function"?axiLook():"";if(l&&HAS[l]&&!(S.eq&&S.eq.head&&f.indexOf(S.eq.head)>-1))f.push(l);return {skin:skin(),fit:f}};
function pic(mood,head,sk,fit){var key=[mood,head?1:0,sk,fit.join("+")].join("|"),def=BASE+mood+(head?"-h":"")+".webp";if(!sk&&!fit.length)return [def,""];if(SPR[key])return [SPR[key],""];
  if(U.live()&&!wait[key]){wait[key]=1;X3.portrait({mood:mood,head:head,skin:sk,fit:fit,px:384}).then(function(u){SPR[key]=u;document.querySelectorAll('image[data-k="'+key+'"]').forEach(function(i){i.setAttribute("href",u);i.removeAttribute("data-k")})}).catch(function(){})}return [def,key]}
U.pic=function(mood,o){o=o||{};var w=U.look();return pic(MO[mood]?mood:"happy",!!o.head,o.skin===undefined?w.skin:o.skin,o.fit||w.fit)};
AXI=function(mood,size,cls,look){size=size||120;var m=MO[mood]?mood:mood==="excited"?"cheer":"happy",f=worn(),hat=S.eq&&S.eq.head&&f.indexOf(S.eq.head)>-1,l=look===undefined?(typeof axiLook==="function"?axiLook():""):look;if(!hat&&l&&HAS[l])f.push(l);var p=pic(m,size<=48,skin(),f);
  return '<svg class="axi x3a '+(cls||"")+' m-'+m+'" viewBox="0 0 200 200" width="'+size+'" height="'+size+'" aria-hidden="true"><image href="'+p[0]+'"'+(p[1]?' data-k="'+p[1]+'"':'')+' width="200" height="200"/></svg>'};
window.AXI=AXI;
var TRC={"t-gold":"#ffd36b","t-mint":"#7cf0c2","t-rose":"#ff7ab6","t-ice":"#9fd6ff"};
U.dress=function(){if(!U.live())return;X3.axi("dress",U.look());var t=S.eq&&S.eq.trail;X3.trailColor(t&&TRC[t]?TRC[t]:"#c8b0ff")};
if(typeof uSkinApply==="function"){var _sk=uSkinApply;uSkinApply=function(){if(B.flat)_sk.apply(this,arguments);U.dress()}}

/* the picture is centred in the part of the screen the rail leaves free */
U.fit=function(){if(U.live())X3.inset(U.phone()?0:88)};addEventListener("resize",function(){setTimeout(U.fit,160)});
/* called once by x3-boot.js when the first screen has gone */
U.opened=function(){AXDB.start().catch(function(){});U.fit();if(U.live()){X3.start();setTimeout(function(){X3.more().then(function(){var i=0,L=[S.usys||"S","S","M","T"];(function nx(){var k=L[i++];if(!k)return;if(/^[SMT]$/.test(k))X3.isle(k).then(function(){setTimeout(nx,900)},function(){});else nx()})()}).catch(function(){})},600)}};

/* ---------- light in the citadel: every finished lesson lights windows ---------- */
U.lessons=function(){return Object.keys(S.lessons||{}).length};
U.litPct=function(){var n=U.lessons();return n<=0?0:Math.min(1,1-Math.pow(1-Math.min(1,n/420),1.7))};
U.lit=function(){if(U.live())X3.lit(.40+.60*U.litPct())};

/* ---------- where are we? ---------- */
var LEARN=/^(coach|units|unit|lesson|practice|quiz|boss|cert|realm|textbook|textbooks|coursemap|psypath|psydict|cards|srs|plan|qb|mock|diag|drill|think|lab|formulas|sheet|glossary|strategy|review|review-run|run|revise|study|notebook|notes|saved|archive|reads|read|ielts|python|journey|daily|bank|forever|copybook|words|tests)$/;
U.tab=function(){var p=(location.hash||"#/").replace(/^#\/?/,"").split(/[/?]/)[0];if(p==="world")return "world";if(p==="admin")return U.phone()?"me":"admin";if(p==="")return "learn";if(/^(quests|cinema)$/.test(p))return "quests";if(/^(library|book|reader)$/.test(p))return "library";if(LEARN.test(p))return "learn";return "me"};
var NAVI=function(){return [["world","#/world","universe",T3("Universe","Вселенная","Koinot")],["learn","#/","learn",T3("Learn","Учёба","Oʻqish")],["quests","#/quests","flagq",T3("Quests","Квесты","Kvestlar")],["library","#/library","library",T3("Library","Книги","Kitoblar")],["me","#/me","me",T3("Me","Я","Men")]]};
function badge(k){var n=0;try{if(k==="quests"&&window.X3Q&&X3ACCESS.open())n=X3Q.ready();if((k==="admin"||(k==="me"&&U.phone()))&&window.X3PEND)n=X3PEND()}catch(e){}return n?'<em class="xn-b">'+(n>9?"9+":n)+'</em>':''}
function link(x,cur){return '<a href="'+x[1]+'" data-t="'+x[0]+'"'+(cur===x[0]?' class="on" aria-current="page"':'')+'>'+ic(x[2])+'<span>'+x[3]+'</span>'+badge(x[0])+'</a>'}
U.paintNav=function(){var cur=U.tab(),N=NAVI(),rail=el("x3rail"),tb=el("tabbar"),face=U.pic("happy",{head:1});
  var axi='<button type="button" class="xn-axi" onclick="X3UI.chat()" aria-label="'+T3("Ask Axilotti","Спросить Аксилотти","Aksilottidan soʻrash")+'"><span class="xn-face"><svg viewBox="0 0 200 200"><image href="'+face[0]+'"'+(face[1]?' data-k="'+face[1]+'"':'')+' width="200" height="200"/></svg></span><span>'+T3("Ask Axi","Акси","Axi")+'</span></button>';
  if(rail)rail.innerHTML='<a class="xn-logo" href="#/world" aria-label="AXIOM">'+(B.MARK||"").replace(/xbg|xbl/g,"r$&")+'</a><div class="xn-l">'+N.concat(AXDB.admin?[["admin","#/admin","shieldOk",T3("Admin","Админ","Admin")]]:[]).map(function(x){return link(x,cur)}).join("")+'</div><div class="xn-f"><button type="button" onclick="searchOpen()">'+ic("search")+'<span>'+T3("Search","Поиск","Qidiruv")+'</span></button><button type="button" onclick="X3UI.menu(true)">'+ic("grid")+'<span>'+T3("All pages","Все разделы","Barchasi")+'</span></button>'+axi+'</div>';
  if(tb){tb.className="tabbar x3dock";tb.innerHTML=link(N[0],cur)+link(N[1],cur)+axi+link(N[2],cur)+link(N[4],cur)}};
window.axMobileBar=U.paintNav;
U.chat=function(q){try{if(window.AXC&&AXC.open&&!q)chatClose();else chatOpen(q)}catch(e){}};

/* ---------- top bar on pages ---------- */
U.chips=function(){var st=typeof uStreak==="function"?uStreak():0;return '<a class="xc" href="#/streak" title="'+T3("Day streak","Серия дней","Kunlik seriya")+'">'+ic("flame")+'<b>'+st+'</b></a><a class="xc" href="#/shop" title="'+T3("Ganymedes","Ганимеды","Ganimedlar")+'">'+GEM(17)+'<b>'+fmtN(S.gany||0)+'</b></a>'};
U.paintTop=function(){var tt=el("tbTools");if(!tt)return;var c=el("x3chips");if(!c){c=document.createElement("div");c.id="x3chips";tt.parentNode.insertBefore(c,tt.nextSibling)}c.innerHTML=U.chips()+'<button type="button" class="xc xc-i" onclick="searchOpen()" aria-label="'+T3("Search","Поиск","Qidiruv")+'">'+ic("search")+'</button>'};

/* ---------- "All pages": the old side menu as one roomy sheet ---------- */
U.menu=function(on){if(on===undefined)on=!BD.classList.contains("x3-menu");if(on){try{navInit()}catch(e){}}BD.classList.toggle("x3-menu",on);var s=document.querySelector(".side");if(!s)return;
  if(!s.querySelector(".xm-top")){s.insertAdjacentHTML("afterbegin",'<div class="xm-top"><b></b><button type="button" class="xc xc-i" onclick="X3UI.menu(false)" aria-label="Close">'+ic("close")+'</button></div>')}
  s.querySelector(".xm-top b").textContent=T3("All pages","Все разделы","Barcha sahifalar");s.querySelectorAll(".ngrp").forEach(function(g){g.classList.add("open")});if(on){s.scrollTop=0;var f=s.querySelector(".xm-top button");if(f)f.focus()}};
moreSheet=function(){U.menu(true)};drawerOpen=function(){U.menu(true)};
document.addEventListener("click",function(e){if(!BD.classList.contains("x3-menu"))return;if(e.target.closest(".side a[href]")||(!e.target.closest(".side")&&!e.target.closest("[onclick*='X3UI.menu']")&&!e.target.closest(".modal")))U.menu(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&BD.classList.contains("x3-menu"))U.menu(false)});

/* ---------- the universe behind a page ---------- */
var READ=/^(lesson|read|reader|book|textbook|practice|quiz|run|review-run|mock|cards|srs|qb|notebook|copybook|admin|checkout|sheet|formulas|think|drill|lab|study|boss)$/;
U.scene=function(p){if(!U.live())return;var r=p[0]||"";if(r==="world"){return}
  var f=null,sys=null;try{if(/^(realm|coach|units|unit|lesson|practice|quiz|boss|cards|cert|textbook|coursemap|psypath|psydict|ielts)$/.test(r)){f=r==="coach"||r==="units"?"math":r==="ielts"?"ielts":QCUR;sys=uSysOf(f).id}}catch(e){}
  var place=sys||"home",focus=f&&X3.FOCUS[f]?f:null;if(/^(library|book|reader|reads)$/.test(r)){place="A";focus="library"}if(r==="archive"){place="R";focus="lab-archive"}
  var read=READ.test(r);X3.jump(place,focus).catch(function(){});X3.settle(1500);X3.mode(read?"read":r==="realm"||r==="coach"?"hero":"page")};

/* ---------- after every page change ---------- */
NX.on("route",function(p){BD.classList.toggle("x3-world",p[0]==="world");BD.setAttribute("data-route",p[0]||"learn");U.paintNav();U.paintTop();if(p[0]!=="world"){try{X3HOME.hide()}catch(e){}U.scene(p)}U.menu(false);U.lit();if(!p.length){var t=el("tbTitle");if(t)t.textContent=T3("Learn","Учёба","Oʻqish")}});
navInit=(function(f){return function(){var r=f.apply(this,arguments);try{U.paintNav();U.paintTop()}catch(e){}return r}})(navInit);
if(typeof chatClose==="function"){chatClose=(function(f){return function(){var r=f.apply(this,arguments);setTimeout(U.paintNav,260);return r}})(chatClose)}
(function(){var tb=el("tabbar");if(tb&&tb.parentNode!==BD)BD.appendChild(tb)})();

/* ---------- 3D quality in Settings ---------- */
settingsOpen=(function(f){return function(){var r=f.apply(this,arguments);try{var box=document.querySelector(".modal:last-of-type .set")||[].slice.call(document.querySelectorAll(".modal .set")).pop();if(box&&!box.querySelector(".x3q")){var cur=B.q||"auto",O=[["auto",T3("Auto","Авто","Avto")],["hi",T3("High","Высокое","Yuqori")],["mid",T3("Medium","Среднее","Oʻrta")],["lo",T3("Low","Низкое","Past")],["off",T3("Off","Выкл.","Oʻchiq")]];
  box.insertAdjacentHTML("afterbegin",'<div class="setrow x3q"><div><b>'+T3("3D universe","3D-вселенная","3D koinot")+'</b><small>'+T3("Lower it if the picture stutters or the battery drains; Off shows a still picture.","Уменьши, если картинка тормозит или садится батарея; «Выкл.» — неподвижная картинка.","Tasvir qotsa yoki batareya tez tugasa, pasaytir; «Oʻchiq» — harakatsiz rasm.")+'</small></div><div class="seg">'+O.map(function(o){return '<button type="button" class="'+(o[0]===cur?"on":"")+'" data-q3="'+o[0]+'">'+o[1]+'</button>'}).join("")+'</div></div>');
  box.querySelectorAll("[data-q3]").forEach(function(b){b.onclick=function(){var q=b.getAttribute("data-q3"),was=B.q||"auto";try{localStorage.setItem("axiom3d_q",q)}catch(e){}B.q=q;box.querySelectorAll("[data-q3]").forEach(function(x){x.classList.toggle("on",x===b)});if(q==="off"||was==="off"||!U.live()){location.reload();return}X3.quality(q)}});
  /* the 3D switch goes first under "Universe"; switches for the retired flat background, side menu and floating button go away */
  setTimeout(function(){var u=el("axs-uni"),q=box.querySelector(".x3q");if(u&&q&&u.children[0])u.insertBefore(q,u.children[0].nextSibling);box.querySelectorAll('[data-qw],[data-sd],[data-sp],[data-v="classic"],#vBuddy').forEach(function(x){var r=x.closest(".setrow");if(r)r.remove()})},40)}}catch(e){}return r}})(settingsOpen);

/* ---------- finished a lesson? the citadel answers ---------- */
NX.on("lesson",function(){U.lit();if(U.live())setTimeout(function(){X3.axi("play","cheer")},300)});

U.link=link;return U})();
