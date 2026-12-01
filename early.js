/* D7 display: the "Early, not yet confirmed" lane on the Sentinel tab.
   Data: LIVE.early, exported by export_live.py from monitor/early-lane.json (Sentinel's D7 lane).
   Rules (decided 2026-11-26/27):
   - Its own section, below the signals. It never reads or writes LIVE.level, LIVE.sigs or the household level.
   - Items are unconfirmed: a second, independent source moves an item into the main list (done in Sentinel).
   - A missing lane says "not available", never "nothing new"; failing feeds are shown.
   - Three items first, then five at a time, so the page stays short.
   Loaded after kit.js; uses the app's T, t(), tr(), esc(), fmtWhen(), LIVE, S and render(). */

const EARLY_T={
 eLbl:['Official statements and claims, not yet in the news','Officiële verklaringen en beweringen, nog niet in het nieuws','Déclarations officielles et affirmations, pas encore dans l’actualité'],
 eRule:['Official documents and two trusted creators, often before the news picks them up. No second source has confirmed these yet, so they never change the level.',
  'Officiële documenten en twee vertrouwde makers, vaak voor het nieuws ze oppikt. Nog geen tweede bron heeft dit bevestigd, dus het verandert het niveau nooit.',
  'Documents officiels et deux créateurs de confiance, souvent avant l’actualité. Aucune deuxième source ne les confirme encore : ils ne changent jamais le niveau.'],
 eNone:['Not available: the early list has not arrived. This says nothing about calm.',
  'Niet beschikbaar: de vroege lijst is niet binnengekomen. Dit zegt niets over rust.',
  'Indisponible : la liste précoce n’est pas arrivée. Cela ne veut pas dire que tout est calme.'],
 eEmpty:['No unconfirmed items in the last 14 days.','Geen onbevestigde berichten in de laatste 14 dagen.','Aucun élément non confirmé ces 14 derniers jours.'],
 eHealthOk:['Checked {d} · all {n} sources answered','Gecontroleerd {d} · alle {n} bronnen antwoordden','Vérifié {d} · les {n} sources ont répondu'],
 eHealthBad:['Checked {d} · {f} of {n} sources did not answer, so items may be missing','Gecontroleerd {d} · {f} van {n} bronnen antwoordden niet, er kunnen berichten ontbreken','Vérifié {d} · {f} sur {n} sources n’ont pas répondu : des éléments peuvent manquer'],
 eUnconf:['Unconfirmed claim','Onbevestigde bewering','Affirmation non confirmée'],
 eOff:['Official, not yet in the news','Officieel, nog niet in het nieuws','Officiel, pas encore dans l’actualité'],
 eGrade:['Source grade {c}','Bronbeoordeling {c}','Note de la source {c}'],
 eDet:['Details','Details','Détails'],
 eCreator:['Creator video: a claim to check','Video van een maker: een bewering om na te gaan','Vidéo d’un créateur : une affirmation à vérifier'],
 eDoc:['Primary document','Primair document','Document primaire'],
 eNoDate:['The source gives no publication date','De bron geeft geen publicatiedatum','La source ne donne pas de date de publication'],
 eShow:['Show all {n}','Toon alle {n}','Tout afficher ({n})'],
 eHide:['Show fewer','Toon minder','Afficher moins'],
 eTh_blackout:['Power','Stroom','Électricité'],
 eTh_cyber:['Cyber','Cyber','Cyber'],
 eTh_war:['Defence','Defensie','Défense'],
 eTh_shortage:['Supplies','Bevoorrading','Approvisionnement'],
 eTh_money:['Money','Geld','Argent'],
 eTh_pandemic:['Health','Gezondheid','Santé'],
 eTh_general:['General','Algemeen','Général'],
 eRel:['Related official document (shares words, not a confirmation)','Verwant officieel document (deelt woorden, geen bevestiging)','Document officiel lié (mots en commun, pas une confirmation)']
};
function earlyText(){Object.assign(T,EARLY_T)}

const ETH=['blackout','cyber','war','shortage','money','pandemic','general'];
const okEWhen=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d(T\d\d:\d\dZ)?$/.test(x)&&!isNaN(new Date(x))?x:'';
/* Validate the lane from the feed: text only, https links only, bounded sizes. Anything else is dropped. */
function okEarly(e){
 if(!e||typeof e!=='object'||e.ok!==1||!Array.isArray(e.items))return null;
 const n=x=>Math.max(0,Math.min(99,x|0));
 return {u:okEWhen(e.u),feeds:n(e.feeds),fail:n(e.fail),items:e.items.filter(i=>i&&typeof i.t==='string'&&typeof i.u==='string'&&/^https:\/\/[^\s"'<>]+$/.test(i.u)).slice(0,20).map(i=>({
  t:i.t.slice(0,200),u:i.u.slice(0,500),p:okEWhen(i.p),src:typeof i.src==='string'?i.src.slice(0,60):'',
  adm:typeof i.adm==='string'&&/^[A-F][1-6]$/.test(i.adm)?i.adm:'',th:ETH.includes(i.th)?i.th:'general',cr:i.cr===1?1:0,
  rel:typeof i.rel==='string'&&/^https:\/\/[^\s"'<>]+$/.test(i.rel)?i.rel.slice(0,500):''}))}}

let EALL=false,EPG=0;const EPP=5;
const eRow=i=>`<div class="sig"><span class="dot" style="background:var(--slate)" aria-hidden="true"></span><div class="stack" style="gap:4px;min-width:0">
 <a href="${esc(i.u)}" target="_blank" rel="noopener" style="overflow-wrap:anywhere">${esc(i.t)}</a>
 <div class="row" style="gap:6px;flex-wrap:wrap"><span class="pill">${i.cr?t('eUnconf'):t('eOff')}</span><span class="pill">${t('eTh_'+i.th)}</span>${(()=>{const l=typeof headLang==='function'?headLang(i.u):'';return l&&l!==S.lang&&T['lang_'+l]?`<span class="pill">${t('inLang',{x:t('lang_'+l)})}</span>`:''})()}</div>
 <span class="muted" style="font-size:14px;overflow-wrap:anywhere">${esc(i.src)} · ${i.cr?t('eCreator'):t('eDoc')}</span>
 <span class="muted" style="font-size:14px">${i.p?esc(t(i.p.length>10?'pubAt':'pubOn',{d:fmtWhen(i.p,true)})):t('eNoDate')}</span>
 ${i.rel?`<a href="${esc(i.rel)}" target="_blank" rel="noopener" style="font-size:14px;overflow-wrap:anywhere">${t('eRel')}</a>`:''}
 ${i.adm?`<details class="more"><summary>${t('eDet')}</summary><span class="muted" style="font-size:14px">${esc(t('eGrade',{c:i.adm}))}</span></details>`:''}</div></div>`;
function earlyCard(){
 const E=LIVE&&LIVE.early,head=`<span class="lbl">${t('eLbl')}</span><p class="muted" style="font-size:14px">${t('eRule')}</p>`;
 if(!E)return `<div class="card" id="early">${head}<p>${t('eNone')}</p></div>`;
 const n=E.items.length,d=E.u?fmtWhen(E.u,true):'—';
 const health=`<p class="muted" style="font-size:14px" role="status">${E.fail?t('eHealthBad',{d,f:E.fail,n:E.feeds}):t('eHealthOk',{d,n:E.feeds})}</p>`;
 if(!n)return `<div class="card" id="early">${head}${health}<p>${t('eEmpty')}</p></div>`;
 const pages=Math.ceil(n/EPP);EPG=Math.max(0,Math.min(EPG,pages-1));const a=EPG*EPP,b=Math.min(n,a+EPP);
 const list=EALL?E.items.slice(a,b):E.items.slice(0,1);  // the first only, the rest behind the button: no endless scrolling (the owner 1 Dec 2026)
 return `<div class="card" id="early">${head}${health}<div id="eList">${list.map(eRow).join('')}</div>
  ${EALL&&pages>1?`<div class="pager"><button class="btn" data-epg="-1" ${EPG?'':'disabled'}>${t('prev')}</button><span class="num" aria-live="polite">${t('range',{a:a+1,b,n})}</span><button class="btn" data-epg="1" ${EPG<pages-1?'':'disabled'}>${t('next')}</button></div>`:''}
  ${n>1?`<div><button class="btn" id="eAll" aria-expanded="${EALL}" aria-controls="eList">${EALL?t('eHide'):t('eShow',{n})}</button></div>`:''}</div>`}

function earlyClick(b,d){
 if(b.id==='eAll'){EALL=!EALL;EPG=0;render();const x=document.getElementById('eAll');if(x)x.focus();return true}
 if(d.epg){EPG+=Number(d.epg);render();const x=document.querySelector('[data-epg="'+d.epg+'"]');if(x)x.focus();return true}
 return false}
