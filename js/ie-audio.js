/* =====================================================================
   AXIOM · IELTS Studio — listening player
   Plays a listening script with the device's own English voices (Web
   Speech API): each speaker gets a different voice where the device has
   several (British, Australian, American…), otherwise a different pitch.
   No audio files: nothing to download, works offline, free to use.
   Script lines: [speaker, text, pauseSeconds?]. Answers are marked in
   the text as {{number|words}}: spoken normally, highlighted in the
   transcript after checking.
   Modes: practice (pause, back one line, speed) and exam (plays once,
   real pauses for reading the questions).
   ===================================================================== */
(function(){
var A=window.IEA={};
var FEM=/samantha|karen|moira|tessa|serena|fiona|victoria|allison|\bava\b|susan|zira|aria|jenny|libby|sonia|hazel|\bkate\b|female|natasha|catherine|emily|joanna|\bamy\b|olivia|nicky|martha|zoe|stephanie|kathy|veena|shelley|sandy|flo\b|isha/i;
var MALE=/daniel|\balex\b|\bfred\b|arthur|oliver|rishi|aaron|gordon|\blee\b|\btom\b|\bguy\b|ryan|george|\bmale\b|thomas|james|william|david|mark|nathan|evan|reed|eddy|ralph|rocko|grandpa|junior|albert|bruce|ravi|prabhat/i;
A.ok=function(){return !!(window.speechSynthesis&&window.SpeechSynthesisUtterance)};
A.voices=function(){var L=[];try{L=speechSynthesis.getVoices()||[]}catch(e){}return L.filter(function(v){return /^en([-_]|$)/i.test(v.lang||"")})};
function accOf(v){var l=String(v.lang||"").toUpperCase().replace("_","-");return l.split("-")[1]||""}
function gOf(v){return FEM.test(v.name)?"f":MALE.test(v.name)?"m":"?"}
A.pick=function(spec,used){var V=A.voices();if(!V.length)return null;var UK=["GB","IE","AU","NZ","ZA"];
 function sc(v){var s=0,a=accOf(v);if(a===spec.acc)s+=4;else if(UK.indexOf(a)>-1&&UK.indexOf(spec.acc)>-1)s+=1.5;var g=gOf(v);if(g===spec.g)s+=3;else if(g==="?")s+=.8;if(used.indexOf(v)>-1)s-=6;
  if(/enhanced|premium|natural|neural|online/i.test(v.name))s+=1;if(/google/i.test(v.name))s+=.6;if(/novelty|whisper|bells|bubbles|cellos|zarvox|trinoids|organ|bahh|boing|jester|superstar|wobble|good news|bad news|albert/i.test(v.name))s-=20;return s}
 return V.slice().sort(function(a,b){return sc(b)-sc(a)})[0]};
A.cast=function(set){var used=[],out={};Object.keys(set.cast||{}).forEach(function(k){var c=set.cast[k],v=A.pick(c,used);if(v)used.push(v);
 var shared=v&&used.indexOf(v)!==used.lastIndexOf(v);out[k]={voice:v,pitch:c.g==="m"?(shared?.82:.95):(shared?1.18:1.05),name:c.name}});return out};
A.say=function(t){return String(t).replace(/\{\{\d+\|([^}]*)\}\}/g,"$1")};
A.split=function(t){t=A.say(t);if(t.length<=190)return [t];var out=[],cur="";t.replace(/([.!?;])\s+/g,"$1\u0001").split("\u0001").forEach(function(s){if((cur+" "+s).length>190&&cur){out.push(cur);cur=s}else cur=cur?cur+" "+s:s});if(cur)out.push(cur);return out};

/* transcript with answer marks; clicking a line replays it in practice mode */
A.transcript=function(set){var cast=set.cast||{};return '<div class="iel-tr prose">'+set.lines.map(function(l,i){var who=(cast[l[0]]||{}).name||l[0];
 var txt=IE.esc(l[1]).replace(/\{\{(\d+)\|([^}]*)\}\}/g,'<mark data-q="$1">$2<sup>$1</sup></mark>');return '<p data-i="'+i+'"><b>'+IE.esc(who)+'</b> '+txt+'</p>'}).join("")+'</div>'};

/* the player widget */
A.player=function(box,set,opts){opts=opts||{};var exam=!!opts.exam,P={i:0,on:false,done:false,rate:exam?1:(+localStorage.getItem("ieRate")||.95),tok:0},cast=null,wd=null;
 var noVoice=!A.ok();
 box.innerHTML='<div class="iel-pl'+(exam?" exam":"")+'"><button class="iel-play" type="button" aria-label="'+IE.t3("Play","Слушать","Tinglash")+'">'+ic("play")+'</button>'+
  '<div class="iel-mid"><div class="iel-who"><span class="iel-wave"><i></i><i></i><i></i><i></i></span><b>'+IE.t3("Press play when you are ready","Нажми «Слушать», когда будешь готов","Tayyor boʻlganingizda «Tinglash»ni bosing")+'</b></div><div class="iel-bar"><i></i></div></div>'+
  (exam?'':'<div class="iel-ctl"><button class="iel-back" type="button" title="'+IE.t3("Back one line","Назад на одну реплику","Bir qator orqaga")+'">'+ic("vPrev")+'</button><select class="iel-rate" aria-label="speed"><option value=".85">0.85×</option><option value=".95">0.95×</option><option value="1.05">1.05×</option></select></div>')+'</div>'+
  '<div class="iel-note"></div>';
 var bPlay=box.querySelector(".iel-play"),who=box.querySelector(".iel-who b"),bar=box.querySelector(".iel-bar i"),note=box.querySelector(".iel-note"),wave=box.querySelector(".iel-wave");
 var sel=box.querySelector(".iel-rate");if(sel){sel.value=String(P.rate).replace(/^0/,"");if(!sel.value)sel.value=".95";sel.onchange=function(){P.rate=+sel.value;try{localStorage.setItem("ieRate",P.rate)}catch(e){}}}
 function setNote(h){note.innerHTML=h||""}
 function fallback(){noVoice=true;bPlay.disabled=true;wave.classList.remove("on");
  setNote('<div class="iel-nov">'+ic("alert")+'<span>'+IE.t3("This browser has no English voice, so the audio cannot play here. Open AXIOM in Chrome, Safari or Edge — or read the script instead, which is still useful practice if you give yourself the same time.","В этом браузере нет английского голоса, поэтому аудио здесь не играет. Открой AXIOM в Chrome, Safari или Edge — или прочитай текст записи (это тоже полезная практика: дай себе столько же времени).","Bu brauzerda ingliz tilidagi ovoz yoʻq, shuning uchun audio bu yerda ijro etilmaydi. AXIOMni Chrome, Safari yoki Edge’da oching — yoki yozuv matnini oʻqing (bu ham foydali mashq: oʻzingizga xuddi shuncha vaqt bering).")+'</span><button class="btn iel-readscript" type="button">'+ic("fileText")+'<span>'+IE.t3("Read the script","Прочитать текст","Matnni oʻqish")+'</span></button></div>');
  var rb=note.querySelector(".iel-readscript");if(rb)rb.onclick=function(){if(opts.onScript)opts.onScript();rb.disabled=true}}
 function paint(){var n=set.lines.length;bar.style.width=(Math.min(n,P.i)/n*100).toFixed(1)+"%";bPlay.innerHTML=ic(P.on?"pause":"play");bPlay.classList.toggle("on",P.on);wave.classList.toggle("on",P.on)}
 function stopSpeech(){P.tok++;clearTimeout(wd);try{speechSynthesis.cancel()}catch(e){}}
 function finish(){P.on=false;P.done=true;P.i=set.lines.length;paint();who.textContent=IE.t3("That is the end of this section.","Это конец раздела.","Boʻlim tugadi.");if(opts.onEnd)opts.onEnd()}
 function speakLine(){var tok=++P.tok;if(P.i>=set.lines.length){finish();return}
  var l=set.lines[P.i],c=cast[l[0]]||{},chunks=A.split(l[1]),k=0;who.textContent=(c.name||l[0])+(exam?"":" · "+(P.i+1)+"/"+set.lines.length);paint();
  function next(){if(tok!==P.tok)return;if(k>=chunks.length){var pause=+(l[2]||0);P.i++;paint();if(pause){var wait=exam?pause:Math.min(3,pause);if(wait>2){var end=Date.now()+wait*1000;(function cd(){if(tok!==P.tok)return;var left=Math.ceil((end-Date.now())/1000);if(left<=0){speakLine();return}who.textContent=IE.t3("Read the questions · ","Читай вопросы · ","Savollarni oʻqing · ")+left+" s";wd=setTimeout(cd,250)})()}else wd=setTimeout(function(){if(tok===P.tok)speakLine()},wait*1000);return}wd=setTimeout(function(){if(tok===P.tok)speakLine()},260);return}
   var u=new SpeechSynthesisUtterance(chunks[k++]);u.lang=c.voice?c.voice.lang:"en-GB";if(c.voice)u.voice=c.voice;u.pitch=c.pitch||1;u.rate=P.rate;
   var started=false,guard=setTimeout(function(){if(tok===P.tok&&!started){fallback();stopSpeech();P.on=false;paint()}},6000);
   u.onstart=function(){started=true;clearTimeout(guard)};
   u.onend=function(){clearTimeout(guard);clearTimeout(wd);next()};
   u.onerror=function(e){clearTimeout(guard);if(tok!==P.tok)return;if(e&&(e.error==="interrupted"||e.error==="canceled"))return;next()};
   try{speechSynthesis.speak(u)}catch(e){fallback()}
   /* watchdog: some engines never fire onend */
   clearTimeout(wd);wd=setTimeout(function(){if(tok===P.tok&&started){try{speechSynthesis.cancel()}catch(e){}next()}},Math.max(6000,u.text.length*110/P.rate+4000))}
  next()}
 function start(){if(noVoice)return;if(!A.voices().length){fallback();return}if(!cast)cast=A.cast(set);P.on=true;P.done=false;setNote("");speakLine()}
 bPlay.onclick=function(){if(P.on){if(exam)return;stopSpeech();P.on=false;paint();who.textContent=IE.t3("Paused","Пауза","Pauza");return}if(P.done&&exam)return;if(P.done){P.i=0;P.done=false}if(exam)bPlay.disabled=true;start()};
 var bb=box.querySelector(".iel-back");if(bb)bb.onclick=function(){var was=P.on;stopSpeech();P.i=Math.max(0,P.i-1);P.done=false;if(was)start();else paint()};
 /* voices load late in some browsers */
 if(noVoice)fallback();else if(!A.voices().length){var tries=0,iv=setInterval(function(){tries++;if(!box.isConnected){clearInterval(iv);return}if(A.voices().length){clearInterval(iv);setNote("")}else if(tries>8){clearInterval(iv);fallback()}},400);try{speechSynthesis.addEventListener("voiceschanged",function(){if(A.voices().length)setNote("")})}catch(e){}}
 /* stop talking when the page changes */
 var mo=setInterval(function(){if(!box.isConnected){clearInterval(mo);stopSpeech()}},800);
 paint();
 return {stop:function(){stopSpeech();P.on=false;paint()},state:P,replayLine:function(i){if(noVoice)return;if(!cast)cast=A.cast(set);stopSpeech();var l=set.lines[i];if(!l)return;var c=cast[l[0]]||{},u=new SpeechSynthesisUtterance(A.say(l[1]));if(c.voice){u.voice=c.voice;u.lang=c.voice.lang}u.pitch=c.pitch||1;u.rate=P.rate;try{speechSynthesis.speak(u)}catch(e){}}}};
})();
