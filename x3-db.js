/* =====================================================================
   AXIOM — the database layer (Firebase)
   Everything that is stored or read online goes through AXDB. Nothing
   else in the app talks to Firebase directly.

   Connected   js/axiom-config.js has the firebase block → real project
   Test mode   it is empty → js/fb-local.js keeps everything in this
               browser, so registration, payment, approval and the admin
               panel can be tried before connecting anything

   Collections (rules: firebase/firestore.rules)
     users/{uid}              the student's card: name, access until, blocked,
                              totals, what they are doing now
     users/{uid}/days/{day}   that day's answers, minutes and steps
     progress/{uid}           the saved progress, packed
     payments/{id}            payment + status; receipts/{id} the picture
     admins, adminnotes, adminlog, settings/public, settings/private
   ===================================================================== */
var AXDB=window.AXDB=(function(){
var C=window.AXIOM_CONFIG||{},cfg=(function(f){if(f.apiKey&&C.loginHost&&C.loginHost===location.hostname)f.authDomain=C.loginHost;return f})(C.firebase||{})/* Google login runs on our own address (vercel.json passes /__/ on to Firebase), so Safari keeps its data */,real=!!(cfg.apiKey&&cfg.projectId),OWN=real&&cfg.authDomain===location.hostname/* a full-page Google sign-in only works when it runs on this same address */,F=null,app=null,auth=null,db=null,H={},off=[],skew=0,first=null,pend={},hint=null,sid=Math.random().toString(36).slice(2,10);
var D={mode:real?"firebase":"local",on:function(e,f){(H[e]=H[e]||[]).push(f);return D},user:null,me:null,admin:false,owner:false,settings:{},server:{codes:false,admin:false,mail:false},known:false,online:true,sid:sid};
function emit(e,a){(H[e]||[]).forEach(function(f){try{f(a)}catch(x){console.error(x)}})}
D.now=function(){return Date.now()+skew};
D.ready=new Promise(function(r){first=r});
function ts(){return F.serverTimestamp()}
function at(ms){return ms==null?null:F.Timestamp.fromMillis(ms)}
function plain(v){if(v==null||typeof v!=="object")return v;if(typeof v.toMillis==="function")return v.toMillis();if(typeof v.toUint8Array==="function")return v.toUint8Array();if(Array.isArray(v))return v.map(plain);var o={};for(var k in v)o[k]=plain(v[k]);return o}
function row(s){var d=plain(s.data({serverTimestamps:"estimate"}));if(d)d.id=s.id;return d}
function ref(){return F.doc.apply(null,[db].concat([].slice.call(arguments)))}
function col(){return F.collection.apply(null,[db].concat([].slice.call(arguments)))}
function E(code){var e=new Error(code);e.code=code;return e}

/* ---------- what students write is forced into shape before an administrator sees it ----------
   The rules limit who writes where; this limits what can come back: only known
   fields, only the right types, sane sizes. A tampered card can never break
   the panel or run code in it. */
var PHOTO=/^https:\/\/[a-z0-9.-]+\.googleusercontent\.com\//,DAY=/^\d{4}-\d\d-\d\d$/,KEY=/^[a-z0-9_-]{1,40}$/i;
function tx(v,n){return typeof v==="string"?v.replace(/[\u0000-\u0008\u000b-\u001f\u202a-\u202e\u2066-\u2069]/g,"").slice(0,n):""}
function nu(v){return typeof v==="number"&&isFinite(v)?Math.min(Math.max(v,0),1e8):0}
function wh(v){return Math.round(nu(v))}
function tm(v){return typeof v==="number"&&isFinite(v)&&Math.abs(v)<8e15?v:null}
function ob(v){return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}
function pickKeys(o,re,n,f){var r={};o=ob(o);Object.keys(o).filter(function(k){return re.test(k)}).slice(0,n).forEach(function(k){r[k]=f(o[k])});return r}
function list(v,n){v=Array.isArray(v)?v:[];var r=[];for(var i=0;i<n;i++)r.push(wh(v[i]));return r}
function ac(v){v=ob(v);var a=wh(v.a);return {a:a,c:Math.min(a,wh(v.c))}}
var CLEAN=D.clean={
  user:function(u){var s=ob(u.st),w=ob(u.now),t=ac(s),nt=ob(u.note);return {id:u.id,name:tx(u.name,80).trim()||"—",email:tx(u.email,200),phone:tx(u.phone,24),photo:PHOTO.test(u.photo||"")?tx(u.photo,600):"",lang:/^(en|ru|uz)$/.test(u.lang)?u.lang:"en",at:tm(u.at)||0,seen:tm(u.seen),ver:u.ver===true,trusted:u.trusted===true,code:D.code(u.id),blocked:u.blocked===true,blockWhy:tx(u.blockWhy,300),gone:u.gone===true,until:tm(u.until),since:tm(u.since),plan:tx(u.plan,12),pay:/^(none|pending|approved|rejected)$/.test(u.pay)?u.pay:"none",dev:tx(u.dev,80),noteSeen:tx(u.noteSeen,20),note:nt.id?{id:tx(nt.id,20),text:tx(nt.text,600),at:tm(nt.at)}:null,now:{p:tx(w.p,200),t:tx(w.t,200),at:tm(w.at)||0},
    st:{xp:wh(s.xp),lv:wh(s.lv),l:wh(s.l),a:t.a,c:t.c,q:wh(s.q),b:wh(s.b),s:wh(s.s),g:wh(s.g),w:pickKeys(s.w,DAY,31,function(v){v=list(v,3);v[0]=Math.min(v[0],5000);v[1]=Math.min(v[0],v[1]);v[2]=Math.min(v[2],1440);return v}),sub:pickKeys(s.sub,KEY,80,function(v){return list(v,4)})}}},
  pay:function(p){return {id:p.id,uid:tx(p.uid,140),name:tx(p.name,80)||"—",email:tx(p.email,200),code:D.code(tx(p.uid,140)||"--"),kind:/^[a-z]{1,12}$/.test(p.kind)?p.kind:"m",days:Math.min(wh(p.days),3660),amount:wh(p.amount),promo:tx(p.promo,40),note:tx(p.note,300),status:/^(pending|approved|rejected)$/.test(p.status)?p.status:"pending",at:tm(p.at)||0,rAt:tm(p.rAt),rBy:tx(p.rBy,140),rName:tx(p.rName,80),rNote:tx(p.rNote,300),till:tm(p.till)}},
  day:function(d){var t=ac(d);t.a=Math.min(t.a,5000);t.c=Math.min(t.c,t.a);return {id:d.id,at:tm(d.at)||0,a:t.a,c:t.c,l:wh(d.l),m:Math.min(nu(d.m),1440),q:wh(d.q),b:wh(d.b),by:pickKeys(d.by,KEY,80,ac),ev:(Array.isArray(d.ev)?d.ev:[]).slice(-500).map(function(e){e=ob(e);return {t:nu(e.t)>0?Math.min(+e.t,8e12):0,k:tx(e.k,2),r:tx(e.r,160),x:Array.isArray(e.x)?list(e.x,2):typeof e.x==="number"?nu(e.x):tx(e.x,160)}}).filter(function(e){return e.t&&e.k})}},
  log:function(g){var d=ob(g.d),o={};Object.keys(d).slice(0,12).forEach(function(k){o[k]=typeof d[k]==="number"?d[k]:tx(d[k],600)});return {id:g.id,at:tm(g.at)||0,by:tx(g.by,140),byName:tx(g.byName,80),act:tx(g.act,20),who:tx(g.who,140),whoName:tx(g.whoName,80),d:o}},
  admin:function(a){return {id:a.id,name:tx(a.name,80),email:tx(a.email,200),by:tx(a.by,140),at:tm(a.at)||0,owner:a.owner===true}},
  progress:function(d){d=ob(d);return {stats:pickKeys(d.stats,KEY,4000,ac)}}
};

/* ---------- a short code for the comment of a bank transfer ---------- */
D.code=function(uid){var h=2166136261,s="",A="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";for(var i=0;i<uid.length;i++){h^=uid.charCodeAt(i);h=Math.imul(h,16777619)}h>>>=0;for(i=0;i<5;i++){s+=A[h%32];h=Math.floor(h/32)+(i===2?uid.charCodeAt(1)*7919:0)}return "AX"+s};
/* accounts made by an administrator may have a login without an e-mail; the panel login has no mailbox either */
D.PANEL="admin@panel.axiom";
D.mailOf=function(l){l=String(l||"").trim().toLowerCase();return l.indexOf("@")>0?l:l.replace(/[^a-z0-9._-]/g,"")+"@student.axiom.local"};
D.isLogin=function(m){return /@(student\.axiom\.local|panel\.axiom)$/.test(m||"")};
D.showMail=function(m){return /@student\.axiom\.local$/.test(m||"")?m.split("@")[0]:m||""};

/* ---------- the small server (api/account.js): codes by e-mail, account actions ---------- */
function api(action,body,open){return Promise.resolve(open||!auth||!auth.currentUser?"":F.getIdToken(auth.currentUser)).then(function(t){return fetch("api/account?do="+action,{method:"POST",cache:"no-store",headers:Object.assign({"content-type":"application/json"},t?{authorization:"Bearer "+t}:{}),body:JSON.stringify(body||{})})}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok)throw E(j.error||"server/"+r.status);return j})})}
D.api=api;
/* proof of sign-in for the site's own server functions (Axi's answers) */
D.token=function(){return real&&auth&&auth.currentUser?F.getIdToken(auth.currentUser).catch(function(){return ""}):Promise.resolve("")};
function probe(){if(!real)return Promise.resolve();return fetch("api/account",{cache:"no-store"}).then(function(r){var d=r.headers.get("date");if(d)skew=Date.parse(d)-Date.now();if(Math.abs(skew)<4000)skew=0;return r.ok?r.json():{}}).then(function(j){D.server={codes:!!j.codes,admin:!!j.admin,mail:!!j.mail}}).catch(function(){})}

/* ---------- start ---------- */
var started=null;
function script(src){return new Promise(function(ok,no){var s=document.createElement("script");s.src=window.X3BOOT&&X3BOOT.V?X3BOOT.V(src):src;s.onload=function(){s.remove();ok()};s.onerror=function(){no(E("network"))};document.body.appendChild(s)})}
D.start=function(){return started||(started=script(real?"js/fb.js":"js/fb-local.js").then(function(){F=real?FBSDK:FBLOCAL.sdk;app=F.initializeApp(real?cfg:{});auth=F.auth(app);db=F.db(app);if(auth.useDeviceLanguage)try{auth.useDeviceLanguage()}catch(e){}probe();
    F.onSnapshot(ref("settings","public"),function(s){D.settings=s.exists()?plain(s.data()):{};try{localStorage.setItem("axiom_settings",JSON.stringify(D.settings))}catch(e){}emit("settings",D.settings)},function(e){D.rulesProblem=e.code;emit("error",e)});
    if(OWN)F.getRedirectResult(auth).catch(function(e){emit("error",e)});
    F.onAuthStateChanged(auth,function(u){setUser(u).catch(function(e){console.warn("account",e);emit("error",e)}).then(function(){D.known=true;first(D);emit("ready")})});return D})
  .catch(function(e){started=null;D.online=false;emit("error",e);throw e}))};
/* Firestore waits for the network without an end; people should not have to */
function within(p,ms){return new Promise(function(ok,no){var t=setTimeout(function(){no(E("network"))},ms||15000);p.then(function(v){clearTimeout(t);ok(v)},function(e){clearTimeout(t);no(e)})})}
/* the card is read (or made) once after each sign-in; everything that touches it waits for that. No connection? It tries again by itself. */
var cardP=null,again=0,tries=0;
function carded(){return within(cardP||Promise.reject(E("signed-out")),20000)}
function setUser(u){clearTimeout(again);var p=cardP=setUser1(u);p.then(function(){tries=0},function(){if(cardP===p&&auth.currentUser)again=setTimeout(function(){if(cardP===p&&auth.currentUser)setUser(auth.currentUser).catch(function(){})},Math.min(60000,3000*Math.pow(2,tries++)))});return within(p,20000)}
addEventListener("online",function(){if(auth&&auth.currentUser&&!D.me){tries=0;setUser(auth.currentUser).catch(function(){})}});
function setUser1(u){off.forEach(function(f){f()});off=[];D.me=null;D.admin=false;D.owner=false;if(!u){D.user=null;emit("user",null);return Promise.resolve()}
  D.user={uid:u.uid,email:u.email||"",phone:u.phoneNumber||"",name:u.displayName||pend.name||"",photo:PHOTO.test(u.photoURL||"")?u.photoURL:"",verified:!!u.emailVerified||!!u.phoneNumber,google:(u.providerData||[]).some(function(p){return p.providerId==="google.com"}),pw:(u.providerData||[]).some(function(p){return p.providerId==="password"})};var uid=u.uid;
  return F.getDoc(ref("users",uid)).then(function(s){if(s.exists())return row(s);var c=card(u);return F.setDoc(ref("users",uid),c).then(function(){return {id:uid,name:c.name,email:c.email,blocked:false,until:null,pay:"none",at:D.now(),fresh:true}})}).then(function(c){if(!auth.currentUser||auth.currentUser.uid!==uid)return;D.me=c;
    if(D.user.verified&&!c.ver&&!c.fresh)F.updateDoc(ref("users",uid),{ver:true,seen:ts()}).catch(function(){});
    off.push(F.onSnapshot(ref("users",uid),function(s){if(!s.exists())return;D.me=row(s);emit("me",D.me)},function(e){emit("error",e)}));return adminCheck(uid)}).then(function(){emit("user",D.user);emit("me",D.me)})}
function card(u){var n=(pend.name||u.displayName||(u.email?D.showMail(u.email).split("@")[0]:"")||u.phoneNumber||"Student").slice(0,80);return {name:n,email:u.email||"",phone:u.phoneNumber||"",photo:PHOTO.test(u.photoURL||"")?u.photoURL.slice(0,600):"",lang:typeof LANG==="function"?LANG():"en",at:ts(),seen:ts(),src:pend.src||((u.providerData||[])[0]||{}).providerId||"password",ver:!!u.emailVerified||!!u.phoneNumber,code:D.code(u.uid),blocked:false,trusted:false,until:null,pay:"none",dev:D.device(),terms:"2026-12-30"}}
/* an administrator is in "admins". The owner's document there has owner = true (written in the Firebase console);
   the owner's Google account, named in the rules, is added on the first visit. Neither needs a confirmation code. */
function adminCheck(uid){var me=ref("admins",uid),who=function(){return {email:D.user.email,name:D.user.name||D.me.name,at:ts(),by:uid}},add=function(){return F.setDoc(me,who()).then(function(){return "owner"})};D.owner=false;
  return F.getDoc(me).then(function(s){var a=s.exists()?s.data():null;if(a&&a.owner===true){if(!a.email)F.setDoc(me,who(),{merge:true}).catch(function(){});return "owner"}if(a&&a.by===uid)return "owner";if(!D.user.verified)return a?"admin":false;if(a)return a.by?"admin":add().catch(function(){return "admin"});
    if(!real)return F.getDocs(col("admins")).then(function(q){return q.empty?add():false});return F.getDoc(ref("settings","private")).then(add,function(){return false})}).catch(function(){return false}).then(function(v){D.admin=!!v;D.owner=v==="owner"})}
D.device=function(){var a=navigator.userAgent,o=/iPhone/.test(a)?"iPhone":/iPad/.test(a)?"iPad":/Android/.test(a)?"Android":/Windows/.test(a)?"Windows":/Mac/.test(a)?"Mac":/Linux/.test(a)?"Linux":"?",b=/Edg\//.test(a)?"Edge":/OPR\//.test(a)?"Opera":/YaBrowser/.test(a)?"Yandex":/SamsungBrowser/.test(a)?"Samsung":/Firefox/.test(a)?"Firefox":/Chrome|CriOS/.test(a)?"Chrome":/Safari/.test(a)?"Safari":"?";return b+" · "+o};

/* ---------- signing in ---------- */
D.google=function(){pend={src:"google.com"};var p=new F.GoogleAuthProvider();if(p.setCustomParameters)p.setCustomParameters({prompt:"select_account"});return F.signInWithPopup(auth,p).catch(function(e){if(OWN&&/popup-blocked|operation-not-supported|web-storage/.test(e.code))return F.signInWithRedirect(auth,p);throw e})};
D.signUp=function(o){pend={name:String(o.name||"").trim().slice(0,80),src:"password"};return F.createUserWithEmailAndPassword(auth,o.email.trim(),o.password).then(function(c){return F.updateProfile(c.user,{displayName:pend.name}).catch(function(){}).then(carded).then(function(){return D.sendCode()})})};
D.signIn=function(o){pend={};return F.signInWithEmailAndPassword(auth,D.mailOf(o.login),o.password)};
D.sendCode=function(){var u=auth.currentUser;if(!u)return Promise.reject(E("signed-out"));if(!real)return Promise.resolve({way:"code",test:FBLOCAL.sendCode(u.uid)});if(D.server.codes)return api("code_send",{lang:LANG()}).then(function(){return {way:"code"}});return F.sendEmailVerification(u).then(function(){return {way:"link"}})};
function confirmed(){var u=auth.currentUser;return F.reload(u).then(function(){return F.getIdToken(u,true)}).then(function(){if(!u.emailVerified)return false;return carded().then(function(){D.user.verified=true;return within(F.updateDoc(ref("users",u.uid),{ver:true,seen:ts()}),8000).catch(function(){})}).then(function(){return within(adminCheck(u.uid),12000)}).then(function(){emit("user",D.user);return true})})}
D.checkCode=function(c){var u=auth.currentUser;c=String(c).replace(/\D/g,"");if(!real)return FBLOCAL.checkCode(u.uid,c)?confirmed():Promise.reject(E("bad_code"));return api("code_check",{code:c}).then(confirmed)};
D.checkLink=function(){return auth&&auth.currentUser?confirmed():Promise.resolve(false)};
D.resetStart=function(login){var m=D.mailOf(login);if(D.isLogin(m))return Promise.reject(E("login-reset"));if(!real){var id=FBLOCAL.byMail(m);return Promise.resolve({way:"code",test:id?FBLOCAL.sendCode(id):"000000"})}if(D.server.codes)return api("reset_send",{email:m,lang:LANG()},1).then(function(){return {way:"code"}});return F.sendPasswordResetEmail(auth,m).catch(function(e){if(e.code!=="auth/user-not-found")throw e}).then(function(){return {way:"link"}})};
D.resetFinish=function(login,code,pw){var m=D.mailOf(login);if(!real){var id=FBLOCAL.byMail(m);if(!id||!FBLOCAL.checkCode(id,code))return Promise.reject(E("bad_code"));FBLOCAL.setPassword(id,pw);return D.signIn({login:m,password:pw})}return api("reset_check",{email:m,code:String(code).replace(/\D/g,""),password:pw},1).then(function(){return D.signIn({login:m,password:pw})})};
/* a new password for yourself: Firebase asks for the old one first */
D.changePassword=function(old,pw){var u=auth&&auth.currentUser;if(!u)return Promise.reject(E("signed-out"));return within(F.reauthenticateWithCredential(u,F.EmailAuthProvider.credential(u.email,old)).then(function(){return F.updatePassword(u,pw)}),20000)};
var phoneConf=null,cap=null;
D.phoneStart=function(num,box){num="+"+String(num).replace(/\D/g,"");if(real){if(cap)try{cap.clear()}catch(e){}cap=new F.RecaptchaVerifier(auth,box,{size:"invisible"})}return F.signInWithPhoneNumber(auth,num,cap).then(function(c){phoneConf=c;return {way:"code",test:real?null:FBLOCAL.code}})};
D.phoneFinish=function(code,name){pend={name:name||"",src:"phone"};return phoneConf?phoneConf.confirm(String(code).replace(/\D/g,"")):Promise.reject(E("bad_code"))};
D.signOut=function(){return F&&auth?F.signOut(auth):Promise.resolve()};

/* ---------- the student's own data ---------- */
D.rename=function(n){n=String(n).trim().slice(0,80);if(!n||!D.user)return Promise.resolve();return F.updateDoc(ref("users",D.user.uid),{name:n,seen:ts()}).then(function(){return F.updateProfile(auth.currentUser,{displayName:n}).catch(function(){})})};
D.noteSeen=function(id){return D.user?F.updateDoc(ref("users",D.user.uid),{noteSeen:id,seen:ts()}):Promise.resolve()};
function bytes(dataUrl){var s=atob(String(dataUrl).split(",")[1]||""),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
D.pay=function(o){var u=D.user;if(!u)return Promise.reject(E("signed-out"));var b=bytes(o.file.dataUrl);if(b.length>940000)return Promise.reject(E("receipt-too-large"));var p=F.doc(col("payments")),w=F.writeBatch(db);
  w.set(p,{uid:u.uid,name:(D.me&&D.me.name)||u.name||"",email:u.email||u.phone||"",code:D.code(u.uid),kind:o.kind,days:o.days|0,amount:Math.round(o.amount),promo:o.promo||"",note:String(o.note||"").slice(0,300),status:"pending",at:ts()});w.set(ref("receipts",p.id),{uid:u.uid,type:o.file.type,b:F.Bytes.fromUint8Array(b)});w.update(ref("users",u.uid),{pay:"pending",lastPay:ts(),seen:ts()});
  return within(w.commit(),90000).then(function(){if(real&&D.server.admin)api("notify",{kind:"receipt",id:p.id}).catch(function(){});return p.id})};
D.myPayments=function(cb){if(!D.user){cb([]);return function(){}}return F.onSnapshot(F.query(col("payments"),F.where("uid","==",D.user.uid)),function(q){cb(q.docs.map(row).sort(function(a,b){return b.at-a.at}))},function(e){emit("error",e)})};
D.receipt=function(id){return F.getDoc(ref("receipts",id)).then(function(s){if(!s.exists())return null;var d=plain(s.data());if(!/^(image\/(jpeg|png|webp)|application\/pdf)$/.test(d.type))d.type="application/octet-stream";return {type:d.type,url:URL.createObjectURL(new Blob([d.b],{type:d.type}))}})};
D.flush=function(o){var u=D.user;if(!u)return Promise.resolve();var w=F.writeBatch(db),c={seen:ts()};["st","now","dev","lang"].forEach(function(k){if(o[k]!==undefined)c[k]=o[k]});w.update(ref("users",u.uid),c);if(o.day){var d={at:ts()},by={},i=o.inc||{};["a","c","l","m","q","b"].forEach(function(k){if(i[k])d[k]=F.increment(i[k])});for(var r in o.by||{})by[r]={a:F.increment(o.by[r][0]),c:F.increment(o.by[r][1])};if(Object.keys(by).length)d.by=by;if(o.ev&&o.ev.length)d.ev=F.arrayUnion.apply(null,o.ev);w.set(ref("users",u.uid,"days",o.day),d,{merge:true})}return w.commit()};
function pack(s){var u=new TextEncoder().encode(s);return F.gz?[F.gz(u),1]:[u,0]}
function unpack(d){if(!d||!d.z)return null;var u=d.v===1&&F.ungz?F.ungz(d.z):d.z;try{return JSON.parse(new TextDecoder().decode(u))}catch(e){return null}}
D.saveProgress=function(s){if(!D.user)return Promise.resolve();var p=pack(s);if(p[0].length>980000)return Promise.reject(E("progress-too-large"));return F.setDoc(ref("progress",D.user.uid),{z:F.Bytes.fromUint8Array(p[0]),v:p[1],n:s.length,at:ts(),src:sid})};
D.loadProgress=function(uid){return F.getDoc(ref("progress",uid||D.user.uid)).then(function(s){if(!s.exists())return null;var d=plain(s.data());return {data:unpack(d),at:d.at,src:d.src}})};

/* ---------- administration ---------- */
var A=D.a={};
function logRow(w,act,who,name,d){w.set(F.doc(col("adminlog")),{at:ts(),by:D.user.uid,byName:(D.me&&D.me.name)||D.user.email||"",act:act,who:who||"",whoName:name||"",d:d||{}})}
function batch(act,who,name,d,fill){var w=F.writeBatch(db);fill(w);logRow(w,act,who,name,d);return within(w.commit(),20000)}
A.users=function(cb,bad,n){return F.onSnapshot(F.query(col("users"),F.orderBy("at","desc"),F.limit(n||1500)),function(q){cb(q.docs.map(function(x){return CLEAN.user(row(x))}))},bad)};
A.payments=function(cb,bad,n){return F.onSnapshot(F.query(col("payments"),F.orderBy("at","desc"),F.limit(n||600)),function(q){cb(q.docs.map(function(x){return CLEAN.pay(row(x))}))},bad)};
A.waiting=function(cb){return F.onSnapshot(F.query(col("payments"),F.where("status","==","pending")),function(q){cb(q.docs.length)},function(){})};
A.log=function(cb,bad,n){return F.onSnapshot(F.query(col("adminlog"),F.orderBy("at","desc"),F.limit(n||200)),function(q){cb(q.docs.map(function(x){return CLEAN.log(row(x))}))},bad)};
A.admins=function(cb,bad){return F.onSnapshot(col("admins"),function(q){cb(q.docs.map(function(x){return CLEAN.admin(row(x))}))},bad)};
A.days=function(uid,cb,bad,n){return F.onSnapshot(F.query(col("users",uid,"days"),F.orderBy("at","desc"),F.limit(n||31)),function(q){cb(q.docs.map(function(x){return CLEAN.day(row(x))}))},bad)};
A.note=function(uid){return F.getDoc(ref("adminnotes",uid)).then(function(s){return s.exists()?plain(s.data()).text||"":""})};
A.saveNote=function(uid,t){return F.setDoc(ref("adminnotes",uid),{text:String(t).slice(0,4000),at:ts(),by:D.user.uid})};
/* the end of access after adding days: on top of what is left, or from now */
A.plus=function(until,days){return Math.max(D.now(),until||0)+days*864e5};
A.review=function(p,ok,o){o=o||{};return F.runTransaction(db,function(t){return Promise.all([t.get(ref("payments",p.id)),t.get(ref("users",p.uid))]).then(function(r){if(!r[0].exists())throw E("not-found");var pay=plain(r[0].data()),u=r[1].exists()?plain(r[1].data()):null;if(pay.status!=="pending")throw E("already-reviewed");var till=null;
    if(ok&&pay.kind!=="donate"&&u){till=o.until||A.plus(u.until,o.days||pay.days||30);t.update(ref("users",p.uid),{until:at(till),plan:pay.kind,since:u.until>D.now()&&u.since?at(u.since):at(D.now()),pay:"approved",trusted:true})}else if(u)t.update(ref("users",p.uid),{pay:ok?"approved":"rejected"});
    t.update(ref("payments",p.id),{status:ok?"approved":"rejected",rAt:ts(),rBy:D.user.uid,rName:(D.me&&D.me.name)||"",rNote:String(o.note||"").slice(0,300),till:at(till)});logRow(t,ok?"pay_ok":"pay_no",p.uid,pay.name,{amount:pay.amount,kind:pay.kind,till:till,note:o.note||""});return till})}).then(function(till){if(real&&D.server.mail)api("notify",{kind:"decision",id:p.id}).catch(function(){});return till})};
A.setUntil=function(u,till,why){return batch(till&&till>D.now()?"access_set":"access_end",u.id,u.name,{till:till,was:u.until||null,note:why||""},function(w){w.update(ref("users",u.id),till&&till>D.now()?{until:at(till),plan:u.plan||"gift",since:u.until>D.now()&&u.since?at(u.since):at(D.now()),trusted:true}:{until:at(Math.min(till||D.now(),D.now()))})})};
A.block=function(u,on,why){return batch(on?"block":"unblock",u.id,u.name,{note:why||""},function(w){w.update(ref("users",u.id),{blocked:!!on,blockWhy:on?String(why||"").slice(0,300):""})}).then(function(){if(!real){FBLOCAL.disable(u.id,on);return}if(D.server.admin)return api("admin",{op:on?"disable":"enable",uid:u.id}).catch(function(){})})};
A.message=function(u,text){return batch("message",u.id,u.name,{text:text},function(w){w.update(ref("users",u.id),{note:{id:Math.random().toString(36).slice(2,10),text:String(text).slice(0,600),at:at(D.now())}})})};
A.rename=function(u,n){return batch("rename",u.id,n,{was:u.name},function(w){w.update(ref("users",u.id),{name:String(n).slice(0,80)})})};
A.create=function(o){var mail=D.mailOf(o.login),a2=F.initializeApp(real?cfg:{},"axiom-add-"+Date.now()),au=F.auth(a2,true);return F.createUserWithEmailAndPassword(au,mail,o.password).then(function(c){var uid=c.user.uid;return F.updateProfile(c.user,{displayName:o.name}).catch(function(){}).then(function(){return F.signOut(au).catch(function(){})}).then(function(){return batch("create",uid,o.name,{login:D.showMail(mail),till:o.until||null},function(w){w.set(ref("users",uid),{name:String(o.name).slice(0,80),email:mail,phone:"",photo:"",lang:o.lang||"en",at:ts(),seen:null,src:"admin",ver:true,trusted:true,code:D.code(uid),blocked:false,until:at(o.until||null),plan:o.until?"gift":"",since:o.until?ts():null,pay:"none"})})}).then(function(){return uid})}).then(function(x){F.deleteApp(a2).catch(function(){});return x},function(e){F.deleteApp(a2).catch(function(){});throw e})};
A.remove=function(u){return F.getDocs(col("users",u.id,"days")).then(function(q){var L=q.docs.map(function(d){return d.ref});var step=function(){if(!L.length)return Promise.resolve();var w=F.writeBatch(db);L.splice(0,400).forEach(function(r){w.delete(r)});return w.commit().then(step)};return step()}).then(function(){var full=!real||D.server.admin;return batch("delete",u.id,u.name,{email:u.email||""},function(w){w.delete(ref("progress",u.id));w.delete(ref("adminnotes",u.id));if(full)w.delete(ref("users",u.id));else w.set(ref("users",u.id),{name:u.name||"",email:u.email||"",phone:"",at:at(u.at||D.now()),blocked:true,blockWhy:"",trusted:false,until:null,pay:"none",gone:true})})}).then(function(){if(!real){FBLOCAL.drop(u.id);return}if(D.server.admin)return api("admin",{op:"delete",uid:u.id})})};
A.password=function(u,pw){if(!real){FBLOCAL.setPassword(u.id,pw);return batch("password",u.id,u.name,{},function(){})}if(!D.server.admin)return Promise.reject(E("needs-server"));return api("admin",{op:"password",uid:u.id,password:pw}).then(function(){return batch("password",u.id,u.name,{},function(){})})};
A.resetMail=function(u){if(D.isLogin(u.email))return Promise.reject(E("login-reset"));return F.sendPasswordResetEmail(auth,u.email).then(function(){return batch("reset_mail",u.id,u.name,{},function(){})})};
A.kick=function(u){return D.server.admin?api("admin",{op:"signout",uid:u.id}):Promise.reject(E("needs-server"))};
A.setAdmin=function(u,on){return batch(on?"admin_add":"admin_drop",u.id,u.name,{},function(w){var r=ref("admins",u.id);if(on)w.set(r,{email:u.email||"",name:u.name||"",at:ts(),by:D.user.uid});else w.delete(r)})};
A.saveSettings=function(o,what){return batch("settings","","",{what:what||Object.keys(o).join(", ")},function(w){w.set(ref("settings","public"),o,{merge:true})})};
A.dropPayment=function(p){return batch("pay_delete",p.uid,p.name,{amount:p.amount},function(w){w.delete(ref("payments",p.id));w.delete(ref("receipts",p.id))})};
A.addPayment=function(u,o){return batch("pay_add",u.id,u.name,{amount:o.amount,note:o.note||""},function(w){w.set(F.doc(col("payments")),{uid:u.id,name:u.name||"",email:u.email||"",code:u.code||"",kind:o.kind||"cash",days:o.days|0,amount:Math.round(o.amount),promo:"",note:String(o.note||"").slice(0,300),status:"approved",at:ts(),rAt:ts(),rBy:D.user.uid,rName:(D.me&&D.me.name)||"",rNote:""})})};

/* ---------- plain words for what went wrong ---------- */
D.say=function(e){var c=String(e&&(e.code||e.message)||"").replace(/^auth\//,"").replace(/^firestore\//,"");var M={
  "invalid-credential":T3("Wrong e-mail, login or password.","Неверная почта, логин или пароль.","Pochta, login yoki parol notoʻgʻri."),"wrong-password":0,"user-not-found":0,"invalid-login-credentials":0,
  "email-already-in-use":T3("This e-mail already has an account. Sign in instead.","У этой почты уже есть аккаунт. Просто войди.","Bu pochtada hisob bor. Shunchaki kir."),
  "invalid-email":T3("Check the e-mail address.","Проверь адрес почты.","Pochta manzilini tekshir."),
  "weak-password":T3("Use at least 8 characters.","Нужно минимум 8 символов.","Kamida 8 ta belgi kerak."),
  "too-many-requests":T3("Too many attempts. Wait a few minutes.","Слишком много попыток. Подожди несколько минут.","Urinishlar koʻp. Bir necha daqiqa kut."),too_many:0,
  "user-disabled":T3("This account is suspended.","Этот аккаунт заблокирован.","Bu hisob toʻxtatilgan."),
  "popup-closed-by-user":T3("The Google window was closed.","Окно Google закрыто.","Google oynasi yopildi."),"cancelled-popup-request":0,
  "popup-blocked":T3("The browser blocked the Google window. Allow pop-ups for this site and press again.","Браузер заблокировал окно Google. Разреши всплывающие окна для этого сайта и нажми ещё раз.","Brauzer Google oynasini blokladi. Bu sayt uchun qalqib chiquvchi oynalarga ruxsat berib, yana bos."),
  "operation-not-supported-in-this-environment":T3("Google does not work in this browser. Open the site in Chrome or Safari, or use your e-mail.","Google не работает в этом браузере. Открой сайт в Chrome или Safari или войди по почте.","Google bu brauzerda ishlamaydi. Saytni Chrome yoki Safarida och yoki pochta bilan kir."),"web-storage-unsupported":0,
  "network-request-failed":T3("No connection. Check the internet and try again.","Нет связи. Проверь интернет и попробуй снова.","Aloqa yoʻq. Internetni tekshirib, qayta urin."),unavailable:0,network:0,"Failed to fetch":0,
  "unauthorized-domain":T3("This site address is not allowed yet. The owner adds it in Firebase: Authentication → Settings → Authorized domains.","Этот адрес сайта ещё не разрешён. Владелец добавляет его в Firebase: Authentication → Settings → Authorized domains.","Bu sayt manzili hali ruxsat etilmagan. Egasi uni Firebase’da qoʻshadi: Authentication → Settings → Authorized domains."),
  "operation-not-allowed":T3("This way of signing in is switched off in Firebase: Authentication → Sign-in method.","Этот способ входа выключен в Firebase: Authentication → Sign-in method.","Bu kirish usuli Firebase’da oʻchirilgan: Authentication → Sign-in method."),"configuration-not-found":0,
  "permission-denied":T3("The database refused this. If you are the owner, publish firebase/firestore.rules again.","База отклонила действие. Если ты владелец, опубликуй firebase/firestore.rules ещё раз.","Baza buni rad etdi. Egasi boʻlsang, firebase/firestore.rules faylini qayta eʼlon qil."),
  bad_code:T3("That code is not right.","Код неверный.","Kod notoʻgʻri."),"invalid-verification-code":0,expired:T3("This code has expired. Send a new one.","Код устарел. Отправь новый.","Kod eskirgan. Yangisini yubor."),"code-expired":0,
  wait:T3("Wait a minute before sending another code.","Подожди минуту перед новым кодом.","Yangi koddan oldin bir daqiqa kut."),
  "login-reset":T3("This login has no mailbox. Ask the administrator for a new password.","У этого логина нет почтового ящика. Попроси новый пароль у администратора.","Bu loginning pochta qutisi yoʻq. Administratordan yangi parol soʻra."),
  "receipt-too-large":T3("The file is too large. Send a screenshot instead.","Файл слишком большой. Отправь скриншот.","Fayl juda katta. Skrinshot yubor."),
  "already-reviewed":T3("This payment has already been checked.","Этот платёж уже проверен.","Bu toʻlov allaqachon tekshirilgan."),
  "is-admin":T3("This is an administrator. Take the role away first.","Это администратор. Сначала сними эту роль.","Bu administrator. Avval bu rolni olib tashla."),
  "needs-server":T3("This needs the server key (step 4 of the guide).","Для этого нужен ключ сервера (шаг 4 инструкции).","Buning uchun server kaliti kerak (qoʻllanmaning 4-qadami)."),
  "resource-exhausted":T3("Today's free database limit is used up, or the browser storage is full.","Дневной лимит базы исчерпан или заполнено хранилище браузера.","Bugungi bepul limit tugadi yoki brauzer xotirasi toʻlgan.")};
  var k=Object.keys(M),i=k.indexOf(c);while(i>0&&M[k[i]]===0)i--;return i>-1?M[k[i]]:T3("Something went wrong. Try again.","Что-то пошло не так. Попробуй ещё раз.","Nimadir xato ketdi. Qayta urin.")+(c?" ("+c+")":"")};
D.uid=function(){return D.user&&D.user.uid};
D.real=real;
try{D.settings=JSON.parse(localStorage.getItem("axiom_settings")||"{}")||{}}catch(e){}
return D})();
