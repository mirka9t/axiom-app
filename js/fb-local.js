/* =====================================================================
   AXIOM — test mode
   While no Firebase project is connected (js/axiom-config.js), this file
   stands in for it: the same functions, but every account, payment and
   receipt lives only in this browser. So the owner can try registration,
   codes, payment, approval and the admin panel before connecting
   anything — and the very same app code runs with the real database.
   The first account created in test mode is the administrator, and so is
   the panel login admin@panel.axiom: the password typed the first time is
   the one it keeps in this browser.
   Not for real students: nothing here leaves the device.
   ===================================================================== */
(function(){
var KEY="axiom_test_db",mem=null,subs=[],auths=[];
function load(){if(mem)return mem;try{mem=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}if(!mem)mem={users:{},docs:{},cur:null};return mem}
function save(){try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){var x=new Error("storage full");x.code="resource-exhausted";throw x}}
function err(code){var e=new Error(code);e.code=code;return e}
function id(){var s="",c="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",a=crypto.getRandomValues(new Uint8Array(20));for(var i=0;i<20;i++)s+=c[a[i]%62];return s}
function wait(v){return new Promise(function(r){setTimeout(function(){r(v)},30)})}

/* ---------- values that need care: times and bytes ---------- */
function Timestamp(ms){this.ms=ms}Timestamp.fromMillis=function(m){return new Timestamp(m)};Timestamp.now=function(){return new Timestamp(Date.now())};Timestamp.prototype.toMillis=function(){return this.ms};
function Bytes(u){this.u=u}Bytes.fromUint8Array=function(u){return new Bytes(u)};Bytes.prototype.toUint8Array=function(){return this.u};
function Op(k,v){this.k=k;this.v=v}
function b64(u){var s="";for(var i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}
function un64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function enc(v){if(v instanceof Timestamp)return {__t:v.ms};if(v instanceof Bytes)return {__b:b64(v.u)};if(Array.isArray(v))return v.map(enc);if(v&&typeof v==="object"){var o={};for(var k in v)if(v[k]!==undefined)o[k]=enc(v[k]);return o}return v}
function dec(v){if(Array.isArray(v))return v.map(dec);if(v&&typeof v==="object"){if("__t" in v)return new Timestamp(v.__t);if("__b" in v)return new Bytes(un64(v.__b));var o={};for(var k in v)o[k]=dec(v[k]);return o}return v}
function put(cur,v,now){if(!(v instanceof Op))return v&&typeof v==="object"&&!Array.isArray(v)&&!(v instanceof Timestamp)&&!(v instanceof Bytes)?each(v,now):enc(v);
  if(v.k==="time")return {__t:now};if(v.k==="inc")return (typeof cur==="number"?cur:0)+v.v;if(v.k==="union"){var a=Array.isArray(cur)?cur.slice():[];v.v.forEach(function(x){var e=JSON.stringify(enc(x));if(!a.some(function(y){return JSON.stringify(y)===e}))a.push(enc(x))});return a}return undefined}
function each(o,now){var r={};for(var k in o){if(o[k]===undefined)continue;var x=put(undefined,o[k],now);if(x!==undefined)r[k]=x}return r}
function merge(cur,v,now){var r=Object.assign({},cur||{});for(var k in v){if(v[k]===undefined)continue;if(v[k] instanceof Op&&v[k].k==="del"){delete r[k];continue}var x=v[k],c=r[k];if(x&&typeof x==="object"&&!Array.isArray(x)&&!(x instanceof Op)&&!(x instanceof Timestamp)&&!(x instanceof Bytes)&&c&&typeof c==="object"&&!Array.isArray(c)&&!("__t" in c)&&!("__b" in c))r[k]=merge(c,x,now);else r[k]=put(c,x,now)}return r}
function upd(cur,v,now){var r=JSON.parse(JSON.stringify(cur));for(var k in v){if(v[k]===undefined)continue;var p=k.split("."),o=r;while(p.length>1){var q=p.shift();o=o[q]=(o[q]&&typeof o[q]==="object")?o[q]:{}}if(v[k] instanceof Op&&v[k].k==="del")delete o[p[0]];else o[p[0]]=put(o[p[0]],v[k],now)}return r}

/* ---------- documents ---------- */
function Ref(path){this.path=path;this.id=path.split("/").pop()}
function doc(a){var p=[].slice.call(arguments,1);if(a instanceof Col)return new Ref(a.path+"/"+(p[0]||id()));return new Ref(p.join("/"))}
function Col(path){this.path=path}
function collection(a){return new Col([].slice.call(arguments,1).join("/"))}
function Snap(ref,raw){this.id=ref.id;this.ref=ref;this.raw=raw;this.metadata={hasPendingWrites:false,fromCache:false}}Snap.prototype.exists=function(){return this.raw!==undefined};Snap.prototype.data=function(){return this.raw===undefined?undefined:dec(this.raw)};
var guard=function(){return true}; /* tests put the security rules here */
function check(op,path,before,after,all,now){if(!guard({op:op,path:path,before:before,after:after,all:all,auth:who(),now:now||Date.now()}))throw err("permission-denied")}
function who(){var m=load(),u=m.cur&&m.users[m.cur];return u?{uid:m.cur,token:{email:u.email||"",email_verified:!!u.ver,name:u.name||""}}:null}
function getDoc(r){return wait().then(function(){var raw=load().docs[r.path];check("get",r.path,raw);return new Snap(r,raw)})}
function run(q){var d=load().docs,base=q.path+"/",out=[],c=q.cons||[];for(var p in d){if(p.indexOf(base)===0&&p.indexOf("/",base.length)<0)out.push(new Snap(new Ref(p),d[p]))}
  function val(s,f){if(f===DOCID)return s.id;var v=f.split(".").reduce(function(o,k){return o==null?undefined:o[k]},s.raw);return v&&typeof v==="object"&&"__t" in v?v.__t:v}function cv(v){return v instanceof Timestamp?v.ms:v}
  c.forEach(function(x){if(x.t==="where")out=out.filter(function(s){var v=val(s,x.f),w=cv(x.v);if(v===undefined)return false;return x.o==="=="?v===w:x.o===">"?v>w:x.o===">="?v>=w:x.o==="<"?v<w:x.o==="<="?v<=w:x.o==="!="?v!==w:x.o==="in"?x.v.indexOf(v)>-1:false});
    if(x.t==="order")out=out.filter(function(s){return val(s,x.f)!==undefined}).sort(function(a,b){var p=val(a,x.f),q=val(b,x.f);return (p<q?-1:p>q?1:0)*(x.d==="desc"?-1:1)});if(x.t==="limit")out=out.slice(0,x.n)});
  out.forEach(function(s){check("list",s.ref.path,s.raw)});if(!out.length)check("list",q.path+"/-",undefined);return {docs:out,size:out.length,empty:!out.length,forEach:function(f){out.forEach(f)}}}
function getDocs(q){return wait().then(function(){return run(q)})}
function commit(ops){var m=load(),now=Date.now(),next=Object.assign({},m.docs),plan=[];
  ops.forEach(function(o){var b=next[o.r.path],a;if(o.k==="set")a=o.m?merge(b,o.v,now):each(o.v,now);else if(o.k==="upd"){if(b===undefined)throw err("not-found");a=upd(b,o.v,now)}else a=undefined;if(a===undefined)delete next[o.r.path];else next[o.r.path]=a;plan.push([o.k==="del"?"delete":m.docs[o.r.path]===undefined?"create":"update",o.r.path,m.docs[o.r.path],a])});
  plan.forEach(function(p){check(p[0],p[1],p[2],p[3],next,now)});m.docs=next;save();ping()}
function ping(){subs.slice().forEach(function(s){s.run()})}
function onSnapshot(q,next,bad){var last=null,s={run:function(){setTimeout(function(){if(subs.indexOf(s)<0)return;try{var r,k;if(q instanceof Ref){var raw=load().docs[q.path];check("get",q.path,raw);k=JSON.stringify(raw)||"";r=new Snap(q,raw)}else{r=run(q);k=JSON.stringify(r.docs.map(function(d){return [d.id,d.raw]}))}if(k===last)return;last=k;next(r)}catch(e){subs.splice(subs.indexOf(s),1);if(bad)bad(e)}},10)}};subs.push(s);s.run();return function(){var i=subs.indexOf(s);if(i>-1)subs.splice(i,1)}}
addEventListener("storage",function(e){if(e.key!==KEY)return;var was=mem&&mem.cur;mem=null;load();mem.cur=was;ping()});

/* ---------- accounts ---------- */
function userObj(uid){var u=load().users[uid];return u?{uid:uid,email:u.email||null,displayName:u.name||null,photoURL:null,phoneNumber:u.phone||null,emailVerified:!!u.ver,providerData:[{providerId:u.prov||"password"}],getIdToken:function(){return Promise.resolve("test."+uid)}}:null}
function hash(p){var s=0;p=String(p);for(var i=0;i<p.length;i++)s=(s*31+p.charCodeAt(i))>>>0;return s.toString(36)+p.length}
function Auth(m){this.memory=m;this.cur=null;this.currentUser=null}
function setCur(a,uid){var m=load();a.cur=uid;if(!a.memory){m.cur=uid;save()}a.currentUser=userObj(uid);auths.filter(function(x){return x.a===a}).forEach(function(x){setTimeout(function(){x.f(a.currentUser)},0)})}
function byMail(e){var m=load();e=String(e||"").toLowerCase();for(var k in m.users)if(m.users[k].email===e)return k;return null}
/* what the owner does once in the Firebase console with a real project */
var BOSS="admin@panel.axiom";
function boss(e,p){if(String(e).toLowerCase()!==BOSS||byMail(BOSS)||String(p).length<6)return;var m=load(),u=id();m.users[u]={email:BOSS,name:"Admin",pw:hash(p),ver:false};m.docs["admins/"+u]={email:BOSS,name:"Admin",by:"console",owner:true,at:{__t:Date.now()}};save()}
var P=window.FBLOCAL={sdk:null,guard:function(f){guard=f},code:null,
  /* what the server does with a real project */
  sendCode:function(uid){P.code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);P.codeFor=uid;return P.code},
  checkCode:function(uid,c){if(P.codeFor!==uid||String(c)!==P.code)return false;var m=load();m.users[uid].ver=true;save();P.code=null;return true},
  setPassword:function(uid,p){load().users[uid].pw=hash(p);save()},disable:function(uid,v){load().users[uid].off=!!v;save()},drop:function(uid){delete load().users[uid];save()},byMail:byMail,reset:function(){mem=null;localStorage.removeItem(KEY)}};
P.sdk={real:false,initializeApp:function(c,n){return {name:n||"main"}},deleteApp:function(){return Promise.resolve()},auth:function(app,memory){return app._a||(app._a=new Auth(memory))},db:function(app){return {app:app}},
  onAuthStateChanged:function(a,f){auths.push({a:a,f:f});if(!a.memory){a.cur=load().cur;a.currentUser=userObj(a.cur)}setTimeout(function(){f(a.currentUser)},20);return function(){auths=auths.filter(function(x){return x.f!==f})}},
  createUserWithEmailAndPassword:function(a,e,p){return wait().then(function(){if(!/^\S+@\S+\.\S+$/.test(e))throw err("auth/invalid-email");if(String(p).length<6)throw err("auth/weak-password");if(byMail(e)||String(e).toLowerCase()===BOSS)throw err("auth/email-already-in-use");var m=load(),u=id();m.users[u]={email:e.toLowerCase(),pw:hash(p),ver:false};save();setCur(a,u);return {user:a.currentUser}})},
  signInWithEmailAndPassword:function(a,e,p){return wait().then(function(){boss(e,p);var u=byMail(e),x=u&&load().users[u];if(!x||x.pw!==hash(p))throw err("auth/invalid-credential");if(x.off)throw err("auth/user-disabled");setCur(a,u);return {user:a.currentUser}})},
  GoogleAuthProvider:function(){this.setCustomParameters=function(){}},signInWithPopup:function(a){return wait().then(function(){var e=P.google||prompt("Test mode: which Google e-mail should sign in?","student@gmail.com");if(!e)throw err("auth/popup-closed-by-user");var u=byMail(e),m=load();if(u&&m.users[u].off)throw err("auth/user-disabled");if(!u){u=id();m.users[u]={email:e.toLowerCase(),name:e.split("@")[0].replace(/[._]/g," "),prov:"google.com"}}m.users[u].ver=true;save();setCur(a,u);return {user:a.currentUser}})},
  signInWithRedirect:function(a){return P.sdk.signInWithPopup(a)},getRedirectResult:function(){return Promise.resolve(null)},signOut:function(a){return wait().then(function(){setCur(a,null)})},updateProfile:function(u,v){var x=load().users[u.uid];if(v.displayName)x.name=u.displayName=v.displayName;save();return Promise.resolve()},
  sendEmailVerification:function(){return Promise.resolve()},sendPasswordResetEmail:function(){return Promise.resolve()},reload:function(u){var n=userObj(u.uid);if(n)Object.assign(u,n);return Promise.resolve()},getIdToken:function(u){return Promise.resolve("test."+u.uid)},RecaptchaVerifier:function(){this.clear=function(){}},
  EmailAuthProvider:{credential:function(e,p){return {e:e,p:p}}},reauthenticateWithCredential:function(u,c){return wait().then(function(){if(load().users[u.uid].pw!==hash(c.p))throw err("auth/invalid-credential")})},updatePassword:function(u,p){return wait().then(function(){if(String(p).length<6)throw err("auth/weak-password");load().users[u.uid].pw=hash(p);save()})},
  signInWithPhoneNumber:function(a,n){P.code=String(100000+Math.floor(Math.random()*900000));return wait().then(function(){return {confirm:function(c){return wait().then(function(){if(String(c)!==P.code)throw err("auth/invalid-verification-code");var m=load(),u=null;for(var k in m.users)if(m.users[k].phone===n)u=k;if(!u){u=id();m.users[u]={phone:n,ver:true,prov:"phone"}}save();setCur(a,u);return {user:a.currentUser}})}}})},
  doc:doc,collection:collection,getDoc:getDoc,getDocs:getDocs,setDoc:function(r,v,o){return wait().then(function(){commit([{k:"set",r:r,v:v,m:o&&o.merge}])})},updateDoc:function(r,v){return wait().then(function(){commit([{k:"upd",r:r,v:v}])})},deleteDoc:function(r){return wait().then(function(){commit([{k:"del",r:r}])})},onSnapshot:onSnapshot,
  query:function(c){var q=new Col(c.path);q.cons=(c.cons||[]).concat([].slice.call(arguments,1));return q},where:function(f,o,v){return {t:"where",f:f,o:o,v:v}},orderBy:function(f,d){return {t:"order",f:f,d:d||"asc"}},limit:function(n){return {t:"limit",n:n}},documentId:function(){return DOCID},
  writeBatch:function(){var L=[],b={set:function(r,v,o){L.push({k:"set",r:r,v:v,m:o&&o.merge});return b},update:function(r,v){L.push({k:"upd",r:r,v:v});return b},delete:function(r){L.push({k:"del",r:r});return b},commit:function(){return wait().then(function(){commit(L)})}};return b},
  runTransaction:function(db,f){var L=[],t={get:getDoc,set:function(r,v,o){L.push({k:"set",r:r,v:v,m:o&&o.merge});return t},update:function(r,v){L.push({k:"upd",r:r,v:v});return t},delete:function(r){L.push({k:"del",r:r});return t}};return Promise.resolve(f(t)).then(function(x){commit(L);return x})},
  serverTimestamp:function(){return new Op("time")},Timestamp:Timestamp,increment:function(n){return new Op("inc",n)},arrayUnion:function(){return new Op("union",[].slice.call(arguments))},deleteField:function(){return new Op("del")},Bytes:Bytes};
var DOCID="__name__";
P.raw=load;P.dec=dec;
})();
