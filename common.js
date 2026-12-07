import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getDatabase,ref,get,set,update,onValue,runTransaction,push,query,orderByChild,equalTo} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js';
import {getAuth,signInWithEmailAndPassword,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {firebaseConfig} from './firebase-config.js';
if(firebaseConfig.apiKey.startsWith('GANTI')) console.warn('Firebase config belum diisi.');
const app=initializeApp(firebaseConfig);const db=getDatabase(app),auth=getAuth(app);
export {db,auth,ref,get,set,update,onValue,runTransaction,push,query,orderByChild,equalTo,signInWithEmailAndPassword,signOut,onAuthStateChanged};
export const $=id=>document.getElementById(id);
export function msg(text,bad=false,id='message'){const e=$(id);if(e){e.textContent=text;e.className='notice '+(bad?'error':'ok');}}
export function safeError(e){console.error(e);return e?.code==='PERMISSION_DENIED'||e?.code==='permission-denied'?'Akses ditolak. Periksa login admin dan Database Rules.':(e?.message||'Terjadi kesalahan.');}
export function randomToken(){return crypto.randomUUID()+'-'+crypto.randomUUID();}
export function validPhone(s){return /^08\d{8,11}$/.test(s);}
export function fmtTime(ms){return ms?new Date(ms).toLocaleString('id-ID'):'-';}
export function escapeHTML(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
