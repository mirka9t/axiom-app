/* =====================================================================
   AXIOM 4 — video lessons and films that are drawn live, not mp4 files
   A film is a list of scenes. A scene has a line of narration in three
   languages and a drawing made of moving parts. Every picture is a
   function of time, so a film can be paused, rewound and enlarged
   without losing sharpness, and weighs a few kilobytes.
     X4M.def(id,{r:subject, k:"unit/lesson", film:1, c:colour, t:[en,ru,uz],
                 d:[en,ru,uz], p:posterScene, sc:[[ [en,ru,uz], draw ], …]})
   Films live in js/m-*.js.
   ===================================================================== */
(function(){
var F={},ORD=[],NS="http://www.w3.org/2000/svg",cur=null;
var M=window.X4M={films:F};
function li(){return LANG()==="ru"?1:LANG()==="uz"?2:0}
function tx(a){return Array.isArray(a)?a[li()]||a[0]:a}
var E={io:function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},out:function(x){return 1-Math.pow(1-x,3)},lin:function(x){return x},pop:function(x){var c=1.9;return x<=0?0:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}};
M.def=function(id,o){o.id=id;F[id]=o;ORD.push(id)};

/* ---------- one scene: parts and their movements ---------- */
function Scene(root,film){this.g=this.e("g",{},root);this.tw=[];this.fn=[];this.film=film;this.c=film.c}
Scene.prototype={
 L:function(){return arguments[li()]||arguments[0]},
 e:function(tag,at,par){var n=document.createElementNS(NS,tag);for(var k in at||{})if(k==="href")n.setAttribute("href",at[k]);else if(k!=="text")n.setAttribute(k,at[k]);if(at&&at.text!==undefined)n.textContent=at.text;(par||this.g).appendChild(n);return n},
 G:function(par){return this.e("g",{},par)},
 T:function(x,y,s,size,at,par){at=at||{};var ls=String(s).split("\n"),n=this.e("text",Object.assign({x:x,y:y,"font-size":size||40,"text-anchor":"middle",fill:"#fff","font-weight":700,"font-family":"Onest,system-ui,sans-serif","letter-spacing":"-.01em"},at),par);ls.forEach(function(l,i){var t=document.createElementNS(NS,"tspan");t.setAttribute("x",x);if(i)t.setAttribute("dy","1.22em");t.textContent=l;n.appendChild(t)});return n},
 C:function(x,y,r,f,at,par){return this.e("circle",Object.assign({cx:x,cy:y,r:r,fill:f||"#fff"},at),par)},
 R:function(x,y,w,h,f,rx,at,par){return this.e("rect",Object.assign({x:x,y:y,width:w,height:h,rx:rx||0,fill:f},at),par)},
 P:function(d,st,w,at,par){return this.e("path",Object.assign({d:d,fill:"none",stroke:st||"#fff","stroke-width":w||6,"stroke-linecap":"round","stroke-linejoin":"round",pathLength:1},at),par)},
 I:function(name,x,y,w,par){return this.e("image",{href:(name.indexOf("/")>0?"assets3d/"+name:"assets3d/obj/"+name)+".webp",x:x-w/2,y:y-w/2,width:w,height:w},par)},
 X:function(mood,x,y,w,par){return this.I("axi/"+mood,x,y,w,par)},
 /* movement: x y s(scale) r(rotate) o(opacity) d(draw a line 0…1) or any attribute */
 a:function(n,p,t0,du,ease){this.tw.push({n:n,p:p,a:t0||0,d:du||.7,e:E[ease||"io"]});return n},
 pop:function(n,t,x,y){n._ox=x;n._oy=y;return this.a(n,{s:[0,1]},t,.6,"pop")},
 fade:function(n,t,d){return this.a(n,{o:[0,1]},t,d||.6,"out")},
 draw:function(n,t,d){return this.a(n,{d:[0,1]},t,d||1,"io")},
 on:function(f){this.fn.push(f)},
 at:function(t,D){var S=new Map();this.tw.forEach(function(w){var k=w.e(Math.max(0,Math.min(1,(t-w.a)/w.d))),st=S.get(w.n);if(!st)S.set(w.n,st={});for(var q in w.p){var v=w.p[q];if(t<w.a&&st[q]!==undefined)continue;st[q]=v[0]+(v[1]-v[0])*k}});
  S.forEach(function(st,n){var T="";if("x" in st||"y" in st)T+="translate("+(st.x||0).toFixed(2)+" "+(st.y||0).toFixed(2)+")";if("s" in st||"r" in st){var b=n._ox!==undefined?[n._ox,n._oy]:M.mid(n);T+="translate("+b[0]+" "+b[1]+")";if("r" in st)T+="rotate("+st.r.toFixed(2)+")";if("s" in st)T+="scale("+Math.max(.0001,st.s).toFixed(4)+")";T+="translate("+-b[0]+" "+-b[1]+")"}if(T)n.setAttribute("transform",T);
   for(var q in st){if(q==="o")n.setAttribute("opacity",st[q].toFixed(3));else if(q==="d"){n.setAttribute("stroke-dasharray","1 1.02");n.setAttribute("stroke-dashoffset",(1-st[q]).toFixed(4));n.style.visibility=st[q]<.002?"hidden":""}else if(!/^[xysr]$/.test(q))n.setAttribute(q==="rad"?"r":q,st[q].toFixed(3))}});
  this.fn.forEach(function(f){f(t,D)})}};
M.mid=function(n){var t=n.tagName,f=function(k){return +n.getAttribute(k)||0};if(t==="circle"||t==="ellipse")return [f("cx"),f("cy")];if(t==="rect"||t==="image")return [f("x")+f("width")/2,f("y")+f("height")/2];if(t==="text")return [f("x"),f("y")-f("font-size")*.35];return [640,340]};
function len(s){var n=tx(s[0]).length;return Math.max(4.4,n/(li()===1?14.5:14)+1.5,s[2]||0)}
function stage(f){var s=document.createElementNS(NS,"svg");s.setAttribute("viewBox","0 0 1280 720");s.setAttribute("preserveAspectRatio","xMidYMid slice");return s}
function back(s,f,k){var c=f.c,id="mb"+f.id+k;s.insertAdjacentHTML("afterbegin",'<defs><radialGradient id="'+id+'" cx=".5" cy=".38" r=".85"><stop offset="0" stop-color="'+(f.b1||"#3a2f96")+'"/><stop offset=".55" stop-color="'+(f.b2||"#211a5c")+'"/><stop offset="1" stop-color="#120e36"/></radialGradient></defs><rect width="1280" height="720" fill="url(#'+id+')"/><g fill="#fff" opacity=".55">'+Array.from({length:34},function(_,i){return '<circle cx="'+(i*397%1280)+'" cy="'+(i*211%700)+'" r="'+(1+(i*7%5)/4)+'"/>'}).join("")+'</g>')}
var PC={};
M.poster=function(id){var k=id+LANG();if(PC[k])return PC[k];var f=F[id],s=stage(f);s.setAttribute("class","po");s.setAttribute("aria-hidden","true");back(s,f,"p");var i=f.p===undefined?1:f.p,c=new Scene(s,f);try{f.sc[i][1](c);c.at(f.pt||60,60)}catch(e){console.error(id,e)}return PC[k]=new XMLSerializer().serializeToString(s)};
M.dur=function(f){return f.sc.reduce(function(a,s){return a+len(s)},0)};
function mmss(t){t=Math.round(t);return Math.floor(t/60)+":"+("0"+t%60).slice(-2)}
M.list=function(r){return ORD.filter(function(id){return r==="film"?F[id].film:r?F[id].r===r:!F[id].film}).map(function(id){return F[id]})};
M.of=function(key){for(var i=0;i<ORD.length;i++)if(F[ORD[i]].k===key)return F[ORD[i]];return null};
function seen(id){return (S.mo||{})[id]}
M.card=function(f){return '<button type="button" data-mo="'+f.id+'" style="--c:'+f.c+'"><span class="pic">'+M.poster(f.id)+'<span class="pl">'+ic("play")+'</span>'+(seen(f.id)?'<span class="ok">'+ic("check")+'</span>':'')+'<span class="du">'+mmss(M.dur(f))+'</span></span><b>'+esc(tx(f.t))+'</b><small>'+esc(tx(f.d))+'</small></button>'};
M.row=function(r,title,n){var L=M.list(r);if(!L.length)return "";return '<div class="h4sec"><h2>'+title+'</h2>'+(r?'':'<a href="#/cinema">'+T3("All videos","Все видео","Barcha videolar")+'</a>')+'</div><div class="v4">'+L.slice(0,n||9).map(M.card).join("")+'</div>'};
M.unitRow=function(uid){var L=ORD.map(function(i){return F[i]}).filter(function(f){return (f.k||"").split("/")[0]===uid});return L.length?'<div class="v4">'+L.map(M.card).join("")+'</div>':""};
M.lessonCard=function(f){return '<button type="button" class="xr-vid" data-mo="'+f.id+'"><span class="th">'+M.poster(f.id)+'<i>'+ic("play")+'</i></span><span><b>'+esc(tx(f.t))+'</b><small>'+T3("Watch first, ","Сначала посмотри, ","Avval koʻr, ")+mmss(M.dur(f))+'</small></span></button>'};
M.inline=function(id){return F[id]?M.lessonCard(F[id]):""};

/* ---------- sound: a quiet chord for every scene ---------- */
var AC=null,CH=[[220,277.2,329.6],[196,246.9,293.7],[174.6,220,261.6],[164.8,207.7,246.9]];
function chord(i){if(S.moVoice===0)return;try{AC=AC||new (window.AudioContext||webkitAudioContext)();AC.resume();var t=AC.currentTime,m=AC.createGain(),f=AC.createBiquadFilter();f.type="lowpass";f.frequency.value=900;m.gain.setValueAtTime(.0001,t);m.gain.linearRampToValueAtTime(.035,t+1.2);m.gain.linearRampToValueAtTime(.0001,t+7);m.connect(f);f.connect(AC.destination);CH[i%4].forEach(function(h,j){var o=AC.createOscillator();o.type=j?"sine":"triangle";o.frequency.value=h;o.connect(m);o.start(t);o.stop(t+7.2)});CH[i%4].forEach(function(h,j){var o=AC.createOscillator(),g=AC.createGain(),a=t+.15+j*.16;o.frequency.value=h*4;g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(.018,a+.02);g.gain.exponentialRampToValueAtTime(.0001,a+1.5);o.connect(g);g.connect(AC.destination);o.start(a);o.stop(a+1.6)})}catch(e){}}

/* ---------- the player ---------- */
M.play=function(id){var f=F[id];if(!f)return;if(cur)close();var d=document.createElement("div");d.className="x4m";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label",tx(f.t));
 var D=f.sc.map(len),tot=D.reduce(function(a,b){return a+b},0);
 d.innerHTML='<div class="mo-s"></div><p class="mo-c" aria-live="polite"></p><div class="mo-t"><b>'+esc(tx(f.t))+'</b><button type="button" data-a="x" aria-label="'+T3("Close","Закрыть","Yopish")+'">'+ic("x")+'</button></div><div class="mo-b"><button type="button" data-a="pp" aria-label="'+T3("Play or pause","Пуск или пауза","Ijro yoki pauza")+'"></button><div class="mo-l">'+D.map(function(x,i){return '<button type="button" data-g="'+i+'" style="flex:'+x+'" aria-label="'+T3("Scene ","Сцена ","Sahna ")+(i+1)+'"><i></i></button>'}).join("")+'</div><span class="mo-n"></span><button type="button" data-a="v" aria-label="'+T3("Voice","Голос","Ovoz")+'"></button><button type="button" data-a="f" aria-label="'+T3("Full screen","Во весь экран","Toʻliq ekran")+'">'+'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'+'</button></div>';
 document.body.appendChild(d);var s=stage(f);s.setAttribute("preserveAspectRatio","xMidYMid meet");d.querySelector(".mo-s").appendChild(s);back(s,f,"x");var SC=f.sc.map(function(x){var c=new Scene(s,f);x[1](c);c.g.style.display="none";return c});
 var P=cur={id:id,el:d,i:-1,t:0,on:true,raf:0,tts:null,talk:false,focus:document.activeElement};
 function voice(){return S.moVoice!==0}
 function hush(){if(P.tts){try{P.tts.stop()}catch(e){}P.tts=null}P.talk=false}
 function say(){hush();if(!voice()||!P.on)return;P.talk=true;try{vUnlock()}catch(e){}try{var me=P.tts=ttsPlay(vBuild(tx(f.sc[P.i][0])).chunks,{done:function(){if(P.tts===me)P.talk=false},fail:function(){P.talk=false}},{rate:1,lang:LANG()})}catch(e){P.talk=false}}
 function enter(i,t){if(P.i>=0&&SC[P.i])SC[P.i].g.style.display="none";P.i=i;P.t=t||0;SC[i].g.style.display="";d.querySelector(".mo-c").textContent=tx(f.sc[i][0]);d.classList.remove("end");chord(i);say()}
 function paint(){var c=SC[P.i],L=D[P.i];c.at(P.t,L);c.g.setAttribute("opacity",Math.max(0,Math.min(1,P.t/.35,P.i<SC.length-1?(L+.0-P.t)/.3+.0001:1)).toFixed(3));var bs=d.querySelectorAll(".mo-l i");for(var k=0;k<bs.length;k++)bs[k].style.width=(k<P.i?100:k===P.i?Math.min(100,100*P.t/L):0)+"%";var e=0;for(k=0;k<P.i;k++)e+=D[k];d.querySelector(".mo-n").textContent=mmss(e+P.t)+" / "+mmss(tot)}
 function btn(){d.querySelector('[data-a="pp"]').innerHTML=ic(P.on?"pause":"play");d.querySelector('[data-a="v"]').innerHTML=ic(voice()?"volume":"volOff")}
 function end(){P.on=false;P.done=true;hush();S.mo=S.mo||{};if(!S.mo[id]){S.mo[id]=1;saveS()}btn();var ix=ORD.indexOf(id),n=null,k;for(k=1;k<ORD.length&&!n;k++){var q=F[ORD[(ix+k)%ORD.length]];if(!!q.film===!!f.film)n=q}var o=document.createElement("div");o.className="mo-e";o.innerHTML='<div>'+(f.k?'<a class="x3b pri" href="#/lesson/'+f.k+'">'+ic("bookOpen")+'<span>'+T3("Open the lesson","Открыть урок","Darsni ochish")+'</span></a>':'')+'<button type="button" class="x3b" data-a="r">'+ic("repeat")+'<span>'+T3("Watch again","Ещё раз","Yana bir bor")+'</span></button>'+(n?'<button type="button" class="x3b" data-n="'+n.id+'">'+ic("play")+'<span>'+T3("Next: ","Дальше: ","Keyingisi: ")+esc(tx(n.t))+'</span></button>':'')+'</div>';d.appendChild(o)}
 var last=0;function tick(now){P.raf=requestAnimationFrame(tick);var dt=Math.min(.1,(now-last)/1000);last=now;if(!P.on||document.hidden)return;P.t+=dt;var L=D[P.i];
  if(P.t>=L-.3&&P.talk&&P.t<L+9){P.hold=(P.hold||0)+dt;P.t=L-.3;if(P.hold>9)P.talk=false}
  if(P.t>=L){P.hold=0;if(P.i<SC.length-1)enter(P.i+1);else{P.t=L;paint();end();return}}paint()}
 function toggle(){if(P.done){again();return}P.on=!P.on;if(P.on)say();else hush();btn()}
 function again(){P.done=false;var e=d.querySelector(".mo-e");if(e)e.remove();P.on=true;enter(0);btn()}
 function jump(i){i=Math.max(0,Math.min(SC.length-1,i));P.done=false;var e=d.querySelector(".mo-e");if(e)e.remove();enter(i);paint();btn()}
 d.onclick=function(e){var b=e.target.closest("[data-a],[data-g],[data-n],a");if(!b){if(e.target.closest(".mo-s"))toggle();return}if(b.tagName==="A"){close();return}if(b.dataset.g!==undefined){jump(+b.dataset.g);return}if(b.dataset.n){M.play(b.dataset.n);return}
  var a=b.dataset.a;if(a==="x")close();else if(a==="pp")toggle();else if(a==="r")again();else if(a==="v"){S.moVoice=voice()?0:1;saveS();btn();if(voice())say();else hush()}else if(a==="f"){try{if(document.fullscreenElement)document.exitFullscreen();else d.requestFullscreen()}catch(x){}}};
 P.key=function(e){if(e.key==="Escape"){close()}else if(e.key===" "){e.preventDefault();toggle()}else if(e.key==="ArrowRight")jump(P.i+1);else if(e.key==="ArrowLeft")jump(P.t>1.5?P.i:P.i-1);else return;e.stopPropagation()};document.addEventListener("keydown",P.key,true);
 P.stop=function(){cancelAnimationFrame(P.raf);hush()};P.show=function(i,t){P.on=false;enter(i,t);paint()};
 enter(0);btn();last=performance.now();paint();P.raf=requestAnimationFrame(tick);d.querySelector('[data-a="pp"]').focus({preventScroll:true})};
function close(){if(!cur)return;var P=cur;cur=null;P.stop();document.removeEventListener("keydown",P.key,true);if(document.fullscreenElement)try{document.exitFullscreen()}catch(e){}P.el.remove();try{P.focus&&P.focus.focus({preventScroll:true})}catch(e){}}
M.close=close;M.now=function(){return cur};
document.addEventListener("click",function(e){var b=e.target.closest("[data-mo]");if(b&&!b.closest(".xr")){e.preventDefault();M.play(b.getAttribute("data-mo"))}});
addEventListener("hashchange",close);

/* the Star Cinema shows everything: 3D films, stories, video lessons */
(function(){var R=UROUTES.cinema,f=R[0];R[0]=function(a){f.apply(this,arguments);var s=a.querySelector(".xc-p");if(!s)return;var h="";var fl=M.list("film");if(fl.length)h+='<div class="h4sec"><h2>'+T3("People who asked why","Люди, которые спросили «почему»","«Nega?» deb soʻraganlar")+'</h2></div><div class="v4 all">'+fl.map(M.card).join("")+'</div>';h+='<div class="h4sec"><h2>'+T3("Video lessons","Видеоуроки","Videodarslar")+'</h2></div><div class="v4 all">'+M.list().map(M.card).join("")+'</div>';s.insertAdjacentHTML("beforeend",h);var p=s.querySelector("header p");if(p)p.textContent=T3("Films and video lessons, drawn live in your browser. Best with sound.","Фильмы и видеоуроки, которые рисуются прямо у тебя в браузере. Лучше со звуком.","Brauzeringda jonli chiziladigan filmlar va videodarslar. Ovoz bilan yaxshiroq.")}})();
var st=document.createElement("style");st.textContent='.x4m{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;background:#0b0826;color:#fff;font-family:var(--ui)}.mo-s{flex:1;min-height:0;display:flex;cursor:pointer}.mo-s svg{width:100%;height:100%}.mo-t{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:calc(14px + var(--sat)) 18px 30px 24px;background:linear-gradient(rgba(11,8,38,.8),transparent);pointer-events:none}.mo-t b{font:700 17px/1.3 var(--head)}.mo-t button,.mo-b>button{pointer-events:auto;flex:none;width:46px;height:46px;border:0;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.13);color:#fff;cursor:pointer}.x4m button svg{width:20px;height:20px}.mo-c{margin:0 auto;width:min(860px,calc(100% - 36px));min-height:4.3em;display:grid;place-items:center;text-align:center;font:550 clamp(17px,1.75vw,23px)/1.42 var(--ui);text-wrap:balance;padding:10px 0 4px}.mo-b{display:flex;align-items:center;gap:14px;padding:8px 20px calc(18px + var(--sab))}.mo-l{flex:1;display:flex;gap:5px}.mo-l button{height:32px;padding:0;border:0;background:none;cursor:pointer;display:flex;align-items:center;min-width:0}.mo-l button::before{content:none}.mo-l i{display:block;height:6px;border-radius:4px;background:#ffb765;width:0;position:relative;z-index:1}.mo-l button{position:relative}.mo-l button::after{content:"";position:absolute;left:0;right:0;top:13px;height:6px;border-radius:4px;background:rgba(255,255,255,.2)}.mo-n{font:600 13.5px/1 var(--ui);font-variant-numeric:tabular-nums;color:#c9c1f2;white-space:nowrap}.mo-e{position:absolute;inset:0;display:grid;place-items:center;background:rgba(11,8,38,.72);animation:unin .4s both;pointer-events:none}.mo-e>div{display:grid;gap:12px;width:min(380px,calc(100% - 40px));pointer-events:auto}.mo-e .x3b{min-height:56px;color:#fff}.mo-e .x3b.pri{color:#341a2c}.mo-e .x3b:not(.pri){background:rgba(255,255,255,.16)!important;color:#fff!important}@media(max-width:600px){.mo-n{display:none}.mo-b{gap:9px;padding-left:12px;padding-right:12px}.mo-c{min-height:7em}}';document.head.appendChild(st);
})();
