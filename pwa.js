/* Installable and offline (D3 step 2, the owner 2026-11-27: "make it happen please!!").
   - Registers sw.js when the page runs from a web server outside claude.ai (a service worker needs a secure
     context: HTTPS, or localhost while testing; MDN "Using Service Workers", fetched 2026-11-27).
   - While the app is open it re-reads live.js every 5 minutes (outside claude.ai), and when the household level
     changes it shows a notice at the top of every page until it is dismissed.
   Loaded after setup.js; uses the app's T, t(), tr(), S, LIVE, render(), loadLive() and IN_CLAUDE. */

const PWA_T={
 lvChange:['Sentinel level changed: {a} → {b}','Sentinel-niveau gewijzigd: {a} → {b}','Niveau Sentinel modifié : {a} → {b}'],
 lvSeen:['Seen','Gezien','Vu'],
 lvOpen:['What to do','Wat te doen','Que faire']
};
function pwaText(){Object.assign(T,PWA_T)}

/* The level change, kept until the person dismisses it. Only Sentinel's own level is compared. */
let LVCHG=null;
function noteLevel(prev,next){if(typeof prev!=='number'||typeof next!=='number'||prev===next)return;LVCHG={a:prev,b:next}}
function levelNotice(){if(!LVCHG)return '';const L=tr(T.lvl);
 return `<div class="card" id="lvchg" role="alert" style="border-color:${SEVC[LVCHG.b]}"><b>${t('lvChange',{a:L[LVCHG.a],b:L[LVCHG.b]})}</b>
  <div class="row"><button class="btn" data-go="sentinel" id="lvchg-go">${t('lvOpen')}</button><button class="btn" id="lvchg-seen">${t('lvSeen')}</button></div></div>`}
function pwaClick(b){if(b.id==='lvchg-seen'||b.id==='lvchg-go'){LVCHG=null;if(b.id==='lvchg-seen'){render();return true}}return false}

const LIVE_EVERY_MS=5*60*1000;
function pwaStart(inClaude){
 if(inClaude)return {sw:false,refresh:false};
 const refresh=setInterval(()=>{if(document.visibilityState==='visible')loadLive()},LIVE_EVERY_MS);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')loadLive()});
 let sw=false;
 if('serviceWorker' in navigator&&window.isSecureContext&&/^https?:$/.test(location.protocol)){
  sw=true;navigator.serviceWorker.register('sw.js').catch(()=>{})}
 return {sw,refresh:!!refresh}}
