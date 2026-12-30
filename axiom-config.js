/* =====================================================================
   AXIOM — owner settings.
   Everything in this file is visible to visitors, so never put a password
   or a secret key here. (Secret keys go in Vercel → Settings →
   Environment Variables — see FIREBASE-SETUP.md, step 4.)
   ===================================================================== */
window.AXIOM_CONFIG = {

  /* 1. YOUR DATABASE. These six values connect AXIOM to your Firebase project
        "axiom". They come from the Firebase console: Project settings →
        General → Your apps → Config.
        These values are not secret: Google shows them to every visitor, and
        firebase/firestore.rules decides who may read or change what.
        Leave them empty and AXIOM runs in test mode: everything works, but
        the data stays in your own browser. */
  firebase: {
    apiKey: "AIzaSyA6V1pRsPhAm0MUVbz_7qvo_L7BqyC2DPw",
    authDomain: "axiom-370b9.firebaseapp.com",
    projectId: "axiom-370b9",
    storageBucket: "axiom-370b9.firebasestorage.app",
    messagingSenderId: "319879268477",
    appId: "1:319879268477:web:154fb8337651e940ae8914"
  },

  /* The address of your site. Google login then runs on this address. If you change it, add the new one in
     Firebase → Authentication → Settings → Authorized domains, and https://NEW-ADDRESS/__/auth/handler in
     Google Cloud → APIs & Services → Credentials → Web client → Authorized redirect URIs. */
  loginHost: "axiom-app-sigma-bice.vercel.app",

  /* 2. WAYS TO SIGN IN. Switch the same ones on in Firebase →
        Authentication → Sign-in method. SMS codes need the paid Blaze plan.
        Later you can change this in the admin panel → Settings. */
  login: { google: true, email: true, phone: false },

  /* 3. WHO RUNS THIS SITE. Shown at the end of the Terms and the Privacy
        notice. Fill it in before you open AXIOM to students: they need to
        know whom to write to about payments and their data. */
  owner: {
    name: "",                // your name or company
    contact: ""              // e-mail, phone or "@name in Telegram"
  },

  /* 4. WHERE STUDENTS PAY. You can also change this in the admin panel →
        Settings; what is saved there wins over this file. */
  payment: {
    cardNumber: "4413 5976 0884 9897",
    cardHolder: "",          // the name printed on the card
    bank: "Visa",            // for example "Uzcard · Kapitalbank"
    contact: "",             // where to ask about a payment, for example "@axiom_support in Telegram"
    links: []                // one-tap buttons: [{ name: "Click", url: "https://my.click.uz/…" }]; {amount} in the address becomes the sum
  }
};
