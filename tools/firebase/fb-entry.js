/* The part of the Firebase SDK that AXIOM uses, packed into js/fb.js.
   Rebuild after changing versions:
     npm i firebase fflate esbuild
     npx esbuild tools/firebase/fb-entry.js --bundle --minify --format=iife --target=es2020 --outfile=js/fb.js */
import { initializeApp, deleteApp } from 'firebase/app';
import { initializeAuth, getAuth, browserLocalPersistence, indexedDBLocalPersistence, inMemoryPersistence, browserPopupRedirectResolver, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, signOut, updateProfile, sendEmailVerification, sendPasswordResetEmail, reload, getIdToken, RecaptchaVerifier, signInWithPhoneNumber, EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, memoryLocalCache, doc, collection, getDoc, getDocs, setDoc, updateDoc, deleteDoc, onSnapshot, query, where, orderBy, limit, writeBatch, runTransaction, serverTimestamp, Timestamp, increment, arrayUnion, deleteField, Bytes, documentId } from 'firebase/firestore';
import { gzipSync, gunzipSync } from 'fflate';
window.FBSDK = {
  real: true, initializeApp, deleteApp,
  auth(app, memory) { return memory ? initializeAuth(app, { persistence: inMemoryPersistence }) : initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence], popupRedirectResolver: browserPopupRedirectResolver }) },
  db(app, memory) { let cache; try { cache = memory ? memoryLocalCache() : persistentLocalCache({ tabManager: persistentMultipleTabManager() }) } catch (e) { cache = memoryLocalCache() } return initializeFirestore(app, { localCache: cache, ignoreUndefinedProperties: true, experimentalAutoDetectLongPolling: true }) },
  onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, signOut, updateProfile, sendEmailVerification, sendPasswordResetEmail, reload, getIdToken, RecaptchaVerifier, signInWithPhoneNumber, EmailAuthProvider, reauthenticateWithCredential, updatePassword,
  gz: u => gzipSync(u, { level: 6 }), ungz: gunzipSync,
  doc, collection, getDoc, getDocs, setDoc, updateDoc, deleteDoc, onSnapshot, query, where, orderBy, limit, writeBatch, runTransaction, serverTimestamp, Timestamp, increment, arrayUnion, deleteField, Bytes, documentId
};
