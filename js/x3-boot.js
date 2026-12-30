/* =====================================================================
   AXIOM — start-up
   1. shows the first screen at once (language, progress, "Begin");
   2. wakes the 3D universe (js/x3.js) and, in parallel, loads the app's
      scripts from js/files.js in order; while a film plays the files are
      only fetched, never run, so nothing can make the film stutter;
   3. plays the opening film on a first visit; later visits glide
      straight into the universe.
   No WebGL, "reduce motion", or 3D switched off in Settings?
   Then the same screens are shown over a still picture.
   ===================================================================== */
(function(){
"use strict";
var W=window,D=document,R=D.documentElement,F=W.AXFILES;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
/* every file is asked for with the version number: a new version never mixes with old files */
function V(s){return s+(s.indexOf("?")<0?"?v="+F.v:"")}
function $(s,r){return (r||D).querySelector(s)}

/* ---------- who, which language, which theme ---------- */
var ses=null,users="";try{ses=sessionStorage.getItem("z800_session")||localStorage.getItem("z800_session")}catch(e){}
users=get("z800_users")||"";
/* a newcomer can look around at once: a guest profile on this device; an account can be made any time and keeps everything */
if(!ses&&users.length<4){ses="__guest";put("z800_session","__guest")}
var raw=get(ses&&ses!=="__guest"?"z800_u_"+ses:"z800")||"";
var m=/"uiLang":"(en|ru|uz)"/.exec(raw),nav=(navigator.language||"en").slice(0,2).toLowerCase();
var LANG=m?m[1]:(nav==="ru"||nav==="uz"?nav:nav==="kk"||nav==="tg"||nav==="ky"||nav==="be"?"ru":"en");
R.setAttribute("data-theme",get("z800theme")||"dark");R.lang=LANG;
var still=W.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,q=get("axiom3d_q")||"auto",embed=W.self!==W.top;
var first=!get("axiom3d_seen"),deep=/^#\/.+/.test(location.hash)&&!/^#\/world/.test(location.hash);
var B=W.X3BOOT={first:first,lang:LANG,still:still,q:q,flat:false,deep:deep,app:false,done:false};
put("axiom_intro_v1","1"); /* the old 2D introduction is replaced by the film */

var TX={
 tag:["Your Universe of Learning","Твоя вселенная знаний","Sening bilim koinoting"],
 begin:["Begin the journey","Начать путешествие","Sayohatni boshlash"],
 film:["The opening film · 32 seconds · best with sound","Вступительный фильм · 32 секунды · лучше со звуком","Ochilish filmi · 32 soniya · ovoz bilan yaxshiroq"],
 noFilm:["Skip the film","Без фильма","Filmsiz kirish"],
 enter:["Enter AXIOM","Войти в AXIOM","AXIOMga kirish"],
 skip:["Skip","Пропустить","Oʻtkazib yuborish"],
 sound:["Sound","Звук","Ovoz"],pause:["Pause","Пауза","Toʻxtatish"],
 l0:["Finding the first star","Ищем первую звезду","Birinchi yulduzni qidiryapmiz"],
 l1:["Raising the citadel","Возводим цитадель","Qalʼani koʻtaryapmiz"],
 l2:["Lighting the lanterns","Зажигаем фонари","Chiroqlarni yoqyapmiz"],
 l3:["Waking Axilotti","Будим Аксилотти","Aksilottini uygʻotyapmiz"],
 fail:["Part of AXIOM did not load. Check the connection and try again.","Часть AXIOM не загрузилась. Проверь соединение и попробуй снова.","AXIOMning bir qismi yuklanmadi. Aloqani tekshirib, qayta urin."],
 soon:["Opening your universe","Открываем твою вселенную","Koinoting ochilmoqda"],
 again:["Try again","Попробовать снова","Qayta urinish"]};
function t(k){return TX[k][B.lang==="ru"?1:B.lang==="uz"?2:0]}
B.t=t;B.V=V;

/* ---------- the brand, drawn ---------- */
var MARK='<svg class="xb-mark" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="xbg" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#4f97ff"/><stop offset=".52" stop-color="#7667ff"/><stop offset="1" stop-color="#d873ff"/></linearGradient><linearGradient id="xbl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect x="2" y="2" width="116" height="116" rx="30" fill="url(#xbg)"/><rect x="3" y="3" width="114" height="114" rx="29" fill="none" stroke="url(#xbl)" stroke-width="2"/><g fill="none" stroke="#fff" stroke-width="8.6" stroke-linecap="round" stroke-linejoin="round"><path class="xa1" d="M32 88 58.5 29"/><path class="xa2" d="M88 88 61.5 29"/><path class="xa3" d="M20 68H100"/></g><circle cx="60" cy="27" r="6.6" fill="#fff"/></svg>';
var WORD='<svg class="xb-word" viewBox="0 0 356 74" role="img" aria-label="AXIOM"><defs><linearGradient id="xbw" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="70"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e9e2ff"/><stop offset="1" stop-color="#a48bff"/></linearGradient></defs><g fill="none" stroke="url(#xbw)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M9 64 35 11 61 64M24 49.5H48"/><path d="M84 11 126 64M126 11 84 64"/><path d="M151 11V64"/><path d="M204 10.5a27 27 0 1 0 .01 0z"/><path d="M262 64V12L300 50 338 12V64"/></g></svg>';
B.MARK=MARK;B.WORD=WORD;

/* ---------- the first screen ---------- */
var boot=$("#x3boot"),inn=$(".xb-in",boot),prog={a:0,b:0},shown=0;
function seg(){return '<div class="xb-lang" role="group" aria-label="Language">'+[["en","English"],["ru","Русский"],["uz","Oʻzbekcha"]].map(function(l){return '<button type="button" data-l="'+l[0]+'"'+(l[0]===B.lang?' class="on" aria-pressed="true"':'')+'>'+l[1]+'</button>'}).join("")+'</div>'}
function draw(){inn.innerHTML='<div class="xb-brand">'+MARK+WORD+'<p class="xb-tag"><i></i><span>'+t("tag")+'</span><i></i></p></div><div class="xb-low">'+(first?seg():"")+'<div class="xb-bar"><i></i></div><p class="xb-msg" role="status"></p><div class="xb-go"></div></div>';paint()}
function pct(){return first||deep&&B.flat?(B.flat?prog.b:prog.a):.45*prog.a+.55*prog.b}
function paint(){var p=B.flat?prog.b:pct();shown=Math.max(shown,p);var i=$(".xb-bar i",boot);if(i)i.style.transform="scaleX("+Math.max(.02,shown)+")";var ms=$(".xb-msg",boot);if(ms&&!ms.dataset.k)ms.textContent=t(shown<.2?"l0":shown<.55?"l1":shown<.85?"l2":"l3")}
boot.addEventListener("click",function(e){var b=e.target.closest("[data-l]");if(!b)return;B.lang=b.getAttribute("data-l");R.lang=B.lang;B.langPicked=true;draw();if(B.ready3)offer()});
draw();
function fail(){B.failed=true;var ms=$(".xb-msg",boot),go=$(".xb-go",boot);if(!ms||boot.hidden)return;ms.dataset.k=1;ms.textContent=t("fail");go.innerHTML='<button type="button" class="xb-btn">'+t("again")+'</button>';go.firstChild.onclick=function(){location.reload()}}

/* ---------- loading scripts in order ---------- */
function script(src,ordered){return new Promise(function(ok,no){var s=D.createElement("script");s.src=V(src);s.async=!ordered;s.onload=function(){s.remove();ok()};s.onerror=function(){no(new Error(src))};D.body.appendChild(s)})}
function frame(){return new Promise(function(r){if(D.hidden)setTimeout(r,8);else requestAnimationFrame(function(){setTimeout(r,0)})})}
var L=F.js,appP=null;
function loadApp(gentle){if(appP)return appP;B.gentle=!!gentle;
  var i=0,done=0,n=L.length;function tick(){done++;prog.b=done/n;if(!first)paint()}
  if(!gentle)return appP=Promise.all(L.map(function(s){return script(s,true).then(tick)})).then(function(){B.app=true});
  /* gentle: fetch ahead, run a few files per frame */
  return appP=(async function(){var ahead=0;function pre(){while(ahead<Math.min(n,i+(B.hold?400:40))){var l=D.createElement("link");l.rel="preload";l.as="script";l.href=V(L[ahead++]);D.head.appendChild(l)}}
    while(i<n){pre();while(B.hold)await B.hold;var k=B.gentle?6:18,part=L.slice(i,i+k);i+=k;await Promise.all(part.map(function(s){return script(s,true).then(tick)}));await frame()}B.app=true})()}
B.hurry=function(){B.gentle=false};

/* ---------- waking the universe ---------- */
function flat(why){B.flat=true;B.why=why;R.classList.add("x3-flat");prog.a=1;paint();return null}
function load3D(){var c=$("#x3c");if(q==="off"||(still&&q==="auto"))return Promise.resolve(flat("setting"));
  try{var x=D.createElement("canvas").getContext("webgl2");if(!x)return Promise.resolve(flat("webgl"));var l=x.getExtension("WEBGL_lose_context");if(l)l.loseContext()}catch(e){return Promise.resolve(flat("webgl"))}
  prog.a=.04;paint();
  return script("js/x3.js").then(function(){prog.a=.16;paint();if(!X3.can())return flat("webgl");
    var o={base:"assets3d/",progress:function(p){prog.a=.16+.84*p;paint()}};if(/^(hi|mid|lo)$/.test(q))o.tier=q,o.adapt=false;
    X3.on("lost",function(){R.classList.add("x3-flat");B.flat=true});
    return X3.init(c,o).then(function(){return X3.more()}).then(function(){return X3.warm()}).then(function(){R.classList.add("x3-live");B.ready3=true;if(W.X3HOME)X3HOME.attach();return X3})}).catch(function(e){console.warn("3D is off:",e);return flat("load")})}

/* ---------- films (also used by the Star Cinema page) ---------- */
var film=$("#x3film"),vol=get("axiom3d_mute")==="1"?0:.7,hideT=0;
var ICO={skip:'<path d="M5 5l9 7-9 7zM17 5v14"/>',on:'<path d="M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>',off:'<path d="M4 9h4l5-4v14l-5-4H4zM17 9.5l5 5M22 9.5l-5 5"/>',pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="M7 4.5l12 7.5-12 7.5z"/>'};
function svg(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+ICO[k]+'</svg>'}
B.film=function(id,o){o=o||{};return new Promise(function(res0){
  if(!W.X3||!X3.ready||B.flat){res0(false);return}
  var free,FM=X3.FILMS[id]||{};B.hold=new Promise(function(r){free=r});function go(){if(B.hold){B.hold=null;free()}}function res(v){go();res0(v)}B.release=go;
  D.body.classList.add("x3-film");film.hidden=false;var paused=false;
  film.innerHTML='<div class="xf-marks"></div><div class="xf-logo">'+MARK+WORD+'<p>'+t("tag")+'</p></div>'+(id!=="opening"&&FM.title?'<div class="xf-title"><i>'+id+'</i><b>'+(FM.title[B.lang]||FM.title.en)+'</b></div>':'')+'<p class="xf-cap" aria-live="polite"></p><div class="xf-ctl"><button type="button" class="xf-b" data-a="pause" aria-label="'+t("pause")+'">'+svg("pause")+'</button><button type="button" class="xf-b" data-a="sound" aria-label="'+t("sound")+'">'+svg(vol?"on":"off")+'</button><button type="button" class="xf-skip" data-a="skip">'+t("skip")+svg("skip")+'</button></div><div class="xf-prog"><i></i></div>';
  var cap=$(".xf-cap",film),mk=$(".xf-marks",film),bar=$(".xf-prog i",film),box={x:0,y:0,z:0},S5=["S","M","A","R","T"],names=[["Science","Наука","Fan"],["Math","Математика","Matematika"],["Academy","Академия","Akademiya"],["Research","Исследования","Tadqiqot"],["Technology","Технологии","Texnologiya"]];
  mk.innerHTML=S5.map(function(s,i){return '<span class="xf-star" data-s="'+s+'"><b>'+s+'</b><small>'+names[i][B.lang==="ru"?1:B.lang==="uz"?2:0]+'</small></span>'}).join("");var stars=mk.children;
  function wake(){film.classList.add("ctl");clearTimeout(hideT);hideT=setTimeout(function(){if(!paused)film.classList.remove("ctl")},2600)}
  film.onpointermove=film.onpointerdown=wake;wake();
  function key(e){if(e.key==="Escape"){X3.skipFilm();e.stopPropagation()}else if(e.key===" "){act("pause");e.preventDefault();e.stopPropagation()}wake()}
  D.addEventListener("keydown",key,true);
  function act(a){if(a==="skip")X3.skipFilm();else if(a==="sound"){vol=vol?0:.7;put("axiom3d_mute",vol?"0":"1");X3.muteFilm(!vol);$('[data-a="sound"]',film).innerHTML=svg(vol?"on":"off")}else if(a==="pause"){paused=!paused;X3.pauseFilm(paused);$('[data-a="pause"]',film).innerHTML=svg(paused?"play":"pause")}}
  film.onclick=function(e){var b=e.target.closest("[data-a]");if(b)act(b.getAttribute("data-a"))};
  X3.film(id,{vol:.7,caption:function(c){if(!c){cap.classList.remove("in");return}cap.textContent=c[B.lang]||c.en;cap.classList.remove("in");void cap.offsetWidth;cap.classList.add("in")},
    marks:function(a){for(var i=0;i<5;i++)stars[i].style.opacity=0;a.forEach(function(q){X3.uni.project(q.p,box);var s=stars[q.i];s.style.opacity=q.a;s.style.transform="translate("+box.x.toFixed(1)+"px,"+box.y.toFixed(1)+"px)"})},
    time:function(a,d){if(a>.05&&!film.classList.contains("run"))film.classList.add("run");bar.style.transform="scaleX("+(a/d).toFixed(4)+")"},
    cue:function(n){if(n==="logo")film.classList.add("logo");if(n==="ui"){film.classList.remove("logo");film.classList.add("bye");go();if(o.ui)o.ui()}},
    end:function(){D.removeEventListener("keydown",key,true);film.classList.add("bye");D.body.classList.remove("x3-film");setTimeout(function(){film.hidden=true;film.className="";film.innerHTML=""},500);res(true)}}).then(function(ok){if(ok===false){D.body.classList.remove("x3-film");film.hidden=true;res(false)}else if(!vol)X3.muteFilm(true)})})};

/* ---------- opening the doors ---------- */
function open(){if(B.done)return;B.done=true;put("axiom3d_seen","1");D.body.classList.remove("x3-booting");boot.classList.add("out");setTimeout(function(){boot.hidden=true;boot.innerHTML=""},900);
  if(W.X3&&X3.settle){X3.settle(3500);/* the far islands arrive quietly, so flights start at once */setTimeout(function next(){var k=["M","S","T"].filter(function(x){return !X3.uni.isles[x]})[0];if(!k||B.flat)return;if(X3.busy||D.hidden){setTimeout(next,2500);return}(W.requestIdleCallback||setTimeout)(function(){X3.isle(k).then(function(){setTimeout(next,900)},function(){})})},5000)}if(W.X3UI&&X3UI.opened)X3UI.opened()}
function enterWhenReady(){return loadApp().then(open,function(e){console.error(e);fail()})}
function offer(){var go=$(".xb-go",boot),ms=$(".xb-msg",boot);if(!go)return;boot.classList.add("ready");ms.dataset.k=1;ms.textContent=t("film");
  go.innerHTML='<button type="button" class="xb-btn" data-a="film"><span>'+t("begin")+'</span></button><button type="button" class="xb-lnk" data-a="no">'+t("noFilm")+'</button>';
  go.onclick=function(e){var b=e.target.closest("[data-a]");if(!b)return;go.onclick=null;if(b.dataset.a==="film")begin();else{waitApp()}}}
function waitApp(){B.hurry();boot.classList.remove("ready");var ms=$(".xb-msg",boot);delete ms.dataset.k;$(".xb-go",boot).innerHTML="";first=B.first=false;shown=0;prog.a=1;paint();enterWhenReady()}
function begin(){boot.classList.add("out");put("axiom3d_seen","1");setTimeout(function(){boot.hidden=true},900);
  B.film("opening").then(function(ok){B.hurry();if(B.app){open();return}
    /* the film ends on the live universe; the rest of the app arrives in front of it */
    if(ok===false){boot.hidden=false;boot.classList.remove("out","ready");first=false;prog.a=1;shown=0;draw();enterWhenReady();return}
    first=false;var w=D.createElement("div");w.className="xb-soon";w.setAttribute("role","status");w.innerHTML='<span></span>'+t("soon");D.body.appendChild(w);loadApp().then(function(){w.remove();open()},function(e){console.error(e);w.remove();boot.hidden=false;boot.classList.remove("out","ready");draw();fail()})})}

/* ---------- go ---------- */
if(first&&!deep&&!embed||first&&!deep){
  load3D().then(function(x){loadApp(!!x).catch(function(){fail()});if(x)offer();else{first=B.first=false;enterWhenReady()}});
}else{
  var p3=load3D();loadApp(false).catch(function(){fail()});
  /* a page opened by its link appears as soon as the app is ready; the universe joins behind it */
  if(deep)enterWhenReady();else Promise.all([p3,appP]).then(open,function(){fail()});
}
B.p3=0;
})();
