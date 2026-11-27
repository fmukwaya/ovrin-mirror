/* Recommended setup: the nine layers that keep warnings and family contact working when one route fails.
   Source: docs/COMPLETE.md D1, research of 2026-11-27, in its order (best value first). Requested by the owner
   2026-11-27: "make sure this is part of a recommended setup plan ... everyone using the app will be prompted to
   acquire these missing items as part of their preparedness".
   Rules: no shop links, no prices (NOT VERIFIED), no required brand. Ticks live in S.setup on this device only:
   payload() never reads S.setup, so nothing here is synced. Missing items are listed first, in value order.
   Loaded after kit.js; uses the app's T, t(), tr(), esc(), S, save(), render() and $(). */

const SETUP=[
 {id:'alerts',tag:'free',
  n:['BE-Alert for everyone, plus a paper plan','BE-Alert voor iedereen, plus een plan op papier','BE-Alert pour tous, plus un plan sur papier'],
  y:['Register every phone number and e-mail address of everyone at home on be-alert.be. On paper: a contact outside the area, two meeting points, check-in times and 1771. BE-Alert warns by text, call and e-mail only, not by cell broadcast, and most sirens are gone.',
     'Registreer elk telefoonnummer en e-mailadres van iedereen thuis op be-alert.be. Op papier: een contact buiten de streek, twee verzamelplaatsen, vaste meldtijden en 1771. BE-Alert waarschuwt alleen per sms, oproep en e-mail, niet via cell broadcast, en de meeste sirenes zijn weg.',
     'Inscrivez chaque numéro de téléphone et adresse e-mail de chaque personne du foyer sur be-alert.be. Sur papier : un contact hors de la région, deux points de rendez-vous, des heures de contact et le 1771. BE-Alert prévient uniquement par SMS, appel et e-mail, pas par cell broadcast, et la plupart des sirènes ont disparu.'],
  s:'BEREC public-warning table; sirens: D1 research 2026-11-27'},
 {id:'radio',
  n:['A crank or battery radio with FM and DAB+','Een slinger- of batterijradio met FM en DAB+','Une radio à manivelle ou à piles avec FM et DAB+'],
  y:['Works when the internet and the phone network are down. The planned Belgian crisis radio will broadcast on DAB+ only, so FM alone will not be enough.',
     'Werkt als internet en gsm-netwerk uitvallen. De geplande Belgische crisisradio zendt alleen uit op DAB+, dus FM alleen volstaat niet.',
     'Fonctionne quand internet et le réseau mobile tombent. La future radio de crise belge émettra uniquement en DAB+ : la FM seule ne suffira pas.'],
  s:'La Libre, 31 March 2026'},
 {id:'power',
  n:['A power bank per person, and a backup battery (UPS) for the router','Een powerbank per persoon, en een noodbatterij (UPS) voor de router','Une batterie externe par personne, et une batterie de secours (onduleur) pour la box'],
  y:['Keeps phones able to receive BE-Alert, and keeps the router online through short power cuts.',
     'Zo kunnen gsm’s BE-Alert blijven ontvangen en blijft de router online bij korte stroompannes.',
     'Les téléphones peuvent continuer à recevoir BE-Alert et la box reste en ligne pendant les courtes coupures.'],
  s:'D1 research 2026-11-27'},
 {id:'sms',tag:'adv',
  n:['Alerts by text from a second operator’s SIM','Meldingen per sms via een simkaart van een tweede operator','Alertes par SMS via une carte SIM d’un deuxième opérateur'],
  y:['App alerts on iPhones still depend on the ntfy.sh relay and Apple’s push service. A small text-message gateway on a SIM from another operator gives a route that needs neither.',
     'App-meldingen op iPhones hangen nog af van de ntfy.sh-relay en de pushdienst van Apple. Een kleine sms-gateway met een simkaart van een andere operator geeft een route zonder die twee.',
     'Sur iPhone, les alertes de l’app dépendent encore du relais ntfy.sh et du service push d’Apple. Une petite passerelle SMS avec une SIM d’un autre opérateur offre une voie sans eux.'],
  s:'D1 research 2026-11-27 (ntfy point re-checked)'},
 {id:'pmr',
  n:['PMR446 walkie-talkies','PMR446-walkietalkies','Talkies-walkies PMR446'],
  y:['Talk within the street or the building when there is no phone network or internet.',
     'Praat in de straat of het gebouw als er geen gsm-netwerk of internet is.',
     'Parlez dans la rue ou l’immeuble quand il n’y a ni réseau mobile ni internet.'],
  s:'D1 research 2026-11-27'},
 {id:'mesh',
  n:['A LoRa mesh radio (MeshCore or Meshtastic), with a solar repeater','Een LoRa-meshradio (MeshCore of Meshtastic), met een zonne-repeater','Une radio maillée LoRa (MeshCore ou Meshtastic), avec un relais solaire'],
  y:['Short text messages between family homes with no internet or phone network. Sentinel can already pass its signed warnings onto this mesh.',
     'Korte berichten tussen de huizen van de familie zonder internet of gsm-netwerk. Sentinel kan zijn ondertekende waarschuwingen al op dit netwerk zetten.',
     'De courts messages entre les foyers de la famille, sans internet ni réseau mobile. Sentinel peut déjà relayer ses alertes signées sur ce réseau.'],
  s:'D1(a); Sentinel mesh bridge'},
 {id:'ham',
  n:['An amateur radio licence for one person in the family','Een radioamateurvergunning voor één persoon in de familie','Une licence de radioamateur pour une personne de la famille'],
  y:['Reaches further than walkie-talkies or the mesh when everything else is down.',
     'Reikt verder dan walkietalkies of het meshnetwerk als al het andere uitvalt.',
     'Porte plus loin que les talkies-walkies ou le réseau maillé quand tout le reste est en panne.'],
  s:'D1 research 2026-11-27'},
 {id:'sat',tag:'opt',
  n:['A satellite messenger (any brand)','Een satellietberichtentoestel (elk merk)','Un messager satellite (toute marque)'],
  y:['A last route when every network is down, never the only one. Apple’s satellite messages are not available in Belgium; satellite SOS is.',
     'Een laatste route als alle netwerken uitvallen, nooit de enige. Satellietberichten van Apple werken niet in België; satelliet-SOS wel.',
     'Une dernière voie quand tous les réseaux tombent, jamais la seule. Les messages par satellite d’Apple ne sont pas disponibles en Belgique ; le SOS par satellite, oui.'],
  s:'D1 research 2026-11-27'},
 {id:'mail',
  n:['E-mail, as a written record only','E-mail, alleen als schriftelijk spoor','L’e-mail, uniquement comme trace écrite'],
  y:['Slow and needs working internet, so it keeps a written trail but never carries an urgent warning on its own.',
     'Traag en heeft werkend internet nodig: het bewaart een schriftelijk spoor, maar brengt nooit alleen een dringende waarschuwing over.',
     'Lent et dépendant d’internet : il garde une trace écrite, mais ne porte jamais seul une alerte urgente.'],
  s:'D1 research 2026-11-27'}
];
const SETUP_T={
 suTitle:['Recommended setup','Aanbevolen uitrusting','Équipement recommandé'],
 suIntro:['Nine layers that keep warnings and family contact working when one route fails. Start at the top: the first is free.',
  'Negen lagen die waarschuwingen en contact met de familie laten werken als één route uitvalt. Begin bovenaan: de eerste is gratis.',
  'Neuf couches qui maintiennent les alertes et le contact familial quand une voie tombe. Commencez en haut : la première est gratuite.'],
 suCount:['{a} of {b} in place','{a} van {b} in orde','{a} sur {b} en place'],
 suNext:['Next to get: {x}','Volgende stap: {x}','Prochaine étape : {x}'],
 suAll:['All nine layers are in place.','Alle negen lagen zijn in orde.','Les neuf couches sont en place.'],
 suOpen:['See the setup plan','Bekijk het uitrustingsplan','Voir le plan d’équipement'],
 suMissing:['Still missing','Nog niet in huis','Encore manquant'],
 suHave:['I have this','Heb ik al','Je l’ai'],
 suDone:['In place ({n})','In orde ({n})','En place ({n})'],
 suSrc:['Source: {s}','Bron: {s}','Source : {s}'],
 suNote:['No prices or shops here: prices are not verified, and no brand is required. Your ticks stay on this phone.',
  'Geen prijzen of winkels: prijzen zijn niet nagekeken, en geen enkel merk is verplicht. Je vinkjes blijven op deze telefoon.',
  'Ni prix ni boutiques : les prix ne sont pas vérifiés, et aucune marque n’est exigée. Vos coches restent sur ce téléphone.'],
 suTag_free:['Free','Gratis','Gratuit'],
 suTag_adv:['Advanced','Gevorderd','Avancé'],
 suTag_opt:['Optional','Optioneel','Facultatif']
};
function setupText(){Object.assign(T,SETUP_T)}

const suHas=id=>!!(S.setup&&S.setup[id]);
const suMissing=()=>SETUP.filter(i=>!suHas(i.id));
function setupCard(){const m=suMissing(),n=SETUP.length-m.length;
 return `<div class="card" id="su-card"><span class="lbl">${t('suTitle')} · ${t('suCount',{a:n,b:SETUP.length})}</span>
  <p>${m.length?esc(t('suNext',{x:tr(m[0].n)})):t('suAll')}</p>
  <div><button class="btn" data-kv="setup" id="kt-setup">${t('suOpen')}</button></div></div>`}
/* Each layer is its own short section (h2, so reader-check and screen readers see the sections), with a 44 px tick button that behaves as a checkbox. */
function suRow(i){const on=suHas(i.id);
 return `<section class="item${on?' ticked':''}" aria-labelledby="suh-${i.id}"><div class="stack" style="gap:8px">
  <h2 class="nm" id="suh-${i.id}" style="font-size:17px;line-height:1.35;margin:0">${tr(i.n)}${i.tag?` <span class="pill">${t('suTag_'+i.tag)}</span>`:''}</h2>
  <button type="button" class="btn sucheck${on?' on':''}" role="checkbox" aria-checked="${on}" aria-describedby="suh-${i.id}" id="su-${i.id}" data-su="${i.id}"><span aria-hidden="true">${on?'✓':'○'}</span> ${t('suHave')}</button>
  <p style="font-size:16px;margin:0">${tr(i.y)}</p><span class="muted" style="font-size:14px">${esc(t('suSrc',{s:i.s}))}</span></div></section>`}
function setupView(){const m=suMissing(),h=SETUP.filter(i=>suHas(i.id));
 return `<button class="linkbtn kback" data-kv="home" id="kback">${t('kBack')}</button>
  <div class="stack"><h2>${t('suTitle')}</h2><p>${t('suIntro')}</p><p><b>${t('suCount',{a:h.length,b:SETUP.length})}</b></p></div>
  ${m.length?`<div class="card"><span class="lbl">${t('suMissing')}</span>${m.map(suRow).join('')}</div>`:`<div class="card"><p>${t('suAll')}</p></div>`}
  ${h.length?`<details class="card"><summary style="min-height:44px">${t('suDone',{n:h.length})}</summary>${h.map(suRow).join('')}</details>`:''}
  <p class="muted" style="font-size:14px">${t('suNote')}</p>`}
/* Click handler: toggles one layer, stored on this device. Returns true when it handled the click. */
function setupClick(b,d){if(!d.su||!SETUP.some(i=>i.id===d.su))return false;
 S.setup=Object.assign({},S.setup);if(S.setup[d.su])delete S.setup[d.su];else S.setup[d.su]=1;save();render(true);
 /* A ticked layer moves into the closed "In place" list: keep focus on the page by moving to the next missing one. */
 const vis=e=>e&&e.offsetParent!==null&&!e.closest('details:not([open])'),f=document.getElementById('su-'+d.su);
 const next=vis(f)?f:[...document.querySelectorAll('.sucheck')].find(vis)||document.querySelector('details.card>summary')||document.getElementById('kback');
 if(next)next.focus();return true}
