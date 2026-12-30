/* =====================================================================
   AXIOM — the announcement for students.
   Set in Admin → Announcements. With the database it is public and the
   same for everyone (api/cloud.js?action=announcement); in browser-only
   mode it comes from this browser (localStorage "ax_announce").
   Shown in the student's language (English if a translation is empty):
   · on Today (#/) as a banner at the top of the page;
   · on the universe map (#/world, where the app opens) as a compact card
     just above the bottom buttons.
   Closing it with ✕ hides it everywhere — remembered per announcement in
   the saved progress (S.annSeen), so a new announcement shows again.
   ===================================================================== */
(function(){
var AN=window.AXANN={a:null,at:0,reset:function(){AN.a=null;AN.at=0;AN.p=null;refresh()}};
function lang(){var l=(window.S&&S.uiLang)||"en";return l==="ru"||l==="uz"?l:"en"}
function fetchA(){return Promise.resolve((window.AXDB&&AXDB.settings.announcement)||null)}
function live(a){return !!(a&&a.active&&(!a.until||Date.parse(a.until)>Date.now()))}
function load(){if(AN.at&&Date.now()-AN.at<2000)return Promise.resolve(AN.a);if(AN.p)return AN.p;
  var wait=Promise.resolve();
  AN.p=wait.then(fetchA).then(function(a){a=live(a)?a:null;AN.a=a;AN.at=Date.now();AN.p=null;return a},function(){AN.p=null;return null});return AN.p}
function esc2(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function html(a,l){if(window.AXANNHTML)return AXANNHTML(a,l);var t=(a.title&&(a.title[l]||a.title.en))||"",x=(a.text&&(a.text[l]||a.text.en))||"";
  return '<div class="ax-ann '+esc2(a.tone||"info")+'" role="status"><div class="ax-ann-b">'+(t?'<b>'+esc2(t)+'</b>':'')+(x?'<span>'+esc2(x)+'</span>':'')+'</div>'+(a.link?'<a class="ax-ann-go" href="'+esc2(a.link)+'">→</a>':'')+'<button class="ax-ann-x" aria-label="Close" data-annx>✕</button></div>'}
function seen(a){return !!(window.S&&a&&S.annSeen===a.id)}
function closeAll(a){document.querySelectorAll(".ax-ann[data-ann]").forEach(function(b){b.classList.add("bye");setTimeout(function(){b.remove()},220)});try{S.annSeen=a.id;saveS()}catch(e){}}
/* put the banner into a container (or replace it when the language changed) */
function place(box,a,where,cls){var l=lang(),old=box.querySelector(":scope>.ax-ann[data-ann]");if(old&&old.getAttribute("data-ann")===a.id+":"+l)return;if(old)old.remove();
  box.insertAdjacentHTML(where,html(a,l));var b=where==="afterbegin"?box.firstElementChild:box.lastElementChild;if(!b||!b.classList.contains("ax-ann"))return;
  b.setAttribute("data-ann",a.id+":"+l);if(cls)b.classList.add(cls);var x=b.querySelector("[data-annx]");if(x)x.onclick=function(e){e.preventDefault();e.stopPropagation();closeAll(a)};
  var go=b.querySelector(".ax-ann-go");if(go)go.addEventListener("click",function(e){e.stopPropagation()})}
function paintHome(root){load().then(function(a){if(!a||!root||!root.isConnected||seen(a))return;place(root,a,"afterbegin")}).catch(function(){})}
function paintWorld(){load().then(function(a){var bar=document.querySelector("#qHub .uv-bot");if(!a||!bar||seen(a)||!document.body.classList.contains("q-hubon"))return;place(bar,a,"beforeend","float")}).catch(function(){})}
function refresh(){var h=location.hash.replace(/^#/,"")||"/";document.querySelectorAll(".ax-ann[data-ann]").forEach(function(b){b.remove()});
  if(h==="/"){var app=document.getElementById("app");if(app&&typeof viewHome==="function")paintHome(app)}else if(/^\/world/.test(h))paintWorld()}
if(typeof viewHome==="function"){var _vh=viewHome;viewHome=function(a){var r=_vh.apply(this,arguments);try{paintHome(a)}catch(e){}return r}}
if(typeof viewWorld==="function"){var _vw=viewWorld;viewWorld=function(){var r=_vw.apply(this,arguments);try{paintWorld()}catch(e){}return r}}
})();
