/* Where to buy, the winter blackout kit, staying warm and the first hour of a power cut: the "Crisis Preparedness
   Checklist" (claude.ai doc, 16-30 Nov 2026) merged into the Kit tab. the owner 1 Dec 2026: "its not ledger!!",
   "both must be considered" (the Checklist and the Kit Tracker; the Kit Tracker was already the weekly plan) and,
   on the phone outline docs/design/kit-checklist-merge-outline.md, "Approve, build it".
   Rules from that outline:
   - One checked example per item: shop, price, the date it was read on the shop page, one plain link. "Any similar
     item does the job." No affiliate links, no tracking parameters, no required brand.
   - After 30 days a price is shown greyed with "may have changed"; the link stays.
   - Prices: docs/survival-kit/prices-2026-12-01.json (each shop page opened on 1 Dec 2026).
   - No household details from the Checklist (town, devices, pet names).
   - Page C keeps only steps an official page supports (fetched 1 Dec 2026): Denk vooruit "no power", Fluvius "geen
     stroom, wat nu", Ready.gov "power outages", Liander "tips", Vlaanderen.be "elektriciteitsschaarste", 112.be,
     Antigifcentrum. "Leave one lamp on" and "an evening log" had no source and were left out.
   Kit lists added from pages A and B live in S.shop.bk, first-hour ticks in S.fh: this phone only (payload() reads
   neither). Loaded after shop.js and before app.js; uses the app's T, t(), tr(), esc(), S, save(), render(), $(),
   allItems(), KV, shopState(), shEur() and SHMSG at call time. */

const BUY_D='2026-12-01';
/* id: n [en,nl,fr], de (German shop name), s shop, d date read if not BUY_D, c cents, u link; g core = page A, item = kit items only; w = page B */
const OFFERS={
 station:{g:'core',s:'MediaMarkt',c:19999,u:'https://www.mediamarkt.be/nl/product/_anker-solix-solix-c300x-dc-288wh-2188391.html',
  n:['Power station, 288 Wh, with a light (Anker SOLIX C300 DC)','Powerstation, 288 Wh, met lamp (Anker SOLIX C300 DC)','Station d’énergie, 288 Wh, avec lampe (Anker SOLIX C300 DC)'],de:'Powerstation 288 Wh'},
 panel:{g:'core',s:'bol',c:9999,u:'https://www.bol.com/be/nl/p/vevor-opvouwbaar-zonnepaneel-100w-draagbare-zonneoplader-met-24-hoog-rendement-monokristallijne-zonnemodule-met-mc4-uitgang-usb-a-type-c-en-dc-poorten-ip65-voor-powerstations-kamperen-en-wandelen/9300000269614381/',
  n:['Folding solar panel, 100 W (VEVOR)','Opvouwbaar zonnepaneel, 100 W (VEVOR)','Panneau solaire pliable, 100 W (VEVOR)'],de:'Faltbares Solarpanel 100 W'},
 vestpb:{g:'core',w:1,s:'Action',c:995,u:'https://www.action.com/nl-be/p/3213027/philips-powerbank/',
  n:['Power bank, 10,000 mAh, for a heated vest (Philips)','Powerbank, 10.000 mAh, voor een verwarmd vest (Philips)','Batterie externe, 10 000 mAh, pour un gilet chauffant (Philips)'],de:'Powerbank 10.000 mAh'},
 bottle:{g:'core',w:1,s:'Action',c:395,u:'https://www.action.com/nl-be/p/3208209/betty-s-warmwaterkruik/',
  n:['Hot water bottle, 2 L','Warmwaterkruik, 2 L','Bouillotte, 2 L'],de:'Wärmflasche 2 L'},
 warmers:{g:'core',w:1,s:'Action',c:99,u:'https://www.action.com/nl-be/p/3003086/thermofect-handwarmers/',
  n:['Hand warmers, 4 pieces','Handwarmers, 4 stuks','Chauffe-mains, 4 pièces'],de:'Handwärmer, 4 Stück'},
 torch:{g:'core',s:'Action',c:695,u:'https://www.action.com/nl-be/p/3216833/solar-zaklamp/',
  n:['Solar torch, 500 lm, also charges by USB-C','Zaklamp op zonne-energie, 500 lm, ook via USB-C','Lampe solaire, 500 lm, recharge aussi par USB-C'],de:'Solar-Taschenlampe 500 lm'},
 stove:{g:'core',s:'bol',c:3199,u:'https://www.bol.com/be/nl/p/hikemeister-camping-kooktoestel-1-pit-2500-kw-draagbaar-grijs-inclusief-8-gasbussen-met-nederlandse-beschrijving-en-ce-butaangas-gasstel-gasfornuis-gaspit-campingkooktoestel-gas-kookplaat-met-koffer/9300000153262104/',
  n:['Camping stove with 8 gas cans (Hikemeister)','Kampeervuurtje met 8 gasbusjes (Hikemeister)','Réchaud de camping avec 8 cartouches (Hikemeister)'],de:'Campingkocher mit 8 Gaskartuschen'},
 coal:{g:'core',s:'bol',c:1999,u:'https://www.bol.com/be/nl/p/elro-fc5003-koolmonoxidemelder-met-10-jarige-sensor-en-display-co-melder-voldoet-aan-europese-norm-en50291/9300000163585107/',
  n:['CO alarm, EN 50291, 10-year sensor (ELRO FC5003)','CO-melder, EN 50291, sensor 10 jaar (ELRO FC5003)','Détecteur de CO, EN 50291, capteur 10 ans (ELRO FC5003)'],de:'CO-Melder EN 50291'},
 radio:{g:'core',s:'bol',c:3549,u:'https://www.bol.com/be/nl/p/philips-sound-tar1609-draagbare-fm-am-radio-met-interne-oplaadbare-batterij-back-up-met-aaa-batterij-en-handslinger-zonne-energie-ingebouwde-led-lamp-en-zaklamp-als-noodradio-survival-radio-voor-kamperen-wandelen-en-stroomuitval/9300000193732235/',
  n:['FM radio with crank and solar (Philips TAR1609)','FM-radio met slinger en zonnepaneel (Philips TAR1609)','Radio FM à manivelle et solaire (Philips TAR1609)'],de:'UKW-Radio mit Kurbel und Solar'},
 draught:{g:'warm',w:1,s:'Action',c:149,u:'https://www.action.com/nl-be/p/3202385/siliconen-tochtstrip/',
  n:['Silicone draught strip, 5 m','Siliconen tochtstrip, 5 m','Joint anti-courant d’air en silicone, 5 m'],de:'Silikon-Dichtband 5 m'},
 ups:{g:'item',d:'2026-12-02',s:'bol',c:2500,u:'https://www.bol.com/be/nl/p/the-ups-factory-mini-ups-poe-tbv-modem-voor-alarminstallatie-doormelding-tevens-powerbank-usb-uitgang-8800-mah/9300000191137333/',
  n:['Mini UPS for a modem, 8,800 mAh (The UPS Factory)','Mini-UPS voor een modem, 8.800 mAh (The UPS Factory)','Mini-onduleur pour modem, 8 800 mAh (The UPS Factory)'],de:'Mini-USV für Modem, 8.800 mAh'},
 gas10:{g:'item',s:'bol',c:2479,u:'https://www.bol.com/be/nl/p/gasfles-butaan-gasbus-met-inhoud-van-227gram-10-stuks-in-de-verpakking/9300000139884992/',
  n:['Butane gas cans, 227 g, pack of 10','Butaangasbusjes, 227 g, pak van 10','Cartouches de butane, 227 g, lot de 10'],de:'Butan-Gaskartuschen 227 g, 10 Stück'},
 can10:{g:'item',s:'Gamma',c:1459,u:'https://www.gamma.be/nl/assortiment/carpoint-waterkan-met-kraan-10-liter/p/B212312',
  n:['Water can with tap, 10 L (Carpoint)','Waterkan met kraan, 10 L (Carpoint)','Bidon d’eau avec robinet, 10 L (Carpoint)'],de:'Wasserkanister mit Hahn 10 L'},
 aidkit:{g:'item',s:'bol',c:1299,u:'https://www.bol.com/be/nl/p/x/9300000179015861/',
  n:['First-aid kit, 41 pieces','EHBO-kit, 41 stuks','Trousse de secours, 41 pièces'],de:'Erste-Hilfe-Set, 41 Teile'},
 bucket:{g:'item',s:'bol',c:1299,u:'https://www.bol.com/be/nl/p/x/9300000043970042/',
  n:['Bucket with lid, 12 L','Emmer met deksel, 12 L','Seau avec couvercle, 12 L'],de:'Eimer mit Deckel 12 L'},
 blanket:{g:'item',s:'bol',c:2345,u:'https://www.bol.com/be/nl/p/x/9200000047746108/',
  n:['Fire blanket (Smartwares)','Blusdeken (Smartwares)','Couverture anti-feu (Smartwares)'],de:'Löschdecke'},
 headlamp:{g:'item',s:'Action',c:329,u:'https://www.action.com/nl-be/p/3224850/grundig-ledhoofdlamp/',
  n:['LED headlamp, 200 lm (Grundig)','Led-hoofdlamp, 200 lm (Grundig)','Lampe frontale LED, 200 lm (Grundig)'],de:'LED-Stirnlampe 200 lm'},
 smoke:{g:'item',s:'Action',c:495,u:'https://www.action.com/nl-be/p/3005625/smartwares-rookmelder/',
  n:['Smoke alarm (Smartwares)','Rookmelder (Smartwares)','Détecteur de fumée (Smartwares)'],de:'Rauchmelder'},
 filter:{g:'item',s:'bol',c:3490,u:'https://www.bol.com/be/nl/p/x/9300000127268051/',
  n:['Hollow-fibre water filter (LifeStraw Peak)','Holle-vezel waterfilter (LifeStraw Peak)','Filtre à eau à fibres creuses (LifeStraw Peak)'],de:'Hohlfaser-Wasserfilter'},
 wipes:{g:'item',s:'bol',c:1449,u:'https://www.bol.com/be/nl/p/x/9300000181297750/',
  n:['No-rinse wash gloves, 48 (Swash)','Washandjes zonder spoelen, 48 (Swash)','Gants de toilette sans rinçage, 48 (Swash)'],de:'Waschhandschuhe ohne Spülen, 48'}
};
/* Kit item -> [offer, how many of it the item needs]. Only where the checked example is the same kind of thing. */
const ITEM_OFFER={radio:['radio',1],co:['coal',1],stove:['stove',1],gas2:['gas10',1],gas3:['gas10',1],jerry:['can10',2],water2:['can10',2],
 aid:['aidkit',1],toilet:['bucket',1],fire:['blanket',1],lamp:['headlamp',1],smoke:['smoke',1],filter:['filter',1],hyg:['wipes',1],wifiups:['ups',1]};
const OFFER_ITEMS={};for(const k in ITEM_OFFER)(OFFER_ITEMS[ITEM_OFFER[k][0]]=OFFER_ITEMS[ITEM_OFFER[k][0]]||[]).push(k);

const BUY_T={
 bWhere:['Where to buy:','Waar kopen:','Où acheter :'],
 bOne:['one example we checked: {x}, {s}, {e} on {d}.','één voorbeeld dat we nakeken: {x}, {s}, {e} op {d}.','un exemple vérifié : {x}, {s}, {e} le {d}.'],
 bOld:['Checked on {d}; the price may have changed.','Nagekeken op {d}; de prijs kan veranderd zijn.','Vérifié le {d} ; le prix a pu changer.'],
 bOpen:['Open at {s} ›','Openen bij {s} ›','Ouvrir chez {s} ›'],
 bEach:['{n} needed.','{n} nodig.','{n} nécessaires.'],
 bkTitle:['Winter blackout kit','Pakket voor een stroompanne in de winter','Kit pour une panne de courant en hiver'],
 bkCard:['Optional, about {e}: stay warm, lit, fed and informed through a long winter power cut.','Optioneel, ongeveer {e}: warm, verlicht, gevoed en op de hoogte tijdens een lange stroompanne in de winter.','En option, environ {e} : rester au chaud, éclairé, nourri et informé pendant une longue panne en hiver.'],
 bkOpen:['See the winter kit','Bekijk het winterpakket','Voir le kit d’hiver'],
 bkIntro:['Warm, lit, fed and informed through a long winter power cut, for about {e}.','Warm, verlicht, gevoed en op de hoogte tijdens een lange stroompanne in de winter, voor ongeveer {e}.','Au chaud, éclairé, nourri et informé pendant une longue panne en hiver, pour environ {e}.'],
 bkAdd:['Add the kit to my list','Pakket op mijn lijst zetten','Ajouter le kit à ma liste'],
 bkAdded:['{n} items put on your Shop list. Items already in your weekly plan are listed there once.','{n} artikels op je winkellijst gezet. Wat al in je weekplan staat, staat er één keer.','{n} articles ajoutés à votre liste de courses. Ce qui est déjà dans votre plan hebdomadaire n’y figure qu’une fois.'],
 bkNine:['The nine items','De negen artikels','Les neuf articles'],
 wmItems:['Warmth items','Warmte-artikels','Articles chaleur'],
 bkWeekly:['also in your weekly plan','ook in je weekplan','aussi dans votre plan hebdomadaire'],
 bkTotal:['Total','Totaal','Total'],
 bkPower:['Power for one day in December','Stroom voor één dag in december','Énergie pour une journée en décembre'],
 bkUse:[['Phone, one charge','Telefoon, één keer opladen','Téléphone, une charge'],['Tablet, half a charge','Tablet, half opladen','Tablette, une demi-charge'],['Heated vest, 3 hours','Verwarmd vest, 3 uur','Gilet chauffant, 3 heures'],['Light, 4 hours','Licht, 4 uur','Lumière, 4 heures'],['Radio','Radio','Radio']],
 bkSun:['A 100 W panel outside, facing south, gives about 120 Wh a day in December in Belgium; behind glass much less. The full power station holds about four days of this budget.','Een paneel van 100 W buiten, op het zuiden, geeft in december in België ongeveer 120 Wh per dag; achter glas veel minder. De volle powerstation houdt dit budget ongeveer vier dagen vol.','Un panneau de 100 W dehors, orienté plein sud, donne environ 120 Wh par jour en décembre en Belgique ; derrière une vitre, beaucoup moins. La station pleine tient environ quatre jours de ce budget.'],
 bkBefore:['Before you order','Voor je bestelt','Avant de commander'],
 bkB:[['Cook on the gas stove outdoors only: a balcony or garden. With no outdoor space, choose cold meals.','Kook alleen buiten op het gasvuurtje: balkon of tuin. Zonder buitenruimte kies je koude maaltijden.','Cuisinez au gaz uniquement dehors : balcon ou jardin. Sans extérieur, choisissez des repas froids.'],
  ['Read the label on the back of the solar panel before you plug it in: its open-circuit voltage (Voc) must be under 28 V for this power station.','Lees het etiket achter op het zonnepaneel voor je het aansluit: de nullastspanning (Voc) moet onder 28 V blijven voor deze powerstation.','Lisez l’étiquette au dos du panneau avant de le brancher : sa tension à vide (Voc) doit rester sous 28 V pour cette station.'],
  ['The power station charges over USB-C; a laptop charger works.','De powerstation laadt via USB-C; een laptoplader werkt.','La station se recharge en USB-C ; un chargeur d’ordinateur portable convient.'],
  ['Eight gas cans cover about a month of careful cooking. A pack of 10 more: {e} ({s}).','Acht gasbusjes volstaan voor ongeveer een maand zuinig koken. Een pak van 10 extra: {e} ({s}).','Huit cartouches couvrent environ un mois de cuisine économe. Un lot de 10 en plus : {e} ({s}).']],
 bkLeft:['Checked and left out','Nagekeken en niet gekozen','Vérifié et écarté'],
 bkLeftD:['A larger power station that was out of stock; a USB heated shawl with poor reviews (1.5 of 5); a heavier panel without the right cable; anything with a mains plug or a large battery from marketplace listings that could not be checked.','Een grotere powerstation die niet op voorraad was; een USB-verwarmde sjaal met slechte reviews (1,5 op 5); een zwaarder paneel zonder de juiste kabel; alles met een stekker of een grote batterij van marktplaatsen waarvan de advertentie niet na te kijken was.','Une station plus grande en rupture de stock ; un châle chauffant USB mal noté (1,5 sur 5) ; un panneau plus lourd sans le bon câble ; tout appareil avec prise secteur ou grosse batterie venant d’annonces de places de marché invérifiables.'],
 bSrc:['Sources and estimates','Bronnen en schattingen','Sources et estimations'],
 bkSrcD:['Prices: each shop page, {d}. Solar yield: PVGIS, the European Commission’s solar calculator, for a 100 W panel at 60° in northern Belgium (17 Nov 2026). Device use and gas per meal are our estimates.','Prijzen: elke winkelpagina, {d}. Zonne-opbrengst: PVGIS, de zonnecalculator van de Europese Commissie, voor een paneel van 100 W op 60° in Noord-België (17 nov 2026). Verbruik van toestellen en gas per maaltijd zijn onze schattingen.','Prix : chaque page de magasin, {d}. Rendement solaire : PVGIS, le calculateur solaire de la Commission européenne, pour un panneau de 100 W à 60° dans le nord de la Belgique (17 nov. 2026). La consommation des appareils et le gaz par repas sont nos estimations.'],
 wmTitle:['Stay warm without power','Warm blijven zonder stroom','Rester au chaud sans électricité'],
 wmCard:['Heat your body, not the room: one warm room, a hot water bottle, cooking in a duvet.','Verwarm je lichaam, niet de kamer: één warme kamer, een warmwaterkruik, koken in een dekbed.','Chauffez votre corps, pas la pièce : une pièce chaude, une bouillotte, la cuisson dans une couette.'],
 wmOpen:['How to stay warm','Hoe je warm blijft','Comment rester au chaud'],
 wmIntro:['Heat your body, not the room.','Verwarm je lichaam, niet de kamer.','Chauffez votre corps, pas la pièce.'],
 wmAdd:['Add the warmth items to my list','Warmte-artikels op mijn lijst zetten','Ajouter les articles chaleur à ma liste'],
 wmWhy:['Why heat your body, not the room','Waarom je lichaam en niet de kamer','Pourquoi chauffer le corps et pas la pièce'],
 wmWhyD:['A USB port gives about 10 W; your body at rest gives about 100 W; a room heater uses 1,000 to 2,000 W. Battery heat only works pressed against you, as in a heated vest.','Een USB-poort geeft ongeveer 10 W; je lichaam in rust ongeveer 100 W; een kachel verbruikt 1.000 tot 2.000 W. Warmte uit een batterij werkt alleen tegen je lichaam, zoals in een verwarmd vest.','Un port USB donne environ 10 W ; votre corps au repos environ 100 W ; un radiateur consomme 1 000 à 2 000 W. La chaleur d’une batterie ne marche que contre vous, comme dans un gilet chauffant.'],
 bNotRec:['Each item is one example we checked in the shop on {d}, not a recommendation. Any similar item does the job.','Elk artikel is één voorbeeld dat we op {d} in de winkel nakeken, geen aanbeveling. Elk gelijkaardig artikel doet het ook.','Chaque article est un exemple vérifié en magasin le {d}, pas une recommandation. Tout article similaire convient.'],
 wmWhat:['{n} items for about {e}, listed below.','{n} artikels voor ongeveer {e}, hieronder opgelijst.','{n} articles pour environ {e}, listés plus bas.'],
 bCall:['Call','Bel','Appeler'],
 bkWh:['Show the numbers','Toon de cijfers','Voir les chiffres'],
 bkStatus:['{a} of {b} items are on your Shop list or already in your weekly plan.','{a} van {b} artikels staan op je winkellijst of al in je weekplan.','{a} articles sur {b} sont sur votre liste de courses ou déjà dans votre plan hebdomadaire.'],
 bkPowerS:['One winter day needs about 67 Wh: phone, tablet, heated vest, light and radio. The full power station holds about four days of that, and a 100 W panel outside, facing south, adds about 120 Wh a day in December.','Eén winterdag vraagt ongeveer 67 Wh: telefoon, tablet, verwarmd vest, licht en radio. De volle powerstation houdt dat ongeveer vier dagen vol, en een paneel van 100 W buiten, op het zuiden, levert in december ongeveer 120 Wh per dag bij.','Une journée d’hiver demande environ 67 Wh : téléphone, tablette, gilet chauffant, lumière et radio. La station pleine en tient environ quatre jours, et un panneau de 100 W dehors, plein sud, ajoute environ 120 Wh par jour en décembre.'],
 fhCount:['{a} of {b} done','{a} van {b} gedaan','{a} sur {b} faits'],
 fhCall:['Call 112: emergency','Bel 112: noodgeval','Appelez le 112 : urgence'],
 wmRoom:['One warm room','Eén warme kamer','Une pièce chaude'],
 wmR:[['Pick the smallest room with the least glass. Close the door and roll a towel against the gap.','Kies de kleinste kamer met het minste glas. Sluit de deur en leg een opgerolde handdoek tegen de kier.','Choisissez la plus petite pièce avec le moins de vitres. Fermez la porte et roulez une serviette contre la fente.'],
  ['Cover the window at dusk, uncover it in sunshine.','Dek het raam af bij valavond, haal het weg in de zon.','Couvrez la fenêtre au crépuscule, découvrez-la au soleil.'],
  ['Make a room within the room: blankets over a table or a clothes rack around the bed, or a tent on it.','Maak een kamer in de kamer: dekens over een tafel of een droogrek rond het bed, of een tent erop.','Faites une pièce dans la pièce : des couvertures sur une table ou un séchoir autour du lit, ou une tente dessus.'],
  ['Put a second duvet or a rug under the sheet. Wear a hat and dry socks in bed.','Leg een tweede dekbed of een tapijt onder het laken. Draag een muts en droge sokken in bed.','Mettez une deuxième couette ou un tapis sous le drap. Portez un bonnet et des chaussettes sèches au lit.'],
  ['Pets sleep in the same room. Short-coated dogs need a coat.','Huisdieren slapen in dezelfde kamer. Kortharige honden hebben een jas nodig.','Les animaux dorment dans la même pièce. Les chiens à poil ras ont besoin d’un manteau.']],
 wmGas:['Heat from the gas stove, used outdoors','Warmte van het gasvuurtje, buiten gebruikt','La chaleur du réchaud, utilisé dehors'],
 wmG:[['Hot water bottle: two litres at 85 °C give about 100 Wh into the bed as they cool, for about 30 g of gas.','Warmwaterkruik: twee liter van 85 °C geeft ongeveer 100 Wh aan het bed bij het afkoelen, voor ongeveer 30 g gas.','Bouillotte : deux litres à 85 °C donnent environ 100 Wh au lit en refroidissant, pour environ 30 g de gaz.'],
  ['Haybox cooking: boil the pot for 5 minutes, then wrap it in a duvet for 1 to 2 hours. It finishes cooking with no gas.','Hooikist-koken: laat de pot 5 minuten koken en wikkel hem dan 1 tot 2 uur in een dekbed. Hij kookt verder zonder gas.','Cuisson à la marmite norvégienne : faites bouillir 5 minutes, puis enveloppez la casserole dans une couette 1 à 2 heures. La cuisson finit sans gaz.'],
  ['Below about 5 °C butane gives weak pressure: keep the can inside your jacket for ten minutes before cooking.','Onder ongeveer 5 °C geeft butaan weinig druk: hou het busje tien minuten in je jas voor je kookt.','Sous environ 5 °C, le butane perd sa pression : gardez la cartouche dix minutes dans votre veste avant de cuisiner.']],
 wmNever:['Never indoors','Nooit binnen','Jamais à l’intérieur'],
 wmNeverD:['No barbecue, petrol generator, gas heater, flowerpot candle heater, or camping stove left burning for warmth. Put the CO alarm in the room where you sleep.','Geen barbecue, benzinegenerator, gaskachel, bloempot-kaarsenkachel of kampeervuurtje dat brandt voor warmte. Zet de CO-melder in de kamer waar je slaapt.','Pas de barbecue, de groupe électrogène à essence, de chauffage au gaz, de chauffage à bougies en pot de fleurs ni de réchaud allumé pour se chauffer. Mettez le détecteur de CO dans la pièce où vous dormez.'],
 wmSrcD:['Wattages and gas per fill are our estimates from physics, not measurements. The never-indoors rule follows the official pages cited in the do’s and don’ts (CDC, Vlaanderen.be, Centre Antipoisons).','Wattages en gas per vulling zijn onze schattingen uit de fysica, geen metingen. De regel "nooit binnen" volgt de officiële pagina’s bij de do’s en don’ts (CDC, Vlaanderen.be, Antigifcentrum).','Les puissances et le gaz par remplissage sont nos estimations physiques, pas des mesures. La règle « jamais à l’intérieur » suit les pages officielles citées dans les choses à faire et à éviter (CDC, Vlaanderen.be, Centre Antipoisons).'],
 fhTitle:['The first hour of a power cut','Het eerste uur van een stroompanne','La première heure d’une panne de courant'],
 fhIntro:['Tick each step as you do it. The ticks stay on this phone.','Vink elke stap af als je hem doet. De vinkjes blijven op deze telefoon.','Cochez chaque étape au fur et à mesure. Les coches restent sur ce téléphone.'],
 fhS:[['Check the fuse box|Is it only your home? Look whether the neighbours still have light.','Kijk de zekeringkast na|Alleen bij jou? Kijk of de buren nog licht hebben.','Vérifiez le tableau électrique|Seulement chez vous ? Regardez si les voisins ont encore de la lumière.'],
  ['Turn on the radio|Your regional or public broadcaster, on a battery or car radio. Follow official sources and BE-Alert.','Zet de radio aan|Je regionale of openbare omroep, op een batterij- of autoradio. Volg officiële bronnen en BE-Alert.','Allumez la radio|La radio régionale ou publique, sur une radio à piles ou l’autoradio. Suivez les sources officielles et BE-Alert.'],
  ['Save the phone battery|Mobile networks can go down within hours.','Spaar je telefoonbatterij|Mobiele netwerken kunnen binnen enkele uren uitvallen.','Économisez la batterie du téléphone|Les réseaux mobiles peuvent tomber en quelques heures.'],
  ['Fill bottles and jerrycans|Now: the water pressure can drop.','Vul flessen en jerrycans|Nu: de waterdruk kan dalen.','Remplissez bouteilles et jerricans|Maintenant : la pression de l’eau peut baisser.'],
  ['Keep the fridge and freezer shut|A full freezer stays cold for about 48 hours. Eat from the fridge first.','Hou koelkast en diepvriezer dicht|Een volle diepvriezer blijft ongeveer 48 uur koud. Eet eerst uit de koelkast.','Gardez frigo et congélateur fermés|Un congélateur plein garde le froid environ 48 heures. Mangez d’abord ce qui est au frigo.'],
  ['Unplug appliances|So they are not damaged when the power comes back.','Trek de stekkers uit|Zo raken toestellen niet beschadigd als de stroom terugkomt.','Débranchez les appareils|Pour qu’ils ne soient pas abîmés au retour du courant.'],
  ['Use torches, not candles|Candles are a fire risk. Keep a torch by each bed.','Gebruik zaklampen, geen kaarsen|Kaarsen geven brandgevaar. Leg een zaklamp bij elk bed.','Utilisez des lampes de poche, pas des bougies|Les bougies présentent un risque d’incendie. Gardez une lampe près de chaque lit.'],
  ['Stay out of the lift|Look in on neighbours who may need help.','Neem de lift niet|Ga langs bij buren die hulp kunnen gebruiken.','N’utilisez pas l’ascenseur|Passez voir les voisins qui pourraient avoir besoin d’aide.']],
 fhAgain:['Clear the ticks','Wis de vinkjes','Effacer les coches'],
 fhNum:['Numbers','Nummers','Numéros'],
 fhN:[['112','ambulance and fire','ambulance en brandweer','ambulance et pompiers'],['101','police','politie','police'],['1733','doctor on duty','huisarts van wacht','médecin de garde'],['070245245','Poison Centre','Antigifcentrum','Centre Antipoisons']],
 fhStorm:['Storm or flood damage that is not urgent: the online form at 1722.be, not 112.','Storm- of waterschade die niet dringend is: het onlineformulier op 1722.be, niet 112.','Dégâts de tempête ou d’inondation non urgents : le formulaire en ligne sur 1722.be, pas le 112.'],
 fhSrcD:['Denk vooruit, "no power"; Fluvius, "geen stroom, wat nu"; Ready.gov, power outages (freezer); Liander, power cut tips (lift); Vlaanderen.be, electricity shortage (torches, neighbours); 112.be (numbers, 1722.be); Antigifcentrum (070 245 245). All fetched on 1 Dec 2026.','Denk vooruit, "geen stroom"; Fluvius, "geen stroom, wat nu"; Ready.gov, stroomuitval (diepvriezer); Liander, tips bij stroomstoring (lift); Vlaanderen.be, elektriciteitsschaarste (zaklampen, buren); 112.be (nummers, 1722.be); Antigifcentrum (070 245 245). Alle opgehaald op 1 dec 2026.','Denk vooruit, « pas de courant » ; Fluvius, « geen stroom, wat nu » ; Ready.gov, pannes de courant (congélateur) ; Liander, conseils panne (ascenseur) ; Vlaanderen.be, pénurie d’électricité (lampes, voisins) ; 112.be (numéros, 1722.be) ; Centre Antipoisons (070 245 245). Tous consultés le 1er déc. 2026.'],
 sixMonths:['Check the kit every six months: use-by dates, batteries, gas.','Kijk het pakket elke zes maanden na: houdbaarheidsdata, batterijen, gas.','Vérifiez le kit tous les six mois : dates de péremption, piles, gaz.']
};
/* Lists (one [en,nl,fr] per line) are not single strings, so they live outside T and are read with tr() per line. */
const BUY_L={};for(const k of ['bkUse','bkB','wmR','wmG','fhS','fhN']){BUY_L[k]=BUY_T[k];delete BUY_T[k]}
function buyText(){Object.assign(T,BUY_T)}

const bEur=c=>typeof shEur==='function'?shEur(c):'€'+(c/100).toFixed(2);
const bDay=(d=BUY_D)=>new Date(d+'T12:00:00').toLocaleDateString((typeof SH_LOC!=='undefined'&&SH_LOC[S.lang])||S.lang,{day:'numeric',month:'short'});
const bOld=(now=Date.now(),d=BUY_D)=>now-Date.parse(d+'T12:00:00Z')>30*864e5;
const bCore=()=>Object.keys(OFFERS).filter(k=>OFFERS[k].g==='core');
const bWarm=()=>Object.keys(OFFERS).filter(k=>OFFERS[k].w);
const bTotal=ids=>ids.reduce((s,k)=>s+OFFERS[k].c,0);
const bDe=()=>!!S.de;
/* An offer that a kit item in this household's plan already covers (so it is not listed twice). */
const bInPlan=k=>(OFFER_ITEMS[k]||[]).some(id=>typeof allItems==='function'&&allItems().some(i=>i.id===id));
/* The checked price for a kit item, in cents, for the Shop view; null when there is no checked example. */
function bItemPrice(id){const m=ITEM_OFFER[id];if(!m)return null;const o=OFFERS[m[0]];return {c:o.c*m[1],s:o.s,old:bOld(Date.now(),o.d||BUY_D)}}

/* One "Where to buy" line, for a kit item (weekly sheet and category rows). */
function buyLine(i){const m=ITEM_OFFER[i.id];if(!m)return '';const o=OFFERS[m[0]],od=o.d||BUY_D,old=bOld(Date.now(),od);
 return `<p class="bwhere${old?' old':''}"><b>${t('bWhere')}</b> ${esc((t('bOne',{x:tr(o.n),s:o.s,e:bEur(o.c),d:bDay(od)})+(m[1]>1?' '+t('bEach',{n:m[1]}):'')+(old?' '+t('bOld',{d:bDay(od)}):'')).replace(/\.\./g,'.'))}
  <a class="bshop" href="${esc(o.u)}" target="_blank" rel="noopener noreferrer">${t('bOpen',{s:esc(o.s)})}</a></p>`}

/* Two cards for Ready -> Light, heat and power. */
function lightCards(){return `<div class="card"><b>${t('bkTitle')}</b><p class="muted">${t('bkCard',{e:bEur(bTotal(bCore()))})}</p><div><button class="btn" data-kv="bkit" id="kt-bkit">${t('bkOpen')}</button></div></div>
 <div class="card"><b>${t('wmTitle')}</b><p class="muted">${t('wmCard')}</p><div><button class="btn" data-kv="warm" id="kt-warm">${t('wmOpen')}</button></div></div>`}

const bTel='<svg class="btel" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
const bBack=()=>`<button class="linkbtn kback" data-kv="light" id="kback">${t('kBack')}</button>`;
/* One row per item: the name, then one link with the shop and the price. A tag only for the exception: an item the
   weekly plan already covers (fresh-eyes review 1 Dec: a tag on every row was noise). */
function bRow(k){const o=OFFERS[k],old=bOld();
 return `<li class="brow"><span class="nm">${esc(tr(o.n))}</span>${bDe()?`<span class="de" lang="de">DE · ${esc(o.de)}</span>`:''}
  <span class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><a class="bshop" href="${esc(o.u)}" target="_blank" rel="noopener noreferrer"><span>${esc(o.s)} · <span class="${old?'old':''}">${bEur(o.c)}</span> ›</span></a>${bInPlan(k)?`<span class="shtag">${t('bkWeekly')}</span>`:''}</span></li>`}
const bList=ids=>`<ul class="blist">${ids.map(bRow).join('')}</ul>`;
const bOnList=ids=>{const bk=(S.shop&&Array.isArray(S.shop.bk))?S.shop.bk:[];return ids.filter(k=>bk.includes(k)||bInPlan(k)).length};
const bStatus=ids=>{const a=bOnList(ids);return a?`<p class="bstat" role="status">${t('bkStatus',{a,b:ids.length})}</p>`:'<p class="bstat" role="status"></p>'};

function bkitView(){const ids=bCore(),gas=OFFERS.gas10,u=BUY_L.bkUse,wh=[15,15,25,10,2];
 return `${bBack()}<div class="stack"><h2>${t('bkTitle')}</h2><p>${t('bkIntro',{e:bEur(bTotal(ids))})}</p>
  <button class="btn primary kwide" data-bkadd="core" id="bk-add">${t('bkAdd')}</button>${bStatus(ids)}
  <p>${t('bNotRec',{d:bDay()})}${bOld()?' '+t('bOld',{d:bDay()}):''}</p></div>
  <div class="card"><h3 class="bh">${t('bkNine')}</h3>${bList(ids)}<div class="row between bsum"><b>${t('bkTotal')}</b><b>${bEur(bTotal(ids))}</b></div></div>
  <div class="card"><h3 class="bh">${t('bkBefore')}</h3><ol class="kol">${BUY_L.bkB.map((r,k)=>`<li>${esc(k===3?tr(r).replace('{e}',bEur(gas.c)).replace('{s}',gas.s):tr(r))}</li>`).join('')}</ol>
   <a class="bshop" href="${esc(gas.u)}" target="_blank" rel="noopener noreferrer"><span>${esc(gas.s)} · ${bEur(gas.c)} ›</span></a></div>
  <div class="card"><h3 class="bh">${t('bkPower')}</h3><p>${t('bkPowerS')}</p>
   <details class="khow"><summary>${t('bkWh')}</summary><table class="btab">${u.map((r,k)=>`<tr><td>${tr(r)}</td><td>${wh[k]} Wh</td></tr>`).join('')}<tr><th scope="row">${t('bkTotal')}</th><th>67 Wh</th></tr></table></details></div>
  <div class="card bmore"><details class="khow"><summary>${t('bkLeft')}</summary><p>${t('bkLeftD')}</p></details>
  <details class="khow"><summary>${t('bSrc')}</summary><p>${t('bkSrcD',{d:bDay()})}</p></details></div>`}

function warmView(){const ol=a=>`<ol class="kol">${a.map(r=>`<li>${esc(tr(r))}</li>`).join('')}</ol>`,ids=bWarm();
 return `${bBack()}<div class="stack"><h2>${t('wmTitle')}</h2><p><b>${t('wmIntro')}</b></p>
  <button class="btn primary kwide" data-bkadd="warm" id="wm-add">${t('wmAdd')}</button><p>${t('wmWhat',{n:ids.length,e:bEur(bTotal(ids))})}</p>${bStatus(ids)}</div>
  <div class="card"><h3 class="bh">${t('wmRoom')}</h3>${ol(BUY_L.wmR)}</div>
  <div class="card"><h3 class="bh">${t('wmGas')}</h3>${ol(BUY_L.wmG)}</div>
  <div class="card"><h3 class="bh">${t('wmNever')}</h3><p>${t('wmNeverD')}</p></div>
  <div class="card"><h3 class="bh">${t('wmItems')}</h3><p>${t('bNotRec',{d:bDay()})}</p>${bList(ids)}<div class="row between bsum"><b>${t('bkTotal')}</b><b>${bEur(bTotal(ids))}</b></div></div>
  <div class="card bmore"><details class="khow"><summary>${t('wmWhy')}</summary><p>${t('wmWhyD')}</p></details>
  <details class="khow"><summary>${t('bSrc')}</summary><p>${t('wmSrcD')}</p></details></div>`}

/* First hour: ticks in S.fh (this phone only; payload() never reads it). Each step opens with its action in bold
   (review 1 Dec: a stressed reader scans the first words); 112 sits at the top, the other numbers after the steps. */
const fhState=()=>{if(!S.fh||typeof S.fh!=='object'||Array.isArray(S.fh))S.fh={};for(const k of Object.keys(S.fh))if(!/^[0-7]$/.test(k))delete S.fh[k];return S.fh};
function firstView(){const st=fhState(),steps=BUY_L.fhS,done=Object.keys(st).length;
 return `<button class="linkbtn kback" data-kv="dos" id="kback">${t('kBack')}</button><div class="stack"><h2>${t('fhTitle')}</h2>
  <a class="btn primary kwide fhtel" href="tel:112">${bTel}${t('fhCall')}</a><p>${t('fhIntro')}</p></div>
  <div class="card"><p class="bstat" role="status"><b>${t('fhCount',{a:done,b:steps.length})}</b></p><ol class="fhlist">${steps.map((r,k)=>{const [a,b]=tr(r).split('|');return `<li><button class="fhstep${st[k]?' on':''}" data-fh="${k}" id="fh-${k}" aria-pressed="${!!st[k]}"><span class="fhbox" aria-hidden="true">${st[k]?'✓':''}</span><span><b>${esc(a)}</b>${b?`<br>${esc(b)}`:''}</span></button></li>`}).join('')}</ol>
   ${done?`<button class="linkbtn" data-fhclear="1" id="fh-clear">${t('fhAgain')}</button>`:''}</div>
  <div class="card"><h3 class="bh">${t('fhNum')}</h3>${BUY_L.fhN.map(r=>`<a class="btn kwide fhtel" href="tel:${r[0]}">${bTel}${t('bCall')} ${r[0].replace(/^(070)(\d{3})(\d{3})$/,'$1 $2 $3')} · ${esc(tr(r.slice(1)))}</a>`).join('')}<p>${t('fhStorm')}</p></div>
  <div class="card bmore"><details class="khow"><summary>${t('bSrc')}</summary><p>${t('fhSrcD')}</p></details></div>`}
function firstLink(){return `<div><button class="btn" data-kv="first" id="kt-first">${t('fhTitle')}</button></div>`}

/* Put a group of offers on the Shop list (S.shop.bk, ids only). Offers a kit item in this plan already covers are
   skipped, so nothing is listed twice. Returns how many were added. */
function bAdd(group){const sh=shopState(),ids=group==='warm'?bWarm():bCore();let n=0;
 for(const k of ids){if(sh.bk.includes(k)||bInPlan(k))continue;sh.bk.push(k);n++}
 return n}

function buyClick(b,d){
 if(d.bkadd){const n=bAdd(d.bkadd);save();KV='shop';SHMSG=esc(t('bkAdded',{n}));render();window.scrollTo(0,0);const f=$('kback');if(f)f.focus();return true}
 if(d.fh!==undefined&&d.fh!==''){const st=fhState(),k=+d.fh;if(st[k])delete st[k];else st[k]=Date.now();save();render(true);const f=$('fh-'+k);if(f)f.focus();return true}
 if(d.fhclear){S.fh={};save();render(true);const f=$('fh-0');if(f)f.focus();return true}
 return false}
