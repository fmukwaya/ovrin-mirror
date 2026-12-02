/* Four tabs (Today, Ready, Check, Map) with Settings behind a header button; the country setting; the three
   first-open questions; German names for shopping items; the Check tab with "Ask Ovrin" and reading aloud.
   Outline: docs/audit/2026-11-27-user-review.md, section 7. Built on word of 2026-11-30:
   "continue till full successful and tested completion" (four tabs, Blackout/2027 switch removed, country, voice,
   freezing-cut line), "make sure that german language for shopping articles is enabled and active" and
   "solve the weakspot immediately and I agree to keep the questions to a bare minimum as proposed".
   Voice runs on the phone: reading aloud uses the browser's own voices (speechSynthesis); speaking a question is
   optional and uses the browser's speech recognition, which on most phones passes through Apple or Google, so
   typing always works too (no-vendor rule). Answers come from ovrin-talk.js in the app's language: fixed rules on Sentinel's data, no model.
   Loaded after guide.js and before app.js; uses the app's T, t(), tr(), esc(), S, save(), render(), $() and LIVE. */

const FOUR_T={
 tabToday:['Today','Vandaag','Aujourd’hui'], tabReady:['Ready','Klaar','Prêt'], tabCheck:['Check','Check','Vérifier'],
 settings:['Settings','Instellingen','Réglages'],
 toToday:['Back to Today','Terug naar Vandaag','Retour à Aujourd’hui'],
 country:['Country','Land','Pays'],
 cBE:['Belgium','België','Belgique'], cNL:['the Netherlands','Nederland','Pays-Bas'], cLU:['Luxembourg','Luxemburg','Luxembourg'], cFR:['France','Frankrijk','France'], cDE:['Germany','Duitsland','Allemagne'],
 q3T:['Three quick questions','Drie snelle vragen','Trois questions rapides'],
 q3Intro:['That is all the app needs to size your kit. Everything else is optional, in Settings.','Meer heeft de app niet nodig om je pakket te berekenen. De rest is optioneel, bij Instellingen.','C’est tout ce qu’il faut pour calculer votre kit. Le reste est facultatif, dans Réglages.'],
 q3Where:['1. Where do you live?','1. Waar woon je?','1. Où habitez-vous ?'],
 q3WhereWhy:['So the app points to your country’s official alerts.','Zo wijst de app naar de officiële alarmen van jouw land.','Pour que l’app indique les alertes officielles de votre pays.'],
 q3Who:['2. Who lives with you?','2. Wie woont er bij je?','2. Qui vit avec vous ?'],
 q3WhoWhy:['Sets how much water and food your kit needs.','Bepaalt hoeveel water en eten je pakket nodig heeft.','Fixe la quantité d’eau et de nourriture du kit.'],
 q3Pets:['3. Any animals?','3. Dieren?','3. Des animaux ?'],
 q3PetsWhy:['Adds their food, water and a place that takes them.','Voegt hun eten, water en een opvangplek toe.','Ajoute leur nourriture, leur eau et un lieu qui les accueille.'],
 q3None:['No animals.','Geen dieren.','Pas d’animaux.'],
 q3Dog:['Add a dog','Hond toevoegen','Ajouter un chien'], q3Cat:['Add a cat','Kat toevoegen','Ajouter un chat'],
 q3Done:['Done','Klaar','Terminé'],
 moreT:['More about your home (optional)','Meer over je woning (optioneel)','Plus sur votre logement (facultatif)'],
 needsT:['Care needs (optional)','Zorgnoden (optioneel)','Besoins de soins (facultatif)'],
 nameT:['Your name (optional)','Je naam (optioneel)','Votre prénom (facultatif)'],
 deT:['Shopping names','Boodschappennamen','Noms d’achats'],
 deOn:['Also show German names','Toon ook de Duitse namen','Afficher aussi les noms allemands'],
 deWhy:['The German name appears under each item, for shops in Germany and East Belgium.','De Duitse naam staat onder elk artikel, voor winkels in Duitsland en Oost-België.','Le nom allemand apparaît sous chaque article, pour les magasins en Allemagne et en Belgique de l’Est.'],
 alertIs:['Official alerts in {c}: {n}. They come first.','Officiële alarmen in {c}: {n}. Die gaan voor.','Alertes officielles en {c} : {n}. Elles passent avant tout.'],
 rlOther:['It names an official alert system. Check it on the official site before you act: {n}.','Het noemt een officieel alarmsysteem. Controleer het op de officiële site voor je handelt: {n}.','Il cite un système d’alerte officiel. Vérifiez sur le site officiel avant d’agir : {n}.'],
 chkIntro:['Check a message before you act on it, or ask Ovrin.','Controleer een bericht voor je erop reageert, of vraag het Ovrin.','Vérifiez un message avant d’agir, ou demandez à Ovrin.'],
 askT:['Ask Ovrin','Vraag het Ovrin','Demandez à Ovrin'],
 askIntro:['Ask what is happening, what changed, what to do, or check something you heard or watched. Ovrin traces each claim to the sources it rests on and says how far that trail goes: confirmed, partly confirmed, still being traced, or the sources say otherwise. Worked out on this phone.','Vraag wat er gebeurt, wat er veranderde, wat je moet doen, of controleer iets wat je hoorde of zag. Ovrin volgt elke bewering terug naar de bronnen waarop ze steunt en zegt hoe ver dat spoor gaat: bevestigd, deels bevestigd, nog in onderzoek, of de bronnen zeggen iets anders. Berekend op deze telefoon.','Demandez ce qui se passe, ce qui a changé, quoi faire, ou vérifiez ce que vous avez entendu ou vu. Ovrin remonte chaque affirmation jusqu’à ses sources et dit jusqu’où mène la piste : confirmé, partiellement confirmé, en cours de vérification, ou les sources disent autre chose. Calculé sur ce téléphone.'],
 askLabel:['Your question','Je vraag','Votre question'],
 askGo:['Ask','Vraag','Demander'], askMic:['Speak','Spreek','Parler'],
 askNoLive:['No live data has arrived yet, so Ovrin cannot answer. Try again in a minute.','Er zijn nog geen live gegevens, dus Ovrin kan niet antwoorden. Probeer het over een minuut opnieuw.','Aucune donnée en direct pour l’instant, Ovrin ne peut pas répondre. Réessayez dans une minute.'],
 micNote:['Speaking is optional. Your browser turns speech into text; on most phones that passes through Apple or Google. Typing always works and stays on this phone.','Spreken is optioneel. Je browser zet spraak om in tekst; op de meeste telefoons loopt dat via Apple of Google. Typen werkt altijd en blijft op deze telefoon.','Parler est facultatif. Votre navigateur transforme la voix en texte ; sur la plupart des téléphones, cela passe par Apple ou Google. Taper fonctionne toujours et reste sur ce téléphone.'],
 listening:['Listening… speak now.','Ik luister… spreek nu.','J’écoute… parlez maintenant.'],
 micBlocked:['The microphone is blocked. Type your question instead.','De microfoon is geblokkeerd. Typ je vraag.','Le micro est bloqué. Tapez votre question.'],
 micFail:['This browser cannot listen. Type your question instead.','Deze browser kan niet luisteren. Typ je vraag.','Ce navigateur ne peut pas écouter. Tapez votre question.'],
 readT:['Read aloud','Voorlezen','Lire à voix haute'], readStop:['Stop reading','Stop voorlezen','Arrêter la lecture'],
 noVoice:['This browser cannot read aloud.','Deze browser kan niet voorlezen.','Ce navigateur ne peut pas lire à voix haute.']
};
function fourText(){Object.assign(T,FOUR_T)}

/* ---------- country ---------- */
const COUNTRIES=['BE','NL','LU','FR','DE'];
/* Each country's official public-warning system and its own site; every site answered on 30 Nov 2026 and names the
   system on its page (DE: warnung.bund.de names DE-Alert and the NINA app). */
const ALERTS={BE:['BE-Alert','https://www.be-alert.be/'],NL:['NL-Alert','https://www.nl-alert.nl/'],LU:['LU-Alert','https://lu-alert.lu/'],FR:['FR-Alert','https://fr-alert.gouv.fr/'],DE:['DE-Alert / NINA','https://warnung.bund.de/']};
const guessCountry=()=>{const l=String((typeof navigator!=='undefined'&&navigator.language)||'').toUpperCase(),r=l.split('-')[1]||'';
 return COUNTRIES.includes(r)?r:l.startsWith('LB')?'LU':'BE'};
const okCountry=c=>COUNTRIES.includes(c)?c:guessCountry();
const cName=c=>t('c'+(c||S.country));
const cTitle=c=>{const x=cName(c);return x.charAt(0).toUpperCase()+x.slice(1)};
const alertLink=c=>{const a=ALERTS[c||S.country];return `<a href="${a[1]}" target="_blank" rel="noopener">${a[0]}</a>`};
function countrySel(id){return `<select id="${id}" data-country="1" aria-label="${t('country')}">${COUNTRIES.map(c=>`<option value="${c}" ${S.country===c?'selected':''}>${cTitle(c)}</option>`).join('')}</select>`}

/* ---------- the three first-open questions (country, who lives with you, animals) ---------- */
function q3Card(where){const h=H(),first=where==='today';
 return `<div class="card" id="q3-${where}"><span class="lbl">${t('q3T')}</span>${first?`<p class="muted" style="font-size:14px">${t('q3Intro')}</p>`:''}
  <div class="stack" style="gap:6px"><label for="q3c-${where}"><b>${t('q3Where')}</b></label><span class="muted" style="font-size:14px">${t('q3WhereWhy')}</span>${countrySel('q3c-'+where)}</div>
  <div class="stack" style="gap:6px;margin-top:12px"><b>${t('q3Who')}</b><span class="muted" style="font-size:14px">${t('q3WhoWhy')}</span>${['adults','older','kids','babies'].map(stepper).join('')}</div>
  <div class="stack" style="gap:6px;margin-top:12px"><b>${t('q3Pets')}</b><span class="muted" style="font-size:14px">${t('q3PetsWhy')}</span>
   ${h.animals.length?h.animals.map(animalRow).join(''):`<span>${t('q3None')}</span>`}
   <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" data-addpet="dog" id="addDog-${where}">${t('q3Dog')}</button><button class="btn" data-addpet="cat" id="addCat-${where}">${t('q3Cat')}</button></div></div>
  ${first?`<div style="margin-top:12px"><button class="btn kdark" id="q3done">${t('q3Done')}</button></div>`:''}</div>`}
function animalRow(a,i){return `<div class="animal"><select id="a-sp-${i}" data-a="${i}" data-k="sp" aria-label="${t('animals')}">${['dog','cat'].map(o=>`<option value="${o}" ${a.sp===o?'selected':''}>${t(o)}</option>`).join('')}</select>
   <input type="number" id="a-kg-${i}" data-a="${i}" data-k="kg" min="1" max="90" value="${a.kg}" aria-label="kg"><span class="num">kg</span>
   <select id="a-st-${i}" data-a="${i}" data-k="stage" aria-label="${t('adult')}">${['adult','young','senior'].map(o=>`<option value="${o}" ${a.stage===o?'selected':''}>${t(o)}</option>`).join('')}</select>
   <label class="row" style="gap:6px"><input type="checkbox" id="a-nt-${i}" data-a="${i}" data-k="neut" ${a.neut?'checked':''}>${t('neut')}</label>
   <button class="linkbtn" data-rm="${i}">${t('remove')}</button></div>`}
const q3Due=()=>!S.q3&&!S.q3skip&&!!S.onbSeen;  // Skip means skip: the questions stay available in Settings and Ready

/* ---------- German names for shopping items (on by default) ---------- */
const DE_N={iodine:'Jodtabletten aus der Apotheke',co:'CO-Melder (EN 50291)',bleach:'Chlorbleichlauge (Natriumhypochlorit) ohne Duftstoffe und eine Pipette',jerry:'2 Wasserkanister à 10 L',
 radio:'Batterie- oder Kurbelradio, UKW und DAB+',lamp:'Stirnlampe und Ersatzbatterien',pet1:'Tierfutter für eine Woche',food1:'Lebensmittel für 7 Tage, ohne Kochen',
 baby1:'Babybedarf für 7 Tage',stove:'Campingkocher und 4 Gaskartuschen',toilet:'Eimertoilette: Eimer mit Deckel, reißfeste Toilettenbeutel, Katzenstreu',pb1:'Powerbank, 20.000 mAh',
 cooler:'Kühlbox und Kälte-Sofortkompressen (ohne Gefrierfach)',devbat:'Ersatzakku für das medizinische Gerät',catkit:'Katzentransportbox und zusätzliche Katzenstreu',aid:'Erste-Hilfe-Set',
 petaid:'Erste-Hilfe-Zubehör für Haustiere',smoke:'Rauchmelder',map:'Papierkarte der Region und Kompass',bowls:'Reisenäpfe für die Tiere',cash:'Bargeld in kleinen Scheinen',
 kidkit:'Kuscheltier, Kinderuntersuchungsheft und Impfpass',bag:'Schlafsäcke, zuerst gebraucht',wool:'Kleidung aus Wolle oder Fleece, Mütze, Handschuhe, dicke Socken',
 coats:'Hundemäntel',filter:'Outdoor-Wasserfilter (Hohlfaser)',water2:'2 weitere Wasserkanister',pharm:'Hausapotheke auffüllen',food2:'Lebensmittel für die zweite Woche',
 pet2:'Tierfutter für die zweite Woche',pb2:'Zweite Powerbank',wifiups:'Mini-DC-USV für den Router (hält das WLAN bei Stromausfall)',solar:'USB-Solarmodul, 20–28 W',rain:'Plane, 2 Eimer mit Deckel, Kaffeefilter',fire:'Löschdecke',
 batt:'Ersatzbatterien',hyg:'Seife, Zahnpasta, Feuchttücher',pack:'Großer, leichter Rucksack, gebraucht',gas2:'4 weitere Gaskartuschen',
 toilet2:'Mehr Toilettenbeutel und Katzenstreu',food3:'Lebensmittel für die dritte Woche',pet3:'Tierfutter für die dritte Woche',food4:'Lebensmittel für die letzten 9 Tage',
 pet4:'Tierfutter für die letzten 9 Tage',gas3:'4 weitere Gaskartuschen',morale:'Bücher, Karten, ein Spiel',toys:'Kauspielzeug und Schleckmatte',bleach2:'Frische Chlorbleichlauge',
 docs:'Papierkopien von Ausweis, Versicherung und Heimtierausweis'};
const deName=i=>S.de&&DE_N[i.id]?`<span class="de" lang="de">DE · ${esc(DE_N[i.id])}</span>`:'';
const dePrint=i=>S.de&&DE_N[i.id]?' / '+esc(DE_N[i.id]):'';
function deCard(){return `<div class="card"><span class="lbl">${t('deT')}</span><p class="muted" style="font-size:14px">${t('deWhy')}</p><div class="field"><label for="c-de">${t('deOn')}</label><input type="checkbox" id="c-de" ${S.de?'checked':''}></div></div>`}

/* ---------- Check tab: Is this real? and Ask Ovrin ---------- */
let ASKQ='',ASKA=null,ASKSTATE='';
function talkData(){if(!LIVE)return null;const days=(LIVE.days||[]).slice().sort((a,b)=>a.d<b.d?-1:1);
 return {level:LIVE.level,updated:LIVE.updated,count:LIVE.count,sigs:LIVE.sigs.map(s=>({t:s.t,lv:s.lv,dom:s.dom,u:s.u})),history:days.map(d=>({d:d.d,max:d.max,last:d.max})),checks:LIVE.checks||{claims:[],feeds:[]},failing:LIVE.failing||[]}}
function askAnswer(q){const live=talkData();if(!live||!window.OvrinTalk)return {text:t('askNoLive'),links:[]};
 try{return window.OvrinTalk.answer(q,live,new Date(),S.lang)}catch(e){return {text:t('askNoLive'),links:[]}}}
const SRX=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
function askCard(){const a=ASKA;
 return `<div class="card" id="ask"><span class="lbl">${t('askT')}</span><p class="muted" style="font-size:14px">${t('askIntro')}</p>
  <form id="askForm" class="stack" style="gap:8px"><label for="askQ">${t('askLabel')}</label><input type="text" id="askQ" maxlength="200" autocomplete="off" value="${esc(ASKQ)}" style="font-size:16px">
  <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" id="askGo" type="submit">${t('askGo')}</button>${SRX()?`<button class="btn" id="askMic" type="button">${t('askMic')}</button>`:''}</div></form>
  <p id="askState" class="muted" style="font-size:14px" role="status" aria-live="polite">${esc(ASKSTATE)}</p>
  ${a?`<div id="askOut"><p>${esc(a.text)}</p>${(a.links||[]).filter(l=>/^https:\/\//.test(l.u)).map(l=>`<a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a>`).join(' · ')}
   <div style="margin-top:8px"><button class="btn" id="askRead" type="button">${t('readT')}</button></div></div>`:''}
  ${SRX()?`<p class="muted" style="font-size:14px">${t('micNote')}</p>`:''}</div>`}
function pageCheck(){return header()+`<div class="stack"><h1>${t('tabCheck')}</h1><p class="muted">${t('chkIntro')}</p></div>${realCard()}${askCard()}${typeof videosCard==='function'?videosCard():''}<div class="tiles">${y27Btn()}</div>`}
function doAsk(q,spoken){ASKQ=String(q||'').slice(0,200);ASKA=askAnswer(ASKQ);ASKSTATE='';render(true);
 if(spoken)speak(ASKA.text);const o=$('askOut');if(o&&!spoken)o.scrollIntoView({block:'nearest'})}
let REC=null;
function listenOnce(){const C=SRX();if(!C){ASKSTATE=t('micFail');render(true);return}
 try{REC=new C();REC.lang={en:'en-GB',nl:'nl-BE',fr:'fr-BE'}[S.lang];REC.interimResults=false;REC.maxAlternatives=1;
  REC.onstart=()=>{const s=$('askState');if(s)s.textContent=t('listening')};
  REC.onresult=e=>{REC=null;doAsk(e.results[0][0].transcript,true)};
  REC.onerror=e=>{REC=null;ASKSTATE=e.error==='not-allowed'||e.error==='service-not-allowed'?t('micBlocked'):t('micFail');render(true);const q=$('askQ');if(q)q.focus()};
  REC.onend=()=>{REC=null};REC.start()}catch(x){ASKSTATE=t('micFail');render(true)}}

/* ---------- reading aloud, on the phone's own voices ---------- */
const SYNTH=()=>typeof window!=='undefined'&&window.speechSynthesis&&window.SpeechSynthesisUtterance?window.speechSynthesis:null;
let SPEAKING=false;
function speak(text,lang){const s=SYNTH();if(!s)return false;s.cancel();const L=lang||S.lang,u=new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g,''));
 u.lang={en:'en-GB',nl:'nl-BE',fr:'fr-BE'}[L];const vs=s.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith(L));
 const v=vs.find(v=>v.localService)||vs[0];if(v)u.voice=v;SPEAKING=true;u.onend=u.onerror=()=>{SPEAKING=false;const b=$('readToday');if(b)b.textContent=t('readT')};
 s.speak(u);return true}
function stopSpeak(){const s=SYNTH();if(s)s.cancel();SPEAKING=false}
/* What "Read aloud" on Today says: the level, what it means, what to do, and this week's step, in the app's language. */
function todayWords(){const lv=cur().level,w=curWeek(),left=wLeft(w),strip=x=>String(x).replace(/<[^>]+>/g,'').replace(/ · /g,', ').replace(/[.\s]+$/,'');
 return [t('sentLevel')+': '+tr(T.lvl)[lv],tr(T.lvlhint)[lv],...tr(DO[Math.max(1,lv)]).map(strip),
  t('week')+' '+w+': '+tr(WTITLE[w])+'. '+(left.length?strip(t('left',{n:left.length,e:wCost(w)})):strip(t('weekDone')))].map(x=>strip(x)+'.').join(' ')}
function readBtn(){return SYNTH()?`<div><button class="linkbtn" id="readToday" type="button">${SPEAKING?t('readStop'):t('readT')}</button></div>`:''}

/* ---------- events ---------- */
function fourClick(b,d){
 if(b.id==='q3done'){S.q3=1;S.ht=S.ht||Date.now();render();const h=document.querySelector('h1');if(h){h.tabIndex=-1;h.focus()}return true}
 if(d.addpet){H().animals.push({sp:d.addpet,kg:d.addpet==='cat'?4:20,stage:'adult',neut:true});S.ht=Date.now();render(true);return true}
 if(b.id==='askMic'){listenOnce();return true}
 if(b.id==='askRead'){if(ASKA)speak(ASKA.text);return true}
 if(b.id==='readToday'){if(SPEAKING){stopSpeak();b.textContent=t('readT')}else if(speak(todayWords()))b.textContent=t('readStop');else b.textContent=t('noVoice');return true}
 return false}
function fourChange(el){
 if(el.dataset&&el.dataset.country){S.country=okCountry(el.value);save();render(true);return true}
 if(el.id==='c-de'){S.de=el.checked;save();return true}
 return false}
if(typeof document!=='undefined')document.addEventListener('submit',e=>{if(e.target&&e.target.id==='askForm'){e.preventDefault();const q=$('askQ');if(q&&q.value.trim())doAsk(q.value.trim(),false)}});
