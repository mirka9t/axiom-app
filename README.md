# AXIOM Universe

A 3D learning universe in English, Russian and Uzbek: five systems (S · M · A · R · T) with all subjects inside, short 3D films, quests, and Axilotti the tutor. Plain HTML, CSS and JavaScript, no build step.

## Start here

AXIOM is connected to your Firebase project `axiom`. What is left is in [FIREBASE-SETUP.md](FIREBASE-SETUP.md):

1. **Publish** it on Vercel (through GitHub, or with `npx vercel --prod`).
2. **Allow your address** in Firebase, so that Google login works.
3. **Open the panel** at `/#/admin` with `admin@panel.axiom` and your password.

To look at it on your own computer first, run `npx serve .` in this folder and open the address it prints. Opening `index.html` by double-clicking does not work, because browsers do not let a local file load 3D models.

## What to edit

| File | What it is for |
|---|---|
| `js/axiom-config.js` | database values, ways to sign in, your contact, payment card |
| `js/axiom-plans.js` | starting prices, days and promo codes (later you change them in the admin panel) |
| `firebase/firestore.rules` | who may read and change what; already published in your project. After a change publish it again |

After changing any other file run `node tools/version.mjs`, so visitors get the new version at once.

## How it is built

| Folder or file | What is inside |
|---|---|
| `index.html`, `js/files.js`, `js/x3-boot.js` | the first screen and the list of files to load |
| `js/x3.js`, `assets3d/` | the 3D engine (three.js) and the models; source in `tools/3d` |
| `js/x3-ui.js`, `x3-home.js`, `x3-pages.js`, `x3-quests.js`, `css/x3.css` | menu, universe, Learn, Me, Star Cinema, quests |
| `js/x4-learn.js`, `x4-lesson.js`, `css/x4.css` | Learn, subject and unit pages, the lesson reader |
| `js/x4-motion.js`, `js/m-1.js` … `m-3.js` | the animation player; video lessons and films |
| `js/h-1.js`, `u-c-h1.js`, `t-1.js` | lessons in plain language; Russian and Uzbek for repeated labels |
| `js/x3-db.js`, `x3-auth.js`, `x3-track.js`, `x3-pay.js` | Firebase, sign-in and access, activity, payments |
| `js/x3-admin.js`, `css/x3-admin.css` | the admin panel, loaded only for administrators |
| `js/fb.js` / `js/fb-local.js` | the Firebase SDK / its stand-in for test mode |
| `api/account.js`, `api/ask.js` | server functions on Vercel: e-mail codes and account actions; Axi's answers |
| all other `js/` files, `books/` | lessons, tests, simulations and books |
| `tests/` | `npm test` checks the database rules and the server function |

## Settings on Vercel (all optional)

`FIREBASE_SERVICE_ACCOUNT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_HOST`, `SMTP_PORT`, `MAIL_FROM`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`: see step 4 of the guide.
`ANTHROPIC_API_KEY`: Axi answers with Claude. Without it Axi answers from the lessons.

Never put any of these in the project folder or on GitHub.
# axiom-app
