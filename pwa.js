/* Installable and offline (D3 step 2, the owner 2026-11-27: "make it happen please!!").
   - Registers sw.js when the page runs from a web server outside claude.ai (a service worker needs a secure
     context: HTTPS, or localhost while testing; MDN "Using Service Workers", fetched 2026-11-27).
   - While the app is open it re-reads live.js every 5 minutes (outside claude.ai), and when the household level
     changes it shows a notice at the top of every page until it is dismissed.
   Loaded after setup.js; uses the app's T, t(), tr(), S, LIVE, render(), loadLive() and IN_CLAUDE. */

const PWA_T={
 lvChange:['Sentinel level changed: {a} → {b}','Sentinel-niveau gewijzigd: {a} → {b}','Niveau Sentinel modifié : {a} → {b}'],
 lvSeen:['Seen','Gezien','Vu'],
 lvOpen:['What to do','Wat te doen','Que faire'],
 sndT:['Alert sound','Waarschuwingsgeluid','Son d’alerte'],
 sndL:['Sound when the level rises','Geluid als het niveau stijgt','Son quand le niveau monte'],
 sndWhy:['Three short beeps when the level rises to Warning or Critical, only while the app is open on screen (phones silence web pages in the background). Turning it on plays a short test.','Drie korte piepjes als het niveau stijgt naar Waarschuwing of Kritiek, alleen als de app open op je scherm staat (telefoons dempen webpagina’s op de achtergrond). Aanzetten speelt een korte test.','Trois bips courts quand le niveau monte à Alerte ou Critique, seulement si l’app est ouverte à l’écran (les téléphones coupent les pages web en arrière-plan). L’activer joue un court essai.']
};
function pwaText(){Object.assign(T,PWA_T)}

/* The level change, kept until the person dismisses it. Only Sentinel's own level is compared. */
let LVCHG=null;
function noteLevel(prev,next){if(typeof prev!=='number'||typeof next!=='number'||prev===next)return;LVCHG={a:prev,b:next};if(next>prev&&next>=2&&S.sound)alarm()}

/* Alert sound: three short beeps made on the phone (Web Audio), nothing downloaded. Off unless the person turns it on.
   Browsers only allow sound after a tap on the page, so the first tap of each visit wakes the audio up. */
let AC=null;
function alarm(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;AC=AC||new C();if(AC.state==='suspended')AC.resume();
 const t0=AC.currentTime+.05;[0,.35,.7].forEach(d=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=880;
  g.gain.setValueAtTime(.0001,t0+d);g.gain.exponentialRampToValueAtTime(.3,t0+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d+.25);
  o.connect(g);g.connect(AC.destination);o.start(t0+d);o.stop(t0+d+.3)});return true}catch(e){return false}}
if(typeof document!=='undefined')document.addEventListener('pointerdown',()=>{if(!S.sound)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=AC||new C();if(AC.state==='suspended')AC.resume()}catch(e){}},{capture:true});
function soundCard(){return `<div class="card"><span class="lbl">${t('sndT')}</span><p class="muted" style="font-size:14px">${t('sndWhy')}</p><div class="field"><label for="c-sound">${t('sndL')}</label><input type="checkbox" id="c-sound" ${S.sound?'checked':''}></div></div>`}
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
