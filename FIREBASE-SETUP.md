# AXIOM and Firebase

AXIOM is already connected to your Firebase project. This is ready:

| Part | State |
|---|---|
| Firebase project `axiom` (ID `axiom-370b9`), free Spark plan | connected in `js/axiom-config.js` |
| Database, stored in Frankfurt (`europe-west3`) | created |
| Security rules (`firebase/firestore.rules`) | published |
| Login with e-mail and password, and with Google | on |
| Panel login `admin@panel.axiom` | created, with owner rights |

Do steps 1 to 3 to open AXIOM to students. Step 4 turns on 6-digit codes by e-mail.

---

## 1. Put AXIOM online

**With GitHub** (best if you plan to change things later)

1. Make a new **private** repository and put everything from this folder into it. The easiest way is [GitHub Desktop](https://desktop.github.com): **File → Add Local Repository → Publish repository**.
2. Open [vercel.com/new](https://vercel.com/new), choose the repository, leave **Framework Preset: Other**, press **Deploy**.

**Or straight from your Mac**

1. Install Node.js 22 or newer from [nodejs.org](https://nodejs.org) if you do not have it.
2. Open Terminal in this folder, run `npx vercel --prod --project axiom-universe`, and answer every other question with Enter. To replace a site that is already online, log in to the Vercel account that owns it.

Vercel shows the address of your site at the end.

## 2. Allow the address in Firebase

1. Open [Authentication → Settings → Authorized domains](https://console.firebase.google.com/project/axiom-370b9/authentication/settings).
2. **Add domain** → your address without `https://`, for example `your-site.vercel.app` → **Add**.

Until you do this, Google login says "This site address is not allowed yet". Login with e-mail works without it.

## 3. Open the admin panel

1. Open `https://your-address/#/admin` and press **Sign in**.
2. Sign in with `admin@panel.axiom` and the password you set in Firebase.
3. If the panel says that your password is easy to guess, press **Change it now**. Whoever knows it controls all students and payments.
4. In **Settings** check the payment card, the prices and the contact.
5. In `js/axiom-config.js` fill in `owner` (your name and a contact). Students see it at the end of the Terms and the Privacy notice.

Then try the whole path once as a student, with another e-mail: register → choose a plan → upload a picture → approve it in the panel. AXIOM opens for that student at once and closes by itself on the date you set.

**The spare key.** Your own Google account (the e-mail in `ownerEmail()` in `firebase/firestore.rules`) also opens the panel: **Sign in → Continue with Google**. Use it if you ever lose the panel password.

---

## 4. Codes by e-mail, and full control over accounts

Without this step students confirm their e-mail with a **link** that Firebase sends (it sometimes lands in Spam). With it they get a **6-digit code**, and you also get: a letter when a receipt arrives, a letter to the student when you decide, setting new passwords, signing students out everywhere, and full deletion of accounts.

**a) The server key**

1. Firebase → gear icon → **Project settings → Service accounts → Generate new private key**. A `.json` file downloads.
2. Vercel → your project → **Settings → Environment Variables** → add:

| Name | Value |
|---|---|
| `FIREBASE_SERVICE_ACCOUNT` | the whole text of that `.json` file |

This file is a master key to your database. Never put it in the project folder, on GitHub or in a chat. Delete it from your computer afterwards.

**b) The mailbox that sends the codes (Gmail)**

1. Turn on 2-Step Verification in your Google account.
2. Open [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords), create a password called `AXIOM`, and copy the 16 letters.
3. In Vercel add:

| Name | Value |
|---|---|
| `SMTP_USER` | your Gmail address |
| `SMTP_PASS` | the 16 letters |

4. Vercel → **Deployments → … → Redeploy**. New variables work only after that.

A personal Gmail account has a daily sending limit. When you have hundreds of new students a day, use a mail service and add its `SMTP_HOST`, `SMTP_PORT` and `MAIL_FROM`.

**c) Receipts in Telegram (optional)**

Create a bot with **@BotFather**, write it any message, and add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in Vercel.

**Using Axi with Claude** (`ANTHROPIC_API_KEY` in Vercel)? Do step 4a too. It makes the server answer only students whose access is open.

---

## How it works every day

| What happens | Where |
|---|---|
| A student registers, chooses a plan, transfers money to your card and uploads the receipt | the site |
| You compare the receipt with your bank app, change the number of days if you want, and press **Approve** or **Reject** | Admin → Payments |
| AXIOM opens for that student at once and locks itself when the time ends | by itself |
| Add, block, unblock, delete, message a student, give or end access with an exact date and time | Admin → Students |
| Who is online, which lesson is open, answers right and wrong, minutes, weak topics | Admin → Live, and each student's page |
| Prices, plans, promo codes, payment card, announcement, ways to sign in | Admin → Settings |
| What each administrator did, and when | Admin → Log |

## If something does not work

| You see | Do this |
|---|---|
| "This site address is not allowed yet" | Step 2 |
| "This way of signing in is switched off" | Firebase → Authentication → Sign-in method: enable it |
| "The database refused this" | Firebase → Firestore → Rules: paste the whole file `firebase/firestore.rules` and press Publish |
| "This account is not an administrator" | Firestore → Data → `admins`: the document ID must be the User UID of `admin@panel.axiom` (Authentication → Users), with the field `owner` = `true` (boolean) |
| The panel password is lost | Sign in with your Google account (the spare key). To make a new password: Authentication → Users → delete `admin@panel.axiom` → **Add user** again, then give the new User UID a document in `admins` as in the line above |
| "Test mode" is still shown | The six values are not saved in `js/axiom-config.js`, or the new version is not published yet |
| Codes do not arrive | Look in Spam, check `SMTP_USER` and `SMTP_PASS`, then Redeploy |
| Google does not open inside Telegram or Instagram | Google blocks those built-in browsers. Open the site in Chrome or Safari, or use e-mail |

## Free limits

The free Spark plan gives 50,000 reads and 20,000 writes a day and 1 GiB of storage. AXIOM saves a student's activity about every 45 seconds while they are learning, so this is enough for roughly 100 to 150 active students a day. Check **Firestore → Usage** now and then. When you get close, switch to the Blaze plan, where you pay only for what goes over the free amount.

## Your students' personal data

Firebase keeps data on Google's servers outside Uzbekistan. Since 27 March 2026 the Law "On Personal Data" (Article 27-1, changed by Law ZRU-1125) allows this for ordinary data such as names, e-mails and results, if one of three conditions is met: the country is on the official list of countries with adequate protection, or you use standard contract terms that the regulator accepts, or you follow international standards from the regulator's list. For a country that is not on the list, the person's consent to the transfer is also needed.

AXIOM already asks for this consent at registration, asks students under 18 to involve a parent, and has a Terms page and a Privacy notice in three languages. Before you open AXIOM to many students, ask a local lawyer to look at those pages and at the country where the database is (Germany). This is information, not legal advice.

## Another Firebase project

Only needed if you ever start with a new project.

1. [console.firebase.google.com](https://console.firebase.google.com) → **Create a project** → add a **Web** app `</>` → copy the six values into `js/axiom-config.js`.
2. **Firestore → Create database** → Standard → a location near your students (it cannot be changed later) → **Production mode**.
3. **Firestore → Rules**: paste the whole file `firebase/firestore.rules`, with your own Google e-mail in `ownerEmail()`, and press **Publish**. Do not skip this: the rules stop students from opening access for themselves.
4. **Authentication → Sign-in method**: enable **Email/Password** and **Google**.
5. **Authentication → Users → Add user**: `admin@panel.axiom` and a strong password. Copy its **User UID**.
6. **Firestore → Data → Start collection** `admins` → document ID = that User UID → field `owner`, type `boolean`, value `true`.

With empty values in `js/axiom-config.js` AXIOM runs in **test mode**: everything works, but only in your own browser. Sign in with `admin@panel.axiom` and any password to see the panel.

Login by SMS is ready in the code but switched off, because Firebase sends SMS only on the paid Blaze plan and charges for each one. To use it: upgrade the project, enable **Phone** in Sign-in method, then tick "Phone with an SMS code" in the admin panel → Settings.

## Changing files later

After you change any file in `js` or `css`, run `node tools/version.mjs` before publishing. It raises the version number, so every visitor gets the new files at once. (`js/axiom-config.js` and `js/axiom-plans.js` do not need it.)

## One thing to know about protection

Accounts, payments, access dates, progress and activity are protected by rules on Google's side. The lesson texts themselves are ordinary files of the site. AXIOM hides them until access is open, but a person with technical skills could still find those files. If that becomes a problem, the next step is to move the lessons into the database.
