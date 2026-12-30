/* AXIOM — the small server next to Firebase (a Vercel function).
   The app works without it. With it you also get:
     · 6-digit codes by e-mail for new accounts and forgotten passwords
     · blocking, deleting and new passwords on the account itself
     · a note to you when a receipt arrives, and to the student when you decide
   Vercel → Settings → Environment Variables:
     FIREBASE_SERVICE_ACCOUNT   the whole JSON key file (Firebase → Project settings →
                                Service accounts → Generate new private key)
     SMTP_USER, SMTP_PASS       the mailbox that sends codes: a Gmail address and its
                                16-letter App password
     SMTP_HOST, SMTP_PORT       only for another mail service (default: Gmail)
     TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID   optional: receipt notes in Telegram
   Nothing here trusts the browser: every action checks the caller's Firebase
   sign-in, and administrator actions check the "admins" list. */
const crypto = require("crypto");

const CODE_MIN = 10, WAIT_S = 55, PER_HOUR = 6, TRIES = 5;
const E = (status, error) => Object.assign(new Error(error), { status, error });

/* ---------- connections, opened once per server instance ---------- */
let ctx = null;
function account() {
  const raw = String(process.env.FIREBASE_SERVICE_ACCOUNT || "").trim();
  if (!raw) return null;
  try {
    const j = JSON.parse(raw.charAt(0) === "{" ? raw : Buffer.from(raw, "base64").toString("utf8"));
    if (!j.project_id || !j.private_key || !j.client_email) return null;
    j.private_key = j.private_key.replace(/\\n/g, "\n");
    return j;
  } catch (_) { return null; }
}
function mailReady() { return !!(process.env.SMTP_USER && process.env.SMTP_PASS); }
function open() {
  if (ctx) return ctx;
  const key = account();
  if (!key) return null;
  const { initializeApp, cert, getApps } = require("firebase-admin/app");
  const { getAuth } = require("firebase-admin/auth");
  const { getFirestore, FieldValue } = require("firebase-admin/firestore");
  const app = getApps()[0] || initializeApp({ credential: cert(key) });
  let mailer = null;
  if (mailReady()) mailer = require("nodemailer").createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com", port: +(process.env.SMTP_PORT || 465), secure: +(process.env.SMTP_PORT || 465) === 465,
    auth: { user: process.env.SMTP_USER, pass: String(process.env.SMTP_PASS).replace(/\s+/g, "") }
  });
  return ctx = { auth: getAuth(app), db: getFirestore(app), stamp: () => FieldValue.serverTimestamp(), mail: mailer ? m => mailer.sendMail(m) : null, pepper: crypto.createHash("sha256").update(key.private_key).digest("hex"), now: () => Date.now(), post: (u, o) => fetch(u, o) };
}

/* ---------- letters ---------- */
const TX = {
  verify: { en: ["Your AXIOM code", "Enter this code to confirm your e-mail:"], ru: ["Твой код AXIOM", "Введи этот код, чтобы подтвердить почту:"], uz: ["AXIOM kodi", "Pochtangni tasdiqlash uchun shu kodni kirit:"] },
  reset: { en: ["AXIOM: new password", "Enter this code to set a new password:"], ru: ["AXIOM: новый пароль", "Введи этот код, чтобы задать новый пароль:"], uz: ["AXIOM: yangi parol", "Yangi parol qoʻyish uchun shu kodni kirit:"] },
  tail: { en: "The code works for 10 minutes. If you did not ask for it, ignore this letter.", ru: "Код действует 10 минут. Если ты его не запрашивал, просто не обращай внимания.", uz: "Kod 10 daqiqa amal qiladi. Uni soʻramagan boʻlsang, bu xatga eʼtibor berma." },
  ok: { en: ["AXIOM is open for you", "Your payment is confirmed. Access is open until "], ru: ["AXIOM открыт для тебя", "Оплата подтверждена. Доступ открыт до "], uz: ["AXIOM sen uchun ochildi", "Toʻloving tasdiqlandi. Kirish ochiq: "] },
  no: { en: ["AXIOM: about your payment", "Your payment was not confirmed. "], ru: ["AXIOM: о твоём платеже", "Платёж не подтверждён. "], uz: ["AXIOM: toʻloving haqida", "Toʻloving tasdiqlanmadi. "] }
};
const lang = l => (l === "ru" || l === "uz" ? l : "en");
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function letter(title, text, big, tail) {
  return '<div style="background:#0b0a26;padding:34px 16px;font-family:Arial,sans-serif"><div style="max-width:440px;margin:auto;background:#1b1850;border-radius:22px;padding:32px 28px;color:#f3f0ff;text-align:center"><div style="font-size:21px;font-weight:bold;letter-spacing:3px;color:#cdbdff">AXIOM</div><h1 style="font-size:21px;margin:20px 0 10px">' + esc(title) + '</h1><p style="font-size:15px;line-height:1.5;color:#d5ccf8;margin:0">' + esc(text) + "</p>" + (big ? '<div style="font-size:34px;font-weight:bold;letter-spacing:9px;margin:24px 0;padding:16px 0 16px 9px;border-radius:14px;background:#ffc27a;color:#2b1330">' + esc(big) + "</div>" : "") + (tail ? '<p style="font-size:13px;line-height:1.5;color:#a99fdd;margin:16px 0 0">' + esc(tail) + "</p>" : "") + "</div></div>";
}
async function send(c, to, subject, text, big, tail) {
  if (!c.mail) throw E(503, "mail_off");
  await c.mail({ from: '"AXIOM" <' + (process.env.MAIL_FROM || process.env.SMTP_USER) + ">", to, subject: big ? big + " — " + subject : subject, text: text + (big ? "\n\n" + big : "") + (tail ? "\n\n" + tail : ""), html: letter(subject, text, big, tail) });
}

/* ---------- codes ---------- */
const mac = (c, id, code) => crypto.createHmac("sha256", c.pepper).update(id + ":" + code).digest("hex");
const mailKey = m => "r_" + crypto.createHash("sha256").update(m).digest("hex").slice(0, 40);
async function makeCode(c, id) {
  const ref = c.db.collection("codes").doc(id), now = c.now();
  const code = String(crypto.randomInt(100000, 1000000));
  await c.db.runTransaction(async t => {
    const s = await t.get(ref), d = s.exists ? s.data() : {};
    const sent = (d.sent || []).filter(x => now - x < 36e5);
    if (sent.length && now - sent[sent.length - 1] < WAIT_S * 1000) throw E(429, "wait");
    if (sent.length >= PER_HOUR) throw E(429, "too_many");
    t.set(ref, { h: mac(c, id, code), exp: now + CODE_MIN * 60e3, tries: 0, sent: sent.concat(now) });
  });
  return code;
}
async function useCode(c, id, code) {
  const ref = c.db.collection("codes").doc(id), now = c.now();
  const res = await c.db.runTransaction(async t => {
    const s = await t.get(ref), d = s.exists ? s.data() : null;
    if (!d || !d.h || d.exp < now) return "expired";
    if (d.tries >= TRIES) return "too_many";
    const a = Buffer.from(d.h, "hex"), b = Buffer.from(mac(c, id, String(code || "")), "hex");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) { t.update(ref, { tries: d.tries + 1 }); return "bad_code"; }
    t.update(ref, { h: "", exp: 0 }); /* the times of sending stay, so the hourly limit holds */
    return "ok";
  });
  if (res !== "ok") throw E(res === "too_many" ? 429 : 400, res);
}

/* ---------- who is calling ---------- */
async function caller(c, req, fresh) {
  const m = /^Bearer (.+)$/.exec(req.headers.authorization || "");
  if (!m) throw E(401, "signed-out");
  try { return await c.auth.verifyIdToken(m[1], !!fresh); } catch (_) { throw E(401, "signed-out"); }
}
async function mustBeAdmin(c, req) {
  const u = await caller(c, req, true);
  const s = await c.db.collection("admins").doc(u.uid).get();
  if (!s.exists) throw E(403, "permission-denied");
  return u;
}
const hits = new Map();
function slow(key, max) { const now = Date.now(), L = (hits.get(key) || []).filter(t => now - t < 9e5); L.push(now); hits.set(key, L); if (hits.size > 4000) hits.clear(); if (L.length > max) throw E(429, "too_many"); }

/* ---------- actions ---------- */
const DO = {
  async code_send(c, req, b) {
    const u = await caller(c, req);
    if (!u.email) throw E(400, "invalid-email");
    if (u.email_verified) return { ok: true, done: true };
    const code = await makeCode(c, u.uid), l = lang(b.lang);
    await send(c, u.email, TX.verify[l][0], TX.verify[l][1], code, TX.tail[l]);
    return { ok: true };
  },
  async code_check(c, req, b) {
    const u = await caller(c, req);
    if (!u.email_verified) { await useCode(c, u.uid, b.code); await c.auth.updateUser(u.uid, { emailVerified: true }); }
    return { ok: true };
  },
  /* the answer is the same whether or not the address has an account */
  async reset_send(c, req, b, ip) {
    slow("rs:" + ip, 12);
    const m = String(b.email || "").trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(m) || m.length > 200) throw E(400, "invalid-email");
    const code = await makeCode(c, mailKey(m)), l = lang(b.lang);
    let u = null;
    try { u = await c.auth.getUserByEmail(m); } catch (_) {}
    if (u && !u.disabled) await send(c, m, TX.reset[l][0], TX.reset[l][1], code, TX.tail[l]);
    return { ok: true };
  },
  async reset_check(c, req, b, ip) {
    slow("rc:" + ip, 30);
    const m = String(b.email || "").trim().toLowerCase();
    if (typeof b.password !== "string" || b.password.length < 8 || b.password.length > 200) throw E(400, "weak-password");
    await useCode(c, mailKey(m), b.code);
    let u;
    try { u = await c.auth.getUserByEmail(m); } catch (_) { throw E(400, "bad_code"); }
    await c.auth.updateUser(u.uid, { password: b.password, emailVerified: true });
    await c.auth.revokeRefreshTokens(u.uid);
    return { ok: true };
  },
  async admin(c, req, b) {
    const a = await mustBeAdmin(c, req), uid = String(b.uid || "");
    if (!uid || uid === a.uid) throw E(400, "bad-target");
    /* one administrator can never lock out, delete or take over another */
    if ((await c.db.collection("admins").doc(uid).get()).exists) throw E(403, "is-admin");
    if (b.op === "disable" || b.op === "enable") { await c.auth.updateUser(uid, { disabled: b.op === "disable" }); if (b.op === "disable") await c.auth.revokeRefreshTokens(uid); }
    else if (b.op === "delete") await c.auth.deleteUser(uid).catch(e => { if (e.code !== "auth/user-not-found") throw e; });
    else if (b.op === "password") { if (typeof b.password !== "string" || b.password.length < 8) throw E(400, "weak-password"); await c.auth.updateUser(uid, { password: b.password }); await c.auth.revokeRefreshTokens(uid); }
    else if (b.op === "signout") await c.auth.revokeRefreshTokens(uid);
    else throw E(400, "bad-action");
    return { ok: true };
  },
  async notify(c, req, b) {
    const u = await caller(c, req), ref = c.db.collection("payments").doc(String(b.id || "-")), s = await ref.get();
    if (!s.exists) throw E(404, "not-found");
    const p = s.data();
    if (b.kind === "receipt") {
      if (p.uid !== u.uid || p.told) return { ok: true };
      await ref.update({ told: true });
      const text = p.name + " · " + p.email + " · " + String(p.amount).replace(/\B(?=(\d{3})+$)/g, " ") + " so'm · " + p.code;
      const site = "https://" + req.headers.host + "/#/admin/payments", jobs = [];
      if (c.mail) { const L = await c.db.collection("admins").get(); L.docs.forEach(d => { const m = d.data().email; if (m && !/\.(local|axiom)$/.test(m)) jobs.push(send(c, m, "New receipt: " + p.name, text, null, site)); }); }
      const T = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
      if (T && chat) jobs.push(c.post("https://api.telegram.org/bot" + T + "/sendMessage", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: chat, text: "AXIOM — new receipt\n" + text + "\n" + site }) }));
      await Promise.allSettled(jobs);
      return { ok: true };
    }
    if (b.kind === "decision") {
      await mustBeAdmin(c, req);
      const who = await c.db.collection("users").doc(p.uid).get(), d = who.exists ? who.data() : {}, l = lang(d.lang);
      if (!d.email || /\.local$/.test(d.email) || p.kind === "donate") return { ok: true };
      if (p.status === "approved") { const t = p.till && p.till.toDate ? p.till.toDate() : null; await send(c, d.email, TX.ok[l][0], TX.ok[l][1] + (t ? t.toLocaleDateString(l === "en" ? "en-GB" : l === "ru" ? "ru-RU" : "uz-UZ", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Samarkand" }) : "") + ".", null, "https://" + req.headers.host); }
      else if (p.status === "rejected") await send(c, d.email, TX.no[l][0], TX.no[l][1] + (p.rNote || ""), null, "https://" + req.headers.host + "/#/payments");
      return { ok: true };
    }
    throw E(400, "bad-action");
  }
};

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  const c = open();
  if (req.method === "GET") return res.status(200).json({ codes: !!(c && c.mail), admin: !!c, mail: !!(c && c.mail) });
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!c) return res.status(503).json({ error: "needs-server" });
  /* only pages of this same site may call */
  try { if (new URL(req.headers.origin || "x:").host !== String(req.headers["x-forwarded-host"] || req.headers.host)) throw 0; } catch (_) { return res.status(403).json({ error: "origin" }); }
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b || "{}"); } catch (_) { b = {}; } }
  const f = DO[String((req.query && req.query.do) || "")];
  if (!f || !Object.prototype.hasOwnProperty.call(DO, req.query.do)) return res.status(404).json({ error: "bad-action" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "?";
  try { return res.status(200).json(await f(c, req, b || {}, ip)); }
  catch (e) { if (!e.status) console.error("account", req.query.do, e.code || e.message); return res.status(e.status || 500).json({ error: e.error || "server" }); }
};
module.exports.test = x => { ctx = x; };
/* api/ask.js uses this: is this visitor a student with open access (or an administrator)? */
module.exports.mayUse = async req => {
  const c = open();
  if (!c) return true; /* no database connected on the server: as before */
  const u = await caller(c, req).catch(() => null);
  if (!u) return false;
  const [card, adm, set] = await Promise.all([c.db.collection("users").doc(u.uid).get(), c.db.collection("admins").doc(u.uid).get(), c.db.collection("settings").doc("public").get()]);
  if (adm.exists) return true;
  const d = card.exists ? card.data() : null, free = set.exists && set.data().access === "free";
  return !!(d && !d.blocked && (free || (d.until && d.until.toMillis() > c.now())));
};
