/* Kit tab: categories with a crisis filter, a household plan and the shopping list by week.
   Approved outline: docs/audit/2026-11-26-phone-outline.md; design: docs/design/kit-tab.html.
   Loaded before the main script; everything here is used at call time, after the main script has defined
   T, S, ITEMS, t(), tr() and the helpers. Text in EN, NL, FR. Plan answers stay on this device. */

/* ---------- categories and which crisis each item matters for ---------- */
const KCAT=[
 {id:'water',n:['Water','Water','Eau']},
 {id:'food',n:['Food','Eten','Nourriture']},
 {id:'light',n:['Light, heat and power','Licht, warmte en stroom','Lumière, chaleur et énergie']},
 {id:'info',n:['Information','Informatie','Information']},
 {id:'health',n:['Health and hygiene','Gezondheid en hygiëne','Santé et hygiène']},
 {id:'money',n:['Money and papers','Geld en papieren','Argent et papiers']},
 {id:'people',n:['People and animals','Mensen en dieren','Personnes et animaux']},
 {id:'plan',n:['Household plan','Huishoudplan','Plan du foyer']},
 {id:'leave',n:['Leave home','Vertrekken','Quitter la maison']}];
const KOF={ /* item id → category */
 water1:'water',bleach:'water',jerry:'water',filter:'water',water2:'water',rain:'water',bleach2:'water',
 food1:'food',food2:'food',food3:'food',food4:'food',stove:'food',cold:'food',gas2:'food',gas3:'food',
 lamp:'light',co:'light',smoke:'light',fire:'light',bag:'light',wool:'light',batt:'light',pb1:'light',pb2:'light',wifiups:'light',solar:'light',
 bealert:'info',radio:'info',maps:'info',map:'info',dns:'info',
 iodine:'health',medres:'health',aid:'health',pharm:'health',toilet:'health',toilet2:'health',hyg:'health',cooler:'health',devbat:'health',
 cash:'money',pay2:'money',docs:'money',
 pet1:'people',pet2:'people',pet3:'people',pet4:'people',petaid:'people',bowls:'people',coats:'people',catkit:'people',toys:'people',kidkit:'people',baby1:'people',key:'people',morale:'people',
 grab:'leave',pack:'leave',host:'leave'};
const KSC=[['all',['All','Alles','Tout']],['power',['Power cut','Stroompanne','Panne de courant']],['net',['Internet down','Internet plat','Internet coupé']],
 ['leave',['Leave home','Vertrekken','Partir']],['nuclear',['Nuclear','Nucleair','Nucléaire']],['weather',['Weather','Weer','Météo']]];
const KCS={water:['power','weather','nuclear'],food:['power','weather','nuclear'],light:['power','weather'],info:['power','net','leave','nuclear','weather'],
 health:['power','leave','nuclear','weather'],money:['power','net','leave'],people:['power','net','leave','nuclear','weather'],plan:['power','net','leave','nuclear','weather'],leave:['leave','weather']};
const KIS={iodine:['nuclear'],dns:['net'],maps:['net','leave'],map:['net','leave'],co:['power'],fire:['power'],solar:['power','net'],pb1:['power','net','leave'],pb2:['power','net','leave'],
 wifiups:['power'],rain:['power','weather'],cash:['power','net','leave'],pay2:['net','power'],docs:['leave','net'],stove:['power','weather'],cold:['power','weather']};
const kScen=i=>KIS[i.id]||KCS[KOF[i.id]]||[];

/* ---------- new and corrected items (sources: Crisis Centre 1 Oct 2026; docs/audit/2026-11-26-*.md) ---------- */
const KIT_NEW=[
 {id:'dns',w:1,n:['Set two DNS services from different providers','Stel twee DNS-diensten van verschillende aanbieders in','Réglez deux services DNS de fournisseurs différents'],
  y:['If one stops working or leaves the country, the other still opens websites. It adds privacy and resilience; it does not get around a court-ordered block, and is not meant to.',
     'Als er één stopt of het land verlaat, opent de andere nog websites. Het geeft privacy en veerkracht; het omzeilt geen blokkering die een rechter oplegde, en dat is ook niet de bedoeling.',
     'Si l’un s’arrête ou quitte le pays, l’autre ouvre encore les sites. Cela apporte confidentialité et résilience ; cela ne contourne pas un blocage ordonné par un juge, et ce n’est pas le but.'],c:()=>0},
 {id:'docs',w:4,n:['Paper copies of ID, insurance and pet passports','Papieren kopieën van identiteitskaart, verzekering en dierenpaspoorten','Copies papier de l’identité, de l’assurance et des passeports des animaux'],
  y:['In the grab-bag, in a plastic sleeve. Works when phones and websites do not.','In de vluchttas, in een plastic hoesje. Werkt als telefoons en websites het niet doen.','Dans le sac d’évacuation, sous pochette plastique. Fonctionne quand téléphones et sites ne marchent pas.'],c:()=>0},
 {id:'pay2',w:7,n:['A second way to pay','Een tweede manier om te betalen','Un deuxième moyen de paiement'],
  y:['Another card or a banking app. A card network outage can last hours (Belgium, 7 Nov 2025).','Een andere kaart of een bankapp. Een storing van het kaartnetwerk kan uren duren (België, 7 nov. 2025).','Une autre carte ou une application bancaire. Une panne du réseau de cartes peut durer des heures (Belgique, 7 nov. 2025).'],c:()=>0}];;
const KIT_FIX={
 bealert:{n:['Register at be-alert.be and save the real BE-Alert numbers','Schrijf je in op be-alert.be en bewaar de echte BE-Alert-nummers','Inscrivez-vous sur be-alert.be et enregistrez les vrais numéros BE-Alert'],
  y:['Real BE-Alert texts and calls come only from 1789 or 0477 77 77 55. Anything else claiming to be BE-Alert is fake.','Echte BE-Alert-sms’en en -oproepen komen alleen van 1789 of 0477 77 77 55. Al het andere dat zich BE-Alert noemt, is vals.','Les vrais SMS et appels BE-Alert viennent uniquement du 1789 ou du 0477 77 77 55. Tout autre message qui se dit BE-Alert est faux.']},
 radio:{n:['Battery or wind-up radio, FM and DAB+ (digital)','Radio op batterijen of opwindbaar, FM en DAB+ (digitaal)','Radio à piles ou à manivelle, FM et DAB+ (numérique)'],
  y:['Official information when phones and the internet are down. DAB+ reaches over 95% of Belgians.','Officiële informatie als telefoon en internet uitvallen. DAB+ bereikt meer dan 95% van de Belgen.','L’information officielle quand téléphone et internet tombent. Le DAB+ atteint plus de 95 % des Belges.']}};
const KHOW={
 bealert:[['Save 1789 as “BE-Alert”.','Bewaar 1789 als “BE-Alert”.','Enregistrez le 1789 comme « BE-Alert ».'],['Save 0477 77 77 55 as “BE-Alert”.','Bewaar 0477 77 77 55 als “BE-Alert”.','Enregistrez le 0477 77 77 55 comme « BE-Alert ».'],
  ['Register your address at be-alert.be (free).','Registreer je adres op be-alert.be (gratis).','Enregistrez votre adresse sur be-alert.be (gratuit).']],
 radio:[['Buy one that does both FM and DAB+.','Koop er een die FM én DAB+ ontvangt.','Achetez-en une qui capte le FM et le DAB+.'],['Store it with spare batteries.','Bewaar hem met reservebatterijen.','Rangez-la avec des piles de rechange.'],
  ['Listen to the public broadcaster once a month.','Luister één keer per maand naar de openbare omroep.','Écoutez le service public une fois par mois.']],
 dns:[['In your router or phone, enter two DNS services run by different organisations.','Vul in je router of telefoon twee DNS-diensten in van verschillende organisaties.','Dans votre box ou téléphone, indiquez deux services DNS gérés par des organisations différentes.'],
  ['Follow more than one news source, including the public broadcasters, in two languages.','Volg meer dan één nieuwsbron, ook de openbare omroepen, in twee talen.','Suivez plusieurs sources d’information, dont les services publics, en deux langues.'],
  ['Keep the radio as the fallback.','Houd de radio als reserve.','Gardez la radio en secours.']]};
function kitSetup(){for(const i of KIT_NEW)if(!ITEMS.some(x=>x.id===i.id)){i.k='goods';ITEMS.push(i)}
 for(const id in KIT_FIX){const it=ITEMS.find(x=>x.id===id);if(it)Object.assign(it,KIT_FIX[id])}}

/* ---------- text ---------- */
const KIT_T={
 kYour:['Your kit','Je pakket','Votre kit'],
 kReady:['Ready for {d} days on your weakest line ({x}).','Klaar voor {d} dagen op je zwakste lijn ({x}).','Prêt pour {d} jours sur votre ligne la plus faible ({x}).'],
 kGoal:['Next goal: {n} days.','Volgend doel: {n} dagen.','Prochain objectif : {n} jours.'],
 kWeek:['This week: {x}','Deze week: {x}','Cette semaine : {x}'],
 kShowWeek:['Show this week’s list','Toon de lijst van deze week','Voir la liste de la semaine'],
 kFirst:['First, tell the app who lives with you. Two minutes, and every amount in the kit fits your household.','Vertel eerst wie er bij je woont. Twee minuten, en elke hoeveelheid in het pakket past bij je huishouden.','Dites d’abord qui vit avec vous. Deux minutes, et chaque quantité du kit correspond à votre foyer.'],
 kFirstBtn:['Set up my household','Mijn huishouden instellen','Configurer mon foyer'],
 kFor:['Show for','Toon voor','Afficher pour'],
 kOf:['{a} of {b}','{a} van {b}','{a} sur {b}'],
 kSteps:['{a} of 4 steps','{a} van 4 stappen','{a} étapes sur 4'],
 kList:['Shopping list: what to buy and when','Boodschappenlijst: wat en wanneer','Liste d’achats : quoi et quand'],
 kBack:['‹ Back to kit','‹ Terug naar pakket','‹ Retour au kit'],
 kForX:['For: {x}','Voor: {x}','Pour : {x}'],
 kMore:['{n} more for other situations ›','Nog {n} voor andere situaties ›','{n} de plus pour d’autres situations ›'],
 kHow:['Show me how','Toon hoe','Montrez-moi comment'],
 kNone:['Nothing in this group applies to your household right now.','Niets in deze groep geldt nu voor je huishouden.','Rien dans ce groupe ne concerne votre foyer pour l’instant.'],
 kRule:['Shelter first. Leave only when the authorities tell you to.','Eerst schuilen. Vertrek alleen als de overheid het zegt.','D’abord se mettre à l’abri. Ne partez que si les autorités le demandent.'],
 kRuleD:['Go inside, shut doors and windows, and follow BE-Alert, radio and TV.','Ga naar binnen, sluit deuren en ramen, en volg BE-Alert, radio en tv.','Rentrez, fermez portes et fenêtres, et suivez BE-Alert, la radio et la télévision.'],
 kRuleS:['Belgian Crisis Centre: “Never evacuate on your own initiative in an emergency situation in your area.”','Nationaal Crisiscentrum: “Evacueer nooit op eigen initiatief bij een noodsituatie in je buurt.”','Centre de crise national : « N’évacuez jamais de votre propre initiative en cas d’urgence dans votre région. »'],
 kListD:['Same items, two ways to see them. Tick one and it is ticked in both.','Dezelfde spullen, twee manieren om ze te zien. Vink er één af en het staat in beide afgevinkt.','Les mêmes articles, vus de deux façons. Cochez-en un et il l’est dans les deux.'],
 kPlanQ1:['Where do you meet, and where can you go?','Waar spreek je af, en waar kan je heen?','Où vous retrouver, et où aller ?'],
 kPlanD1:['If phones are down, everyone goes to an agreed place. Ask a host outside the area in advance, and only note their first name and town.','Als de telefoons plat liggen, gaat iedereen naar een afgesproken plek. Vraag vooraf iemand buiten de buurt om je op te vangen.','Si les téléphones ne marchent plus, chacun va à un lieu convenu. Demandez à l’avance à quelqu’un hors de la zone de vous accueillir.'],
 kM1:['Meeting point near home','Verzamelpunt dicht bij huis','Point de rendez-vous près de chez vous'],
 kM1p:['e.g. the bakery on the corner','bv. de bakker op de hoek','p. ex. la boulangerie du coin'],
 kM2:['Meeting point outside the neighbourhood','Verzamelpunt buiten de buurt','Point de rendez-vous hors du quartier'],
 kM2p:['e.g. a square in the next town','bv. een plein in de buurgemeente','p. ex. une place de la commune voisine'],
 kHost:['Host outside the area','Opvang buiten de buurt','Hébergement hors de la zone'],
 kHostp:['First name and town only','Alleen voornaam en gemeente','Prénom et commune seulement'],
 kPlanS1:['Crisis Centre: “Ask them in advance if they are willing to accommodate you in an emergency.”','Crisiscentrum: “Vraag hen vooraf of ze bereid zijn je in een noodsituatie op te vangen.”','Centre de crise : « Demandez-leur à l’avance s’ils sont prêts à vous accueillir en cas d’urgence. »'],
 kPlanQ2:['Who checks on whom?','Wie kijkt naar wie om?','Qui prend des nouvelles de qui ?'],
 kPlanD2:['Decide now, while phones work.','Spreek het nu af, zolang de telefoons werken.','Décidez-le maintenant, tant que les téléphones marchent.'],
 kMe:['I check on','Ik kijk naar','Je prends des nouvelles de'],
 kThem:['Checks on me','Kijkt naar mij','Prend de mes nouvelles'],
 kName:['First name','Voornaam','Prénom'],
 kPlanQ3:['The animals','De dieren','Les animaux'],
 kPlanD3:['Who takes them if you are not home? Lead, food and bowls by the door.','Wie neemt ze mee als je niet thuis bent? Leiband, voer en bakjes bij de deur.','Qui les prend si vous n’êtes pas là ? Laisse, nourriture et gamelles près de la porte.'],
 kPets:['Who takes the animals','Wie neemt de dieren mee','Qui prend les animaux'],
 kPlanQ4:['Save the real BE-Alert numbers','Bewaar de echte BE-Alert-nummers','Enregistrez les vrais numéros BE-Alert'],
 kPlanD4:['Real alerts come only from 1789 or 0477 77 77 55.','Echte meldingen komen alleen van 1789 of 0477 77 77 55.','Les vraies alertes viennent uniquement du 1789 ou du 0477 77 77 55.'],
 kDevice:['Kept on this device only.','Alleen op dit toestel bewaard.','Conservé sur cet appareil uniquement.'],
 kOnMap:['Put these places on the Map to see how far they are on foot.','Zet deze plekken op de Kaart om te zien hoe ver ze te voet zijn.','Placez ces lieux sur la Carte pour voir la distance à pied.'],
 kOpenMap:['Open the Map','Open de Kaart','Ouvrir la Carte'],
 st_p1:['Heading to meeting point 1','Onderweg naar verzamelpunt 1','En route vers le point de rendez-vous 1'],
 st_p2:['Heading to meeting point 2','Onderweg naar verzamelpunt 2','En route vers le point de rendez-vous 2'],
 p2d:['Kit list, ticks, household set-up and your agreed meeting places, for people who have your household code. Encrypted on your device before it leaves. Your live position is never shared.','Pakketlijst, vinkjes, samenstelling van het huishouden en jullie afgesproken verzamelplekken, voor mensen die jouw huishoudcode hebben. Versleuteld op je toestel voor het vertrekt. Je live positie wordt nooit gedeeld.','Liste, coches, composition du foyer et vos lieux de rendez-vous convenus, pour les personnes qui ont votre code de foyer. Chiffré sur votre appareil avant de partir. Votre position en direct n’est jamais partagée.'],
 shHouseD:['People in your home share one kit list, the household set-up and the agreed meeting places. Needs, medicine items, cash and anyone’s live position stay on each device.','Mensen in jouw woning delen één pakketlijst, de samenstelling van het huishouden en de afgesproken verzamelplekken. Noden, medicijnitems, cash en ieders live positie blijven op elk toestel.','Les personnes de votre logement partagent une seule liste, la composition du foyer et les lieux de rendez-vous convenus. Besoins, médicaments, espèces et la position en direct de chacun restent sur chaque appareil.'],
 kCheckIn:['If phones are down: go to meeting point 1; if you cannot reach it, meeting point 2; if the area is evacuated, the host. Check in with the app when you can (OK, need help, heading to point 1 or 2).','Als de telefoons plat liggen: ga naar verzamelpunt 1; lukt dat niet, naar verzamelpunt 2; wordt de buurt geëvacueerd, naar de opvang. Meld je in de app zodra het kan (OK, hulp nodig, onderweg naar punt 1 of 2).','Si les téléphones ne marchent plus : allez au point de rendez-vous 1 ; si c’est impossible, au point 2 ; si la zone est évacuée, chez l’hôte. Signalez-vous dans l’application dès que possible (OK, besoin d’aide, en route vers le point 1 ou 2).'],
 mStay:['Stay or go?','Blijven of vertrekken?','Rester ou partir ?'],
 mLv0:['Sentinel: nothing to act on. Stay at home as usual.','Sentinel: niets te doen. Blijf gewoon thuis.','Sentinel : rien à faire. Restez chez vous comme d’habitude.'],
 mLv1:['Sentinel: watch. No reason to leave; check your kit calmly.','Sentinel: opletten. Geen reden om te vertrekken; kijk je pakket rustig na.','Sentinel : vigilance. Aucune raison de partir ; vérifiez calmement votre kit.'],
 mLv2:['Sentinel: warning. Prepare, but do not leave: pack the grab-bag and keep the radio on.','Sentinel: waarschuwing. Bereid je voor, maar vertrek niet: maak de vluchttas klaar en laat de radio aan.','Sentinel : alerte. Préparez-vous, mais ne partez pas : préparez le sac d’évacuation et gardez la radio allumée.'],
 mLv3:['Sentinel: critical. Follow BE-Alert, radio and TV. Leave only if they tell you to; then go to your meeting point or host, often on foot.','Sentinel: kritiek. Volg BE-Alert, radio en tv. Vertrek alleen als zij het zeggen; ga dan naar je verzamelpunt of opvang, vaak te voet.','Sentinel : critique. Suivez BE-Alert, la radio et la télévision. Ne partez que s’ils le demandent ; allez alors à votre point de rendez-vous ou chez votre hôte, souvent à pied.'],
 mShelter:['To shelter: go into the nearest building, close doors and windows, switch off ventilation, and follow BE-Alert, radio and TV. It lasts from a few hours to at most 24.','Schuilen: ga het dichtste gebouw binnen, sluit deuren en ramen, zet ventilatie uit en volg BE-Alert, radio en tv. Het duurt enkele uren tot maximaal 24 uur.','Se mettre à l’abri : entrez dans le bâtiment le plus proche, fermez portes et fenêtres, coupez la ventilation et suivez BE-Alert, la radio et la télévision. Cela dure de quelques heures à 24 heures maximum.'],
 mSrc:['Source: Belgian Crisis Centre, pages “Evacuate” and “Seeking shelter”.','Bron: Nationaal Crisiscentrum, pagina’s “Evacueren” en “Schuilen”.','Source : Centre de crise national, pages « Évacuer » et « Se mettre à l’abri ».'],
 kNext:['Next','Volgende','Suivant'],
 kPrev:['‹ Previous step','‹ Vorige stap','‹ Étape précédente'],
 kLater:['Save and finish later','Bewaar en maak later af','Enregistrer et finir plus tard'],
 kDone:['Done','Klaar','Terminé'],
 kPrintPlan:['Print the kit and plan','Druk pakket en plan af','Imprimer le kit et le plan'],
 kStep:['Step {a} of 4','Stap {a} van 4','Étape {a} sur 4'],
 kPlanTitle:['Our household plan','Ons huishoudplan','Notre plan du foyer']
};
function kitText(){Object.assign(T,KIT_T)}

/* ---------- view state (not stored) ---------- */
let KV='home',KS='all';
const KMAP=['m1','m2','host'];                    // these three live in the Map's store (ovrin-map-v1), never copied here
const kPl=()=>window.OvrinEscape&&window.OvrinEscape.places;
const KP=()=>{S.plan=Object.assign({me:'',them:'',pets:'',step:0,done:0},S.plan||{});const api=kPl();
 if(api)for(const x of KMAP)if(x in S.plan){if(S.plan[x]&&!api.get()[x].label)api.label(x,S.plan[x]);delete S.plan[x]}
 return S.plan};
const kVal=x=>KMAP.includes(x)?(kPl()?kPl().get()[x].label:''):KP()[x];
const kItems=c=>allItems().filter(i=>KOF[i.id]===c);
const kShown=c=>kItems(c).filter(i=>KS==='all'||kScen(i).includes(KS));
const kPlanN=()=>{const p=KP();return [kVal('m1')&&kVal('m2')&&kVal('host'),p.me||p.them,hasPets()?p.pets:1,p.done].filter(Boolean).length};
const kGoal=d=>[7,14,21,30].find(n=>n>d)||30;

function kitHome(){const wk=weakest(),cw=curWeek(),left=wLeft(cw);
 const tiles=KCAT.map(c=>{const on=KS==='all'||KCS[c.id].includes(KS)&&(c.id==='plan'||kShown(c.id).length>0);
  let sub;if(c.id==='plan')sub=t('kSteps',{a:kPlanN()});else{const its=kItems(c.id);sub=t('kOf',{a:its.filter(i=>S.ticks[i.id]).length,b:its.length})}
  return `<button class="ktile${on?'':' dim'}" data-kv="${c.id}" id="kt-${c.id}"><span class="kn">${tr(c.n)}</span><span class="ks">${sub}</span></button>`}).join('');
 return `<div class="stack"><h1>${t('kYour')}</h1>
  <p><b>${t('kReady',{d:wk.d,x:t(wk.k).toLowerCase()})}</b> <span class="muted">${t('kGoal',{n:kGoal(wk.d)})}</span></p></div>
  ${S.ht?'':`<div class="card"><p>${t('kFirst')}</p><div><button class="btn" data-go="home">${t('kFirstBtn')}</button></div></div>`}
  <div class="khero"><b>${t('kWeek',{x:tr(WTITLE[cw])})}</b>${left.length?`<span>${t('left',{n:left.length,e:wCost(cw)})}</span>`:''}<button class="btn kdark" data-week="${cw}">${t('kShowWeek')}</button></div>
  ${setupCard()}
  ${dosCard()}
  <div class="stack" style="gap:8px"><span class="lbl" id="ks-l">${t('kFor')}</span><div class="kchips" role="group" aria-labelledby="ks-l">${KSC.map(([k,n])=>`<button class="kchip" data-ks="${k}" id="ks-${k}" aria-pressed="${KS===k}">${tr(n)}</button>`).join('')}</div></div>
  <div class="kgrid">${tiles}</div>
  <button class="btn kwide" data-kv="list" id="kv-list">${t('kList')}</button>
  <button class="btn kwide" data-kv="shop" id="kv-shop">${t('shBtn')}</button>
  <div class="stack"><div class="row"><button class="btn" id="printBtn">${t('print')}</button><button class="btn" id="resetBtn">${t('reset')}</button></div><p class="muted" style="font-size:14px" role="status">${printMsg?esc(printMsg)+' ':''}${t('printHint')}</p></div>`}

function kRow(i){const tk=S.ticks[i.id],c=cost(i),how=KHOW[i.id];
 return `<div class="item ${tk?'ticked':''}"><div class="row between" style="align-items:flex-start;flex-wrap:nowrap"><span class="nm">${tr(i.n)}</span><span class="price">${c?'€'+c:t('free')}</span></div>${deName(i)}
  ${i.q?`<span class="num" style="color:var(--text)">${i.q()}</span>`:''}<span class="why">${tr(i.y)}</span>${buyLine(i)}
  ${how?`<details class="khow"><summary>${t('kHow')}</summary><ol>${how.map(s=>`<li>${tr(s)}</li>`).join('')}</ol></details>`:''}
  <div class="row"><button class="btn ${tk==='b'?'on':''}" data-tick="${i.id}" data-v="b" aria-pressed="${tk==='b'}">${c?t('bought'):t('doneBtn')}</button>${c?`<button class="btn ${tk==='h'?'on':''}" data-tick="${i.id}" data-v="h" aria-pressed="${tk==='h'}">${t('have')}</button>`:''}</div></div>`}

function kitCat(id){const c=KCAT.find(x=>x.id===id),its=kShown(id),hid=kItems(id).length-its.length,sc=KSC.find(x=>x[0]===KS);
 return `<button class="linkbtn kback" data-kv="home" id="kback">${t('kBack')}</button><h2>${tr(c.n)}</h2>
  ${KS!=='all'?`<span class="lbl">${t('kForX',{x:tr(sc[1])})}</span>`:''}
  ${id==='light'?lightCards():''}
  ${id==='leave'?`<div class="krule"><b>${t('kRule')}</b><p class="muted">${t('kRuleD')}</p><p class="ksrc">${t('kRuleS')}</p></div>${leaveNowHtml()}${leaveElseHtml()}`:''}
  <div class="card">${its.length?its.map(kRow).join(''):`<p class="muted">${t('kNone')}</p>`}</div>
  ${hid?`<button class="linkbtn" data-ks="all" id="kmore">${t('kMore',{n:hid})}</button>`:''}`}

function kitList(){let g='';for(let w=1;w<=13;w++){if(TIER[w])g+=`<span class="lbl tierlbl">${t('tier',{n:TIER[w]})}</span>`;g+=weekTile(w)}
 return `<button class="linkbtn kback" data-kv="home" id="kback">${t('kBack')}</button><h2>${t('kList').split(':')[0]}</h2><p class="muted">${t('kListD')}</p>
  <div class="card"><span class="lbl">${t('autonomy')}</span>${meterHtml()}<p class="muted" style="font-size:14px">${t('target')}</p></div>
  <div class="weeks">${g}</div><p class="muted" style="font-size:14px">${priceNote()}</p>`}

function kField(k,l,ph){return `<div class="field kfield"><label for="pl-${k}">${t(l)}</label><input type="text" id="pl-${k}" data-pln="${k}" maxlength="60" autocomplete="off" placeholder="${esc(t(ph))}" value="${esc(kVal(k))}"></div>`}
function kitPlan(){const p=KP(),i=Math.min(3,p.step);let body;
 if(i===0)body=`<h2>${t('kPlanQ1')}</h2><p class="muted">${t('kPlanD1')}</p>${kField('m1','kM1','kM1p')}${kField('m2','kM2','kM2p')}${kField('host','kHost','kHostp')}<p class="ksrc">${t('kPlanS1')}</p><p class="muted">${t('kOnMap')}</p><div><button class="btn" data-go="map" id="pl-map">${t('kOpenMap')}</button></div>`;
 else if(i===1)body=`<h2>${t('kPlanQ2')}</h2><p class="muted">${t('kPlanD2')}</p>${kField('me','kMe','kName')}${kField('them','kThem','kName')}`;
 else if(i===2)body=`<h2>${t('kPlanQ3')}</h2><p class="muted">${t('kPlanD3')}</p>${kField('pets','kPets','kName')}`;
 else body=`<h2>${t('kPlanQ4')}</h2><p class="muted">${t('kPlanD4')}</p><ol class="kol">${KHOW.bealert.map(s=>`<li>${tr(s)}</li>`).join('')}</ol><p><b>${t('sixMonths')}</b></p>`;
 return `<button class="linkbtn kback" data-kv="home" id="kback">${t('kBack')}</button>
  <div class="kdots" role="img" aria-label="${t('kStep',{a:i+1})}">${[0,1,2,3].map(k=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
  ${body}<p class="muted" style="font-size:14px">${t('kDevice')}</p>
  <div class="stack" style="gap:8px">${i<3?`<button class="btn primary kwide" data-pstep="1" id="pl-next">${t('kNext')}</button><button class="btn kwide" data-kv="home" id="pl-later">${t('kLater')}</button>`
   :`<button class="btn primary kwide" data-pdone="1" id="pl-done">${t('kDone')}</button><button class="btn kwide" id="printBtn">${t('kPrintPlan')}</button>`}
  ${i>0?`<button class="linkbtn" data-pstep="-1" id="pl-prev">${t('kPrev')}</button>`:''}</div>`}

function kitPage(){document.body.classList.toggle('kflow',KV==='plan');const v=KV==='home'?kitHome():KV==='list'?kitList():KV==='plan'?kitPlan():KV==='setup'?setupView():KV==='dos'?dosView():KV==='shop'?shopView():KV==='bkit'?bkitView():KV==='warm'?warmView():KV==='first'?firstView():kitCat(KV);return header()+v}
function mapStay(lv){lv=Math.max(0,Math.min(3,lv|0));
 return `<div class="krule"><span class="lbl">${t('mStay')}</span><b>${t('kRule')}</b><p>${stale()?t('lastKnown')+': ':''}${t('mLv'+lv)}</p><p class="muted">${t('mShelter')}</p><p class="ksrc">${t('mSrc')}</p></div>`}
function kitPrintPlan(){const p=KP(),raw=kPl()?kPl().raw().p:{},pos=k=>{const x=raw[k];return x&&x[0]!=null?` (${x[0].toFixed(3)}, ${x[1].toFixed(3)})`:''};
 const rows=[['kM1',kVal('m1'),pos('m1')],['kM2',kVal('m2'),pos('m2')],['kHost',kVal('host'),pos('host')],['kMe',p.me,''],['kThem',p.them,''],['kPets',p.pets,'']].filter(r=>r[1]||r[2]);
 return `<div class="ph"><h2>${t('kPlanTitle')}</h2>${rows.map(r=>`<p>${t(r[0])}: ${esc(r[1]||'')}${r[2]}</p>`).join('')}<p>${t('kCheckIn')}</p><p>${t('kPlanD4')}</p></div>`}

/* ---------- events (called from the main click/change handlers; return true when handled) ---------- */
function kitClick(b,d){
 if(d.kv){KV=d.kv;render();window.scrollTo(0,0);const f=$(KV==='home'?'kt-'+(kitClick.last||'water'):'kback');if(KV!=='home'&&!['bkit','warm','first'].includes(KV))kitClick.last=KV;if(f)f.focus();return true}
 if(d.ks){KS=d.ks;render(true);const f=$('ks-'+KS)||$(KV==='home'?'kt-water':'kback');if(f)f.focus();return true}
 if(d.pstep){const p=KP();p.step=Math.max(0,Math.min(3,p.step+ +d.pstep));save();render();window.scrollTo(0,0);const f=$('kback');if(f)f.focus();return true}
 if(d.pdone){const p=KP();p.done=Date.now();p.step=0;save();KV='home';render();const f=$('kt-plan');if(f)f.focus();return true}
 return false}
function kitChange(el,d){if(!d.pln)return false;const v=el.value.trim().slice(0,60);if(KMAP.includes(d.pln)){if(kPl())kPl().label(d.pln,v)}else{KP()[d.pln]=v;save()}return true}
