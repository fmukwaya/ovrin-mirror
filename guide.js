/* Four parts the owner asked for or approved that were missing (user review 27 Nov, section 6):
   - Do's and don'ts in a power cut (19 and 22 Nov, "don't use the lift"): every card cites a page fetched 27 Nov 2026.
     Topics with no fetched source (water use, rumours, phishing) are left out on purpose.
   - Highlights of the week and of the last 14 days (22 Nov). The feed keeps 14 days, so "month" is not claimed.
   - How it works / where to start (23 Nov): three steps on the Ovrin home, until "Got it".
   - Is this real? (outline B, approved 26 Nov): checks pasted text on this phone only. It cannot prove a Sentinel
     signature (the key never leaves Sentinel); it says whether the signature line is there and how the family
     channel checks it.
   Loaded after plain.js and before app.js; uses the app's T, t(), tr(), esc(), S, LIVE, render(), fmtWhen(), sigT(). */

const GUIDE_T={
 doTitle:['Do’s and don’ts in a power cut','Doen en niet doen bij stroomuitval','À faire et à éviter pendant une panne'],
 doIntro:['Eight rules from official pages. Each one says where it comes from.','Acht regels van officiële pagina’s. Bij elke staat waar ze vandaan komt.','Huit règles tirées de pages officielles. Chacune indique sa source.'],
 doOpen:['See all 8','Toon alle 8','Voir les 8'],
 doSrc:['Source: {s}','Bron: {s}','Source : {s}'],
 doDont:['Don’t','Niet doen','À éviter'], doDo:['Do','Doen','À faire'],
 hlTitle:['Highlights','Hoogtepunten','Faits marquants'],
 hlWeek:['This week','Deze week','Cette semaine'], hlTwo:['Last 14 days (all the app keeps)','Laatste 14 dagen (alles wat de app bewaart)','14 derniers jours (tout ce que l’app garde)'],
 hlBoth:['This week and the last 14 days','Deze week en de laatste 14 dagen','Cette semaine et les 14 derniers jours'],
 hlLine:['Highest: {lvl} on {d}. {x}','Hoogste: {lvl} op {d}. {x}','Le plus haut : {lvl} le {d}. {x}'],
 hlNone:['No earlier days stored yet.','Nog geen eerdere dagen bewaard.','Aucun jour précédent enregistré.'],
 rlTitle:['Is this real?','Is dit echt?','Est-ce vrai ?'],
 rlIntro:['Paste a warning you received. It is checked on this phone and not stored or sent.','Plak een waarschuwing die je kreeg. Ze wordt op deze telefoon nagekeken, niet bewaard of verstuurd.','Collez un avertissement reçu. Il est vérifié sur ce téléphone, ni gardé ni envoyé.'],
 rlLabel:['Message text, with the sender if you have it','Tekst van het bericht, met de afzender als je die hebt','Texte du message, avec l’expéditeur si vous l’avez'],
 rlGo:['Check','Controleren','Vérifier'],
 rlDown:['Phone, internet, bank or a website not working? See if others report the same outage:','Werkt je telefoon, internet, bank of een website niet? Kijk of anderen dezelfde storing melden:','Téléphone, internet, banque ou site en panne ? Voyez si d’autres signalent la même panne :'],
 rlSent:['It carries a Sentinel signature line. This page cannot prove it (the key stays with Sentinel); the family channel checks every message and warns about fakes and replays within 15 minutes.','Het draagt een Sentinel-handtekeningregel. Deze pagina kan dat niet bewijzen (de sleutel blijft bij Sentinel); het familiekanaal controleert elk bericht en waarschuwt binnen 15 minuten voor vervalsingen en herhalingen.','Il porte une ligne de signature Sentinel. Cette page ne peut pas le prouver (la clé reste chez Sentinel) ; le canal familial vérifie chaque message et signale faux et rediffusions en 15 minutes.'],
 rlBeOk:['The sender is a real BE-Alert number (1789 or 0477 77 77 55). Follow its instructions.','De afzender is een echt BE-Alert-nummer (1789 of 0477 77 77 55). Volg de instructies.','L’expéditeur est un vrai numéro BE-Alert (1789 ou 0477 77 77 55). Suivez ses consignes.'],
 rlBeAsk:['It says BE-Alert. Check the sender: real BE-Alert comes only from 1789 or 0477 77 77 55. Anything else is fake.','Het noemt BE-Alert. Kijk naar de afzender: echte BE-Alert komt alleen van 1789 of 0477 77 77 55. Al het andere is vals.','Il se dit BE-Alert. Vérifiez l’expéditeur : le vrai BE-Alert vient uniquement du 1789 ou du 0477 77 77 55. Le reste est faux.'],
 rlNo:['Not from Sentinel or BE-Alert. Check before acting: look it up on an official site or in the news first.','Niet van Sentinel of BE-Alert. Controleer voor je handelt: zoek het eerst op een officiële site of in het nieuws op.','Ni Sentinel ni BE-Alert. Vérifiez avant d’agir : cherchez d’abord sur un site officiel ou dans l’actualité.'],
 rlEmpty:['Paste a message first.','Plak eerst een bericht.','Collez d’abord un message.']
};
/* Onboarding and "About this app" (the owner 2026-12-01: "a clear introductory onboarding section that is clear, brief,
   concise and highly self-explanatory"). Text: docs/design/landing-and-onboarding-outline.md, approved by the owner;
   design: docs/design/landing-and-onboarding-design-plan.md. English only until the owner approves the design: the NL and
   FR slots hold the English text and the card is marked lang="en" (ONB_DONE) so screen readers read it as English. */
const ONB_DONE={en:1,nl:1,fr:1};
const ONB_T={
 onb1h:['What this is.','Wat dit is.','Ce que c’est.'],
 onb1:['Ovrin Sentinel watches official Belgian and European sources and shows how things stand in one word: Calm, Watch, Warning or Critical.',
  'Ovrin Sentinel volgt officiële Belgische en Europese bronnen en toont in één woord hoe de situatie is: Rustig, Let op, Waarschuwing of Kritiek.',
  'Ovrin Sentinel suit les sources officielles belges et européennes et montre en un mot où en est la situation : Calme, Vigilance, Alerte ou Critique.'],
 onb2h:['Why it exists.','Waarom het bestaat.','Pourquoi il existe.'],
 onb2:['In a crisis, rumours move faster than facts. Here you get the facts with their source and time, and help to get ready before you need it.',
  'In een crisis gaan geruchten sneller dan feiten. Hier krijg je de feiten met hun bron en tijd, en hulp om je voor te bereiden voor je ze nodig hebt.',
  'En crise, les rumeurs vont plus vite que les faits. Ici, vous obtenez les faits avec leur source et leur heure, et de l’aide pour vous préparer avant d’en avoir besoin.'],
 onb3h:['How to use it.','Hoe je het gebruikt.','Comment l’utiliser.'],
 onb3a:['Today: the level and the news.','Vandaag: het niveau en het nieuws.','Aujourd’hui : le niveau et l’actualité.'],
 onb3b:['Ready: your kit and plan.','Klaar: je pakket en plan.','Prêt : votre kit et votre plan.'],
 onb3c:['Check: is it true?','Controleer: is het waar?','Vérifier : est-ce vrai ?'],
 onb3d:['Map: stay or go.','Kaart: blijven of gaan.','Carte : rester ou partir.'],
 onb4h:['Your data.','Je gegevens.','Vos données.'],
 onb4:['No account. Your answers stay on this phone. Nothing is sent unless you share it. Voice input, if you use it, goes through your phone’s speech service.',
  'Geen account. Je antwoorden blijven op deze telefoon. Er wordt niets verstuurd tenzij je het deelt. Spraakinvoer, als je die gebruikt, gaat via de spraakdienst van je telefoon.',
  'Aucun compte. Vos réponses restent sur ce téléphone. Rien n’est envoyé sauf si vous le partagez. La saisie vocale, si vous l’utilisez, passe par le service vocal de votre téléphone.'],
 onbStart:['Start: 3 quick questions','Start: 3 korte vragen','Commencer : 3 questions rapides'],
 onbNext:['Next','Volgende','Suivant'], onbSkip:['Skip','Overslaan','Passer'],
 onbAbout:['About this app','Over deze app','À propos de cette app'],
 onbPos:['{n} of 4','{n} van 4','{n} sur 4'],
 onbNotH:['What it is not','Wat het niet is','Ce que ce n’est pas'],
 onbNot1:['It is not the government’s alert service. For official alerts, also register with {be}.',
  'Het is niet de officiële waarschuwingsdienst. Registreer je voor officiële meldingen ook bij {be}.',
  'Ce n’est pas le service d’alerte du gouvernement. Pour les alertes officielles, inscrivez-vous aussi à {be}.'],
 onbNot2:['A news report needs two independent sources. An official notice can raise the level alone.',
  'Een nieuwsbericht heeft twee onafhankelijke bronnen nodig. Een officieel bericht kan het niveau alleen verhogen.',
  'Un article de presse nécessite deux sources indépendantes. Un avis officiel peut à lui seul faire monter le niveau.'],
 onbNot3:['No ads and no tracking in the app.','Geen advertenties en geen tracking in de app.','Pas de publicité ni de suivi dans l’app.'],
 onbStatus:['System status: is the feed current?','Systeemstatus: is de feed actueel?','État du système : le flux est-il à jour ?'],
 onbSrc:['Sources: {yg}, 8 Jun 2026; {eb}, 30 Sep 2024; the full list of sources is in the app.',
  'Bronnen: {yg}, 8 jun 2026; {eb}, 30 sep 2024; de volledige lijst staat in de app.',
  'Sources : {yg}, 8 juin 2026 ; {eb}, 30 sept. 2024 ; la liste complète se trouve dans l’app.']
};
function guideText(){Object.assign(T,GUIDE_T,LEAVE_T,LEAVE2_T,ONB_T)}

/* Leave at once: the only three cases where official pages say to leave without waiting for the authorities.
   Approved by the owner 27 Nov 18:43 ("Approve the three"; docs/COMPLETE.md D6). Flood and silent official channels are
   not leave-at-once cases: the owner chose them later the same evening as a separate card (LEAVE2_T below); the
   freezing-cut lines were added on 30 Nov in the same card. Wording checked against the pages on 27 Nov:
   fire belgium.be (NL/FR) and crisiscentrum.be (NL); gas fluxys.com (NL/FR/EN); CO vlaanderen.be (NL, all four
   steps) and centreantipoisons.be (FR, 112 and symptoms). */
const LEAVE_T={
 lvTitle:['Leave at once only in these three cases','Vertrek meteen alleen in deze drie gevallen','Partez immédiatement seulement dans ces trois cas'],
 lv1:['Fire or smoke in your home: get out at once by a safe way. Do not go back. Call 112.','Brand of rook in je woning: ga meteen naar buiten via een veilige vluchtweg. Keer nooit terug. Bel 112.','Feu ou fumée chez vous : sortez immédiatement par un chemin sûr. Ne revenez jamais sur vos pas. Appelez le 112.'],
 lv2:['Smell of gas: touch no switch, leave the building at once, call 0800 65065 from outside.','Gasgeur: druk op geen enkele schakelaar, verlaat meteen het gebouw, bel buiten 0800 65065.','Odeur de gaz : n’appuyez sur aucun interrupteur, quittez immédiatement le bâtiment, appelez le 0800 65065 depuis l’extérieur.'],
 lv3:['Headache and nausea near a heater, a gas water heater or a running engine: open windows, call 112, switch off the source if you can, get everyone into fresh air.','Hoofdpijn en misselijkheid bij een verwarmingstoestel, een gasgeiser of een draaiende motor: open de ramen, bel 112, schakel de bron uit als het kan, breng iedereen naar de frisse lucht.','Maux de tête et nausées près d’un chauffage, d’un chauffe-eau au gaz ou d’un moteur qui tourne : ouvrez les fenêtres, appelez le 112, coupez la source si possible, faites sortir tout le monde à l’air frais.'],
 lvSrc:['Sources: {s}','Bronnen: {s}','Sources : {s}']
};
const LEAVE_SRC=[['Belgium.be, fire','https://www.belgium.be/nl/huisvesting/huisvestingsproblemen/brand/in_geval_van_brand','https://www.belgium.be/fr/logement/problemes_de_logement/incendie/en_cas_d_incendie'],
 ['Crisis Centre, evacuate','https://crisiscentrum.be/nl/wat-kan-jij-doen/reageer-correct/evacueren',''],
 ['Fluxys, gas emergency','https://www.fluxys.com/nl/contact/sos','https://www.fluxys.com/fr/contact/sos','https://www.fluxys.com/en/contact/sos'],
 ['Vlaanderen.be, carbon monoxide','https://www.vlaanderen.be/bouwen-wonen-en-energie/verwarming-koeling-en-ventilatie/let-op-voor-co-vergiftiging',''],
 ['Centre Antipoisons, carbon monoxide','https://www.centreantipoisons.be/le-monoxyde-de-carbone-continue-de-tuer-chaque-annee/','']];
/* The source in the reader's language when the site has one (index 1 = NL, 2 = FR, 3 = EN), else the first. */
const lvUrl=x=>(S.lang==='fr'&&x[2])||(S.lang==='en'&&x[3])||x[1];
function leaveNowHtml(){return `<div class="card" id="lvnow"><span class="lbl">${t('lvTitle')}</span><ol>${['lv1','lv2','lv3'].map(k=>`<li>${t(k)}</li>`).join('')}</ol>
 <p class="muted" style="font-size:14px">${t('lvSrc',{s:LEAVE_SRC.map(x=>`<a href="${esc(lvUrl(x))}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(', ')})}</p></div>`}

/* Other cases, chosen by the owner on 27 Nov (late evening). lw1 is the official flood sentence (Crisis Centre, read
   in NL, FR and EN on 27 Nov): leave when the emergency services say so. lw2 has no official sentence behind it,
   so it is labelled as our own advice. Neither is a "leave at once" case, so both stay out of LEAVE_T. */
const LEAVE2_T={
 lwTitle:['In other cases','In andere gevallen','Dans les autres cas'],
 lw1:['Flood: leave when the emergency services say so. Take spare clothes and boots.','Overstroming: vertrek wanneer de hulpdiensten het zeggen. Neem reservekleding en laarzen mee.','Inondation : partez quand les services de secours le disent. Emportez des vêtements de rechange et des bottes.'],
 lw2:['Our own advice, not an official instruction: if official channels stay silent, stay in, keep the FM radio on and check in with your circle.','Ons eigen advies, geen officiële instructie: blijven de officiële kanalen stil, blijf dan binnen, laat de FM-radio aan en meld je bij je kring.','Notre propre conseil, pas une consigne officielle : si les canaux officiels restent silencieux, restez à l’intérieur, laissez la radio FM allumée et contactez votre cercle.'],
 lw3:['Long power cut in freezing weather: babies, older people and the chronically ill are most at risk. A baby must never sleep in an unheated room. Medical equipment that cannot run without power: call 112. Someone who stops shivering, goes stiff or becomes drowsy or confused: call 112 and move them somewhere warmer.','Lange stroompanne bij vrieskou: baby’s, ouderen en chronisch zieken lopen het meeste risico. Laat een baby nooit in een onverwarmde kamer slapen. Medische apparatuur die niet zonder stroom kan: bel 112. Rilt iemand niet meer, verstijft die of wordt die suf of verward: bel 112 en breng de persoon naar een warmere plaats.','Longue panne de courant par grand froid : les bébés, les personnes âgées et les malades chroniques sont les plus à risque. Ne laissez jamais un bébé dormir dans une pièce non chauffée. Un appareil médical qui ne fonctionne pas sans courant : appelez le 112. Quelqu’un qui ne frissonne plus, se raidit, devient somnolent ou confus : appelez le 112 et emmenez-le dans un endroit plus chaud.'],
 lw4:['Our own advice, not an official instruction: if you cannot keep one room warm and a baby, an older person or someone ill lives with you, go to your host address while travel is still safe.','Ons eigen advies, geen officiële instructie: kun je geen enkele kamer warm houden en woont er een baby, een oudere of iemand die ziek is bij je, ga dan naar je opvangadres zolang reizen nog veilig is.','Notre propre conseil, pas une consigne officielle : si vous ne pouvez garder aucune pièce au chaud et qu’un bébé, une personne âgée ou une personne malade vit avec vous, allez à votre adresse d’accueil tant que le trajet reste sûr.'],
 lwSrc:['Sources: {s}','Bronnen: {s}','Sources : {s}']
};
const LEAVE2_SRC=['Crisis Centre, river flood','https://crisiscentrum.be/nl/risicos-belgie/natuurlijke-risicos/fluviale-overstroming-rivier','https://centredecrise.be/fr/risques-en-belgique/risques-naturels/inondation-fluviale-ou-de-riviere','https://crisiscenter.be/en/risks-belgium/natural-risks/fluvial-riverine-flood'];
/* Freezing cut, sources read 27 Nov 2026 (review, section 8): belgium.be "intense kou" / "grand froid" (who is at risk,
   the baby room), gezondheidenwetenschap.be onderkoeling, Red Cross Flanders (112 signs, somewhere warmer), Fluvius
   (medical equipment: call 112). No official page gives a temperature at which to leave, so lw4 is labelled as ours. */
const COLD_SRC=[['Belgium.be, intense cold','https://www.belgium.be/nl/gezondheid/gezondheidsrisico_s/klimaat/intense_kou','https://www.belgium.be/fr/sante/risques_pour_la_sante/risques_climatiques/grand_froid'],
 ['Gezondheid en Wetenschap, hypothermia','https://www.gezondheidenwetenschap.be/eerste-hulp/wat-doen-bij-onderkoeling',''],
 ['Fluvius, outages','https://www.fluvius.be/nl/veelgestelde-vragen/veelgestelde-vragen-over-storingen','']];
function leaveElseHtml(){return `<div class="card" id="lvelse"><span class="lbl">${t('lwTitle')}</span><ul><li>${t('lw1')}</li><li>${t('lw3')}</li><li>${t('lw4')}</li><li>${t('lw2')}</li></ul>
 <p class="muted" style="font-size:14px">${t('lwSrc',{s:[LEAVE2_SRC,...COLD_SRC].map(x=>`<a href="${esc(lvUrl(x))}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(', ')})}</p></div>`}

/* Do's and don'ts. s = sources, each fetched 27 Nov 2026 (quotes in docs/sources/2026-11-27-power-cut-dos.md). */
const DOS=[
 {k:'dont',n:['Don’t use the lift. It stops when the power goes and you can get stuck.','Gebruik de lift niet. Die valt stil als de stroom uitvalt en je kunt vast komen te zitten.','N’utilisez pas l’ascenseur. Il s’arrête avec le courant et vous pouvez rester bloqué.'],
  s:[['Liander, power cut tips','https://liander.nl/storingen-en-onderhoud/maintenance/tips']]},
 {k:'dont',n:['Never run a generator, barbecue, camping stove or gas oven indoors. The fumes can kill.','Gebruik nooit een generator, barbecue, kampeervuurtje of gasoven binnen. De dampen kunnen dodelijk zijn.','N’utilisez jamais de groupe électrogène, barbecue, réchaud ou four à gaz à l’intérieur. Les fumées peuvent tuer.'],
  s:[['CDC, avoiding carbon monoxide poisoning','https://www.cdc.gov/natural-disasters/psa-toolkit/avoiding-carbon-monoxide-poisoning.html'],['Ready.gov, power outages','https://www.ready.gov/power-outages']]},
 {k:'dont',n:['Don’t call 112 to ask what is going on. Phone only when you really need to; send a text if you can.','Bel 112 niet om te vragen wat er aan de hand is. Bel alleen als het echt moet; stuur liever een sms.','N’appelez pas le 112 pour vous informer. Téléphonez seulement si nécessaire ; envoyez plutôt un SMS.'],
  s:[['Denk vooruit, no power','https://english.denkvooruit.nl/risks/overview/no-power'],['Vlaanderen.be, electricity shortage','https://www.vlaanderen.be/bouwen-wonen-en-energie/elektriciteit-en-aardgas/elektriciteitsschaarste']]},
 {k:'do',n:['Use torches, not candles. If you light a candle, put it in a holder on a surface that cannot burn.','Gebruik zaklampen, geen kaarsen. Steek je toch een kaars aan, zet ze in een houder op een onbrandbaar oppervlak.','Utilisez des lampes de poche, pas des bougies. Sinon, posez la bougie dans un bougeoir sur une surface ininflammable.'],
  s:[['Vlaanderen.be, electricity shortage','https://www.vlaanderen.be/bouwen-wonen-en-energie/elektriciteit-en-aardgas/elektriciteitsschaarste']]},
 {k:'do',n:['Keep the fridge and freezer closed.','Hou de koelkast en diepvriezer dicht.','Gardez le frigo et le congélateur fermés.'],
  s:[['Liander, power cut tips','https://liander.nl/storingen-en-onderhoud/maintenance/tips'],['Vlaanderen.be, electricity shortage','https://www.vlaanderen.be/bouwen-wonen-en-energie/elektriciteit-en-aardgas/elektriciteitsschaarste']]},
 {k:'do',n:['Switch off or unplug the TV, computer and other sensitive devices, so the surge when power returns cannot damage them.','Zet tv, computer en andere gevoelige toestellen uit of trek de stekker uit, zodat de stroomstoot bij terugkeer ze niet beschadigt.','Éteignez ou débranchez télé, ordinateur et appareils sensibles, pour que la surtension au retour du courant ne les abîme pas.'],
  s:[['Vlaanderen.be, electricity shortage','https://www.vlaanderen.be/bouwen-wonen-en-energie/elektriciteit-en-aardgas/elektriciteitsschaarste'],['Denk vooruit, no power','https://english.denkvooruit.nl/risks/overview/no-power']]},
 {k:'do',n:['Follow the news on a battery radio or the car radio.','Volg het nieuws via een radio op batterijen of de autoradio.','Suivez l’actualité sur une radio à piles ou l’autoradio.'],
  s:[['Vlaanderen.be, electricity shortage','https://www.vlaanderen.be/bouwen-wonen-en-energie/elektriciteit-en-aardgas/elektriciteitsschaarste'],['Denk vooruit, no power','https://english.denkvooruit.nl/risks/overview/no-power']]},
 {k:'do',n:['Check on neighbours and family who may need help.','Ga na of buren en familie die hulp kunnen nodig hebben in orde zijn.','Prenez des nouvelles des voisins et proches qui pourraient avoir besoin d’aide.'],
  s:[['Vlaanderen.be, electricity shortage','https://www.vlaanderen.be/bouwen-wonen-en-energie/elektriciteit-en-aardgas/elektriciteitsschaarste'],['Denk vooruit, no power','https://english.denkvooruit.nl/risks/overview/no-power']]}
];
const doSrcs=d=>d.s.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(', ');
const doRow=d=>`<section class="item" aria-labelledby="do-${DOS.indexOf(d)}"><div class="stack" style="gap:6px"><span class="pill" style="align-self:flex-start">${t(d.k==='dont'?'doDont':'doDo')}</span><h2 class="nm" id="do-${DOS.indexOf(d)}" style="font-size:17px;line-height:1.35;margin:0">${tr(d.n)}</h2><span class="muted" style="font-size:14px">${t('doSrc',{s:doSrcs(d)})}</span></div></section>`;
function dosCard(){return `<div class="card" id="do-card"><span class="lbl">${t('doTitle')}</span><ul>${DOS.slice(0,3).map(d=>`<li>${tr(d.n)}</li>`).join('')}</ul><div><button class="btn" data-kv="dos" id="kt-dos">${t('doOpen')}</button></div></div>`}
function dosView(){return `<button class="linkbtn kback" data-kv="home" id="kback">${t('kBack')}</button>
 <div class="stack"><h2>${t('doTitle')}</h2><p>${t('doIntro')}</p></div><div class="card">${DOS.map(doRow).join('')}</div>${typeof firstLink==='function'?firstLink():''}`}

/* Highlights from the feed's day archive: the highest day and its top signal, never old data as a warning. */
function hlOf(days){if(!days.length)return null;const d=[...days].sort((a,b)=>b.max-a.max||(a.d<b.d?1:-1))[0];
 const top=[...(d.sigs||[])].sort((a,b)=>shownLv(b)-shownLv(a))[0];return {d,top}}
function highlightsCard(){const all=(LIVE&&LIVE.days)||[];if(!LIVE)return '';
 const cut=new Date(Date.now()-7*864e5).toISOString().slice(0,10),wk=all.filter(x=>x.d>=cut);
 const line=h=>h?esc(t('hlLine',{lvl:tr(T.lvl)[h.d.max],d:fmtWhen(h.d.d),x:h.top?plainTitle(h.top,sigT,x=>fmtWhen(x)):''})):t('hlNone');
 return `<div class="card" id="hl"><span class="lbl">${t('hlTitle')}</span>
  ${(()=>{const a=hlOf(wk),b=hlOf(all),sec=(k,h)=>`<div class="sec"><span class="lbl">${t(k)}</span><p style="overflow-wrap:anywhere">${line(h)}</p></div>`;
   return a&&b&&a.d===b.d?sec('hlBoth',a):sec('hlWeek',a)+sec('hlTwo',b)})()}</div>`}  // the same day twice is shown once (2026-11-29)

/* Onboarding: four short cards on Today, first open only, before the three quick questions (four.js q3Due waits for
   S.onbSeen). Next and Skip always visible; one card at a time; position is spoken, not drawn. Skip or Start sets
   S.onbSeen (this device only). The same text, plus "What it is not" and the sources, stays under the gear (pageAbout). */
let ONB=0;
const ONB_CARDS=[['onb1h','onb1'],['onb2h','onb2'],['onb3h',['onb3a','onb3b','onb3c','onb3d']],['onb4h','onb4']];
const ONB_DOT=['var(--ovrin)','var(--flare)','var(--flare)','var(--sky)'];  // the tab-bar colours: Today, Ready, Check, Map
const onbLang=()=>ONB_DONE[S.lang]?'':' lang="en"';
function onbBody(i){const b=ONB_CARDS[i][1];
 return Array.isArray(b)?`<ul>${b.map((k,j)=>`<li><span class="dot" style="background:${ONB_DOT[j]}" aria-hidden="true"></span><span>${t(k)}</span></li>`).join('')}</ul>`:`<p>${t(b)}</p>`}
function onbCard(){if(S.onbSeen)return '';const i=Math.min(3,ONB);
 return `<section class="card onb" id="onb" aria-labelledby="onb-h onb-pos"${onbLang()}>
  <h2 id="onb-h" tabindex="-1">${t(ONB_CARDS[i][0])}</h2><span class="sr" id="onb-pos">${t('onbPos',{n:i+1})}</span>
  ${onbBody(i)}
  <div class="row onbrow">${i<3?`<button class="btn" id="onbNext">${t('onbNext')}</button>`:`<button class="btn primary" id="onbStart">${t('onbStart')}</button>`}<button class="linkbtn" id="onbSkip">${t('onbSkip')}</button></div></section>`}
const BE_A='<a href="https://www.be-alert.be/" target="_blank" rel="noopener">BE-Alert</a>';
const SRC_YG='<a href="https://yougov.com/articles/54902-emergency-kits-in-belgium-high-awareness-low-action" target="_blank" rel="noopener">YouGov Belgium</a>';
const SRC_EB='<a href="https://civil-protection-humanitarian-aid.ec.europa.eu/news-stories/news/europeans-believe-they-need-more-information-prepare-emergencies-recent-eurobarometer-survey-shows-2024-09-30_en" target="_blank" rel="noopener">Eurobarometer, European Commission (DG ECHO)</a>';
function pageAbout(){
 return header()+`<button class="linkbtn kback" id="aboutBack">‹ ${t('settings')}</button>
 <div class="stack"${onbLang()}><h1>${t('onbAbout')}</h1></div>
 ${ONB_CARDS.map((c,i)=>`<section class="card onb"${onbLang()}><h2>${t(c[0])}</h2>${onbBody(i)}</section>`).join('')}
 <section class="card onb"${onbLang()}><h2>${t('onbNotH')}</h2><ul class="plain"><li>${t('onbNot1',{be:BE_A})}</li><li>${t('onbNot2')}</li><li>${t('onbNot3')}</li></ul></section>
 ${installAbout()}
 <p class="note"><a href="status.html" target="_blank" rel="noopener">${t('onbStatus')}</a></p>
 <p class="note"${onbLang()}>${t('onbSrc',{yg:SRC_YG,eb:SRC_EB})}</p>`}
const focusEl=el=>{if(el){el.tabIndex=el.tabIndex<0?-1:el.tabIndex;el.focus()}};

/* Is this real? Pure function on the pasted text; returns the key of the answer. Nothing is stored or sent. */
let REAL='',REALSYS='';
const SENT_SIG=/--\s*sentinel sig [0-9a-f]{16}\s*$/i;
const BE_NUM=/(^|\D)(1789|0?477\s?77\s?77\s?55|\+32\s?477\s?77\s?77\s?55)(\D|$)/;
function realCheck(x){x=String(x||'').slice(0,4000).trim();if(!x)return 'rlEmpty';
 if(SENT_SIG.test(x))return 'rlSent';
 if(/be-?alert/i.test(x))return BE_NUM.test(x)?'rlBeOk':'rlBeAsk';
 const o=/\b(nl|fr|lu|de)-?alert\b|\b(nina)\b/i.exec(x);if(o){REALSYS=o[1]?o[1].toUpperCase():'DE';return 'rlOther'}
 return 'rlNo'}
function realCard(){return `<div class="card" id="real"><span class="lbl">${t('rlTitle')}</span><p class="muted" style="font-size:14px">${t('rlIntro')}</p>
 <div class="field" style="flex-direction:column;align-items:stretch"><label for="realTx">${t('rlLabel')}</label><textarea id="realTx" rows="3" maxlength="4000" style="font-size:16px;min-height:72px"></textarea></div>
 <div><button class="btn" id="realGo">${t('rlGo')}</button></div><p id="realOut" role="status" aria-live="polite">${REAL?realText(REAL):''}</p>
 <p>${t('alertIs',{c:esc(cName()),n:alertLink()})}</p>
 <p class="muted" style="font-size:14px">${t('rlDown')} ${downFor().map(([u,n])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(' · ')}</p></div>`}
/* Downdetector by country (the owner 2026-11-19: "Down detector as a source"). Linked, not read: its pages sit behind a
   bot check (HTTP 403 challenge, 2026-11-29) and downdetector.be redirects to allestoringen.be. */
const DOWN=[['https://allestoringen.be/','allestoringen.be','BE'],['https://allestoringen.nl/','allestoringen.nl','NL'],['https://downdetector.fr/','downdetector.fr','FR'],['https://allestoerungen.de/','allestoerungen.de','DE']];
/* The reader's own country first; Luxembourg has no site of its own, so it keeps the order. */
const downFor=()=>[...DOWN].sort((a,b)=>(b[2]===S.country)-(a[2]===S.country));
/* rlOther links the official site of the system the message names (NL-, FR-, LU- or DE-Alert, or NINA). */
const realText=k=>k==='rlOther'?t('rlOther',{n:alertLink(REALSYS||S.country)}):esc(t(k));

function guideClick(b){
 if(b.id==='onbNext'){ONB=Math.min(3,ONB+1);render();focusEl(document.getElementById('onb-h'));return true}
 if(b.id==='onbSkip'){S.onbSeen=1;S.q3skip=1;ONB=0;save();render();const f=document.querySelector('h1');if(f){f.tabIndex=-1;f.focus()}return true}
 if(b.id==='onbStart'){S.onbSeen=1;ONB=0;save();render();focusEl(document.getElementById('q3c-today'));return true}
 if(b.id==='aboutGo'){go('about');const f=document.querySelector('h1');if(f){f.tabIndex=-1;f.focus()}return true}
 if(b.id==='aboutBack'){go('home');focusEl(document.getElementById('aboutGo'));return true}
 if(b.id==='realGo'){const x=document.getElementById('realTx');REAL=realCheck(x&&x.value);const o=document.getElementById('realOut');if(o)o.innerHTML=realText(REAL);return true}
 return false}
