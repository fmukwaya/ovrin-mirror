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
/* Install step (the owner 1 Dec 2026, "Install step now", then "Approve, then build"; text: docs/design/landing-and-onboarding-outline.md
   section C). Steps from Apple's iPhone User Guide (iOS 27, "Bookmark favorite webpages") and Google Chrome Help ("Use web apps"),
   both fetched 1 Dec 2026. Shown on Today once the three questions are answered, only in a browser: never inside the installed
   app or inside claude.ai, and gone for good after Install or Not now (S.instSeen, this device only). "Works offline" is not
   claimed until it is tested in airplane mode on a real phone. English until the owner approves the design (NL/FR slots hold EN). */
const INST_T={
 instT:['Put Ovrin Sentinel on your home screen','Zet Ovrin Sentinel op je beginscherm','Mettez Ovrin Sentinel sur votre écran d’accueil'],
 instH:['Put it on your phone','Zet het op je telefoon','Mettez-le sur votre téléphone'],
 instWhy:['It works like an app: an icon on your home screen that opens full screen. No app store and no account.',
  'Het werkt als een app: een pictogram op je beginscherm dat schermvullend opent. Geen app store en geen account.',
  'Il fonctionne comme une app : une icône sur votre écran d’accueil qui s’ouvre en plein écran. Ni app store ni compte.'],
 instIos:['<strong>iPhone:</strong> in Safari, tap the button with three dots (⋯) on the bar that shows the web address; that bar is at the bottom of the screen, or at the top on some phones. Tap Share, then Add to Home Screen. Turn on Open as Web App and tap Add.',
  '<strong>iPhone:</strong> tik in Safari op de knop met drie puntjes (⋯) op de balk met het webadres; die balk staat onderaan, of bovenaan op sommige toestellen. Tik op Delen en dan op Zet op beginscherm. Zet Openen als webapp aan en tik op Voeg toe.',
  '<strong>iPhone :</strong> dans Safari, touchez le bouton à trois points (⋯) sur la barre qui affiche l’adresse web ; cette barre est en bas, ou en haut sur certains téléphones. Touchez Partager, puis Sur l’écran d’accueil. Activez Ouvrir comme app web et touchez Ajouter.'],
 instAnd:['<strong>Android:</strong> in Chrome, tap the three dots (⋮) at the top right, next to the web address, then Install.',
  '<strong>Android:</strong> tik in Chrome op de drie puntjes (⋮) rechtsboven, naast het webadres, en dan op Installeren.',
  '<strong>Android :</strong> dans Chrome, touchez les trois points (⋮) en haut à droite, à côté de l’adresse web, puis Installer.'],
 instGo:['Install','Installeren','Installer'], instNo:['Not now','Niet nu','Plus tard']
};
function pwaText(){Object.assign(T,PWA_T,INST_T)}
/* Which phone: iPhone/iPad (iPadOS reports a Mac with touch), Android, or unknown (then both lines). */
function instOS(){const n=typeof navigator!=='undefined'?navigator:{},u=n.userAgent||'';
 if(/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&n.maxTouchPoints>1))return 'ios';if(/Android/.test(u))return 'and';return ''}
function instAlready(){try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}}
let INST_EVT=null;  // Chrome's install offer, kept so the Install button can open it with one tap
if(typeof window!=='undefined'&&window.addEventListener){
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();INST_EVT=e;try{if(S.page==='ovrin')render(true)}catch(x){}});
 window.addEventListener('appinstalled',()=>{INST_EVT=null;try{S.instSeen=1;save()}catch(x){}})}
const instLang=()=>typeof ONB_DONE!=='undefined'&&ONB_DONE[S.lang]?'':' lang="en"';
function instLines(os,btn){const l=[];if(os!=='and')l.push(t('instIos'));if(os!=='ios'&&!btn)l.push(t('instAnd'));return l.map(x=>`<p>${x}</p>`).join('')}
/* Its own claude.ai test: app.js declares IN_CLAUDE only after the first render, so reading it here would stop the page. */
const instInClaude=()=>{try{return !!(window.claude&&window.claude.use)}catch(e){return false}};
function installCard(){if(instInClaude()||S.instSeen||!S.q3||instAlready())return '';const os=instOS(),btn=!!INST_EVT&&os!=='ios';
 return `<section class="card onb" id="inst" aria-labelledby="inst-h"${instLang()}><h2 id="inst-h">${t('instT')}</h2>${instLines(os,btn)}
  <div class="row onbrow">${btn?`<button class="btn primary" id="instGo">${t('instGo')}</button>`:''}<button class="linkbtn" id="instNo">${t('instNo')}</button></div></section>`}
/* For About this app: the same steps, both phones, no buttons. */
function installAbout(){return `<section class="card onb"${instLang()}><h2>${t('instH')}</h2><p>${t('instWhy')}</p><p>${t('instIos')}</p><p>${t('instAnd')}</p></section>`}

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
function pwaClick(b){if(b.id==='lvchg-seen'||b.id==='lvchg-go'){LVCHG=null;if(b.id==='lvchg-seen'){render();return true}}
 if(b.id==='instGo'&&INST_EVT){const e=INST_EVT;INST_EVT=null;e.prompt();Promise.resolve(e.userChoice).then(c=>{if(c&&c.outcome==='accepted'){S.instSeen=1;save()}render(true)}).catch(()=>render(true));return true}
 if(b.id==='instNo'){S.instSeen=1;save();render();const f=document.querySelector('h1');if(f){f.tabIndex=-1;f.focus()}return true}
 return false}

const LIVE_EVERY_MS=5*60*1000;
function pwaStart(inClaude){
 if(inClaude)return {sw:false,refresh:false};
 const refresh=setInterval(()=>{if(document.visibilityState==='visible')loadLive()},LIVE_EVERY_MS);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')loadLive()});
 let sw=false;
 if('serviceWorker' in navigator&&window.isSecureContext&&/^https?:$/.test(location.protocol)){
  sw=true;navigator.serviceWorker.register('sw.js').catch(()=>{})}
 return {sw,refresh:!!refresh}}
