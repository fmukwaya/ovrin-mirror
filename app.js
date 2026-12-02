/* Ovrin Sentinel app logic, moved out of index.html (2026-11-27) so the home server's content policy can drop
   'unsafe-inline' for scripts. Loaded last, after the helper scripts, exactly where the inline script ran. */
/* ---------- text in EN / NL / FR ---------- */
const LANGS=['en','nl','fr'];
const T={
 ovrin:['Ovrin','Ovrin','Ovrin'], sentinel:['Sentinel','Sentinel','Sentinel'], kit:['Kit','Pakket','Kit'], home:['Household','Huishouden','Foyer'],
 tabHome:['Home','Thuis','Foyer'], map:['Map','Kaart','Carte'], edition:['Edition','Editie','Édition'], edO:['Blackout','Blackout','Blackout'], edY:['2027','2027','2027'], edB:['Both','Beide','Les deux'],
 y27sub:['What The Economist expects from 2027, what its cover hints at, and what a household in Belgium can do about each.','Wat The Economist van 2027 verwacht, waar de cover op zinspeelt, en wat een huishouden in België eraan kan doen.','Ce que The Economist attend de 2027, ce que sa couverture laisse entendre, et ce qu’un foyer en Belgique peut faire pour chaque thème.'],
 themes:['Themes for 2027','Thema’s voor 2027','Thèmes pour 2027'],
 says:['What it says','Wat er staat','Ce qui est dit'], hints:['What the cover hints · a reading, not a fact','Waar de cover op zinspeelt · een lezing, geen feit','Ce que la couverture suggère · une lecture, pas un fait'],
 thSrc:['Sources on this theme','Bronnen bij dit thema','Sources sur ce thème'], thNoSrc:['No source from the two videos covers this theme. Sentinel’s official feeds do.','Geen bron uit de twee video’s behandelt dit thema. De officiële feeds van Sentinel wel.','Aucune source des deux vidéos ne couvre ce thème. Les flux officiels de Sentinel le font.'],
 allSrc:['All {n} sources →','Alle {n} bronnen →','Les {n} sources →'],
 alsoT:['Also in the outlook','Ook in de vooruitblik','Aussi dans les perspectives'],
 y27note:['Themes: The Economist, “The World Ahead 2027”, as reported by <a href="{a}" target="_blank" rel="noopener">Editor &amp; Publisher</a> ({da}). Cover readings: <a href="{b}" target="_blank" rel="noopener">Hard Times Ahead</a> ({db}). The urgency colours are our estimate for a household in Belgium.','Thema’s: The Economist, “The World Ahead 2027”, zoals gemeld door <a href="{a}" target="_blank" rel="noopener">Editor &amp; Publisher</a> ({da}). Lezingen van de cover: <a href="{b}" target="_blank" rel="noopener">Hard Times Ahead</a> ({db}). De urgentiekleuren zijn onze inschatting voor een huishouden in België.','Thèmes : The Economist, « The World Ahead 2027 », tels que rapportés par <a href="{a}" target="_blank" rel="noopener">Editor &amp; Publisher</a> ({da}). Lectures de la couverture : <a href="{b}" target="_blank" rel="noopener">Hard Times Ahead</a> ({db}). Les couleurs d’urgence sont notre estimation pour un foyer en Belgique.'],
 srcT:['Sources we watch','Bronnen die we volgen','Sources suivies'], srcShow:['Show the sources','Toon de bronnen','Afficher les sources'],
 srcIntro:['{n} sources from two videos by Luke Mikic and Neil McCoy-Ward: the creators and the evidence they cite. Each is a signal. Open the source before you act on it.','{n} bronnen uit twee video’s van Luke Mikic en Neil McCoy-Ward: de makers en het bewijs dat ze aanhalen. Elke bron is een signaal. Open de bron voor je ernaar handelt.','{n} sources tirées de deux vidéos de Luke Mikic et Neil McCoy-Ward : les créateurs et les preuves qu’ils citent. Chacune est un signal. Ouvrez la source avant d’agir.'],
 srcThis:['Power cuts and outages · {n}','Stroompannes en storingen · {n}','Pannes et coupures · {n}'], srcThis27:['2027 · {n}','2027 · {n}','2027 · {n}'], srcAll:['All · {n}','Alle · {n}','Toutes · {n}'],
 srcUnc:['name not confirmed','naam niet bevestigd','nom non confirmé'],
 morning:['Good morning','Goedemorgen','Bonjour'], afternoon:['Good afternoon','Goedemiddag','Bon après-midi'], evening:['Good evening','Goedenavond','Bonsoir'],
 sub0:['Nothing needs you right now.','Niets vraagt nu je aandacht.','Rien ne demande votre attention.'],
 sub1:['{n} things to buy or do this week.','{n} dingen te kopen of te doen deze week.','{n} choses à acheter ou à faire cette semaine.'],
 lvl:[['Calm','Watch','Warning','Critical'],['Rustig','Let op','Waarschuwing','Kritiek'],['Calme','Vigilance','Alerte','Critique']],
 lvlhint:[['Nothing to do.','Check your kit calmly.','Top up water, food, medicines and cash now.','Act now. Follow official instructions.'],
          ['Niets te doen.','Controleer rustig je pakket.','Vul nu water, eten, medicijnen en cash aan.','Handel nu. Volg de officiële instructies.'],
          ['Rien à faire.','Vérifiez calmement votre kit.','Complétez maintenant vos réserves d’eau, de nourriture, de médicaments et d’espèces.','Agissez maintenant. Suivez les consignes officielles.']],
 sentLevel:['Sentinel level','Sentinel-niveau','Niveau Sentinel'], srcDown:['Sources not answering: {n}','Bronnen zonder antwoord: {n}','Sources sans réponse\u00a0: {n}'], wkT:['Now: news and Sentinel’s scans, last {n} days','Nu: nieuws en scans van Sentinel, laatste {n} dagen','Maintenant : actualité et relevés de Sentinel, {n} derniers jours'], wkAhead:['Warnings and what lies ahead','Waarschuwingen en wat eraan komt','Alertes et ce qui s’annonce'], wkLatest:['Latest','Laatste berichten','Les plus récents'], evAll:['Past events, for background ({n})','Eerdere gebeurtenissen, als achtergrond ({n})','Événements passés, pour le contexte ({n})'], wkNone:['Nothing else for this area in the news or Sentinel’s scans of the last {n} days, beyond what is shown above.','Niets anders voor dit domein in het nieuws of de scans van Sentinel van de laatste {n} dagen, buiten wat hierboven staat.','Rien d’autre pour ce domaine dans l’actualité ou les relevés de Sentinel des {n} derniers jours, en plus de ce qui figure ci-dessus.'], wkMore:['{n} more from these days','Nog {n} uit deze dagen','{n} de plus sur ces jours'], viaGN:['via Google News','via Google News','via Google Actualités'], noLinkFound:['original page not found, no link','originele pagina niet gevonden, geen link','page d’origine introuvable, pas de lien'], msnNoLink:['copy on MSN, no longer online','kopie op MSN, niet meer online','copie sur MSN, plus en ligne'], evOld:['Earlier events: {n}','Eerdere gebeurtenissen: {n}','Événements antérieurs\u00a0: {n}'], priceOutlook:['Price outlook (measured)','Prijsvooruitzicht (gemeten)','Perspective des prix (mesurée)'], week:['Week','Week','Semaine'], thisWeek:['This week','Deze week','Cette semaine'],
 left:['{n} left · about €{e}','nog {n} · ong. €{e}','{n} restants · env. {e} €'], weekDone:['Basket complete','Mandje compleet','Panier complet'],
 autonomy:['Days you can last','Dagen dat je het uithoudt','Jours d’autonomie'], weakest:['weakest: {x}','zwakste: {x}','point faible : {x}'],
 doneItems:['Done','Klaar','Fait'], ofItems:['{a} of {b} items','{a} van {b} items','{a} sur {b} articles'],
 brief:['Ovrin · Brief','Ovrin · Briefing','Ovrin · Brief'],
 briefTxt:['Sentinel is at {lvl}. {hint} Your kit covers {d} days on its weakest line ({x}).','Sentinel staat op {lvl}. {hint} Je pakket dekt {d} dagen op de zwakste lijn ({x}).','Sentinel est au niveau {lvl}. {hint} Votre kit couvre {d} jours sur sa ligne la plus faible ({x}).'],
 openWeek:['Open this week’s basket →','Open het mandje van deze week →','Ouvrir le panier de la semaine →'],
 agents:['Agents','Agenten','Agents'], guarding:['Sentinel · watching the world and your kit','Sentinel · waakt over de wereld en je pakket','Sentinel · veille sur le monde et votre kit'],
 snapshot:['Snapshot of Sentinel’s report, {d}. This page does not update by itself yet; live alerts reach your phone through ntfy.','Momentopname van Sentinels rapport, {d}. Deze pagina werkt zichzelf nog niet bij; live meldingen komen via ntfy op je telefoon.','Instantané du rapport de Sentinel, {d}. Cette page ne se met pas encore à jour seule ; les alertes en direct arrivent sur votre téléphone via ntfy.'],
 noFeedH:['Unknown — no verified feed','Onbekend — geen geverifieerde feed','Inconnu — aucun flux vérifié'],
 unverifiedP:['Unverified copy — the signature could not be checked. Do not treat it as official.','Ongeverifieerde kopie — de handtekening kon niet worden gecontroleerd. Behandel dit niet als officieel.','Copie non vérifiée — la signature n’a pas pu être contrôlée. Ne la traitez pas comme officielle.'],
 rolledBackP:['Last known — this signed feed is older than the last update this device saw.','Laatst bekend — deze ondertekende feed is ouder dan de laatste update die dit toestel zag.','Dernier état connu — ce flux signé est plus ancien que la dernière mise à jour vue par cet appareil.'],
 repair:['Repair the app','App herstellen','Réparer l’app'],
 whatWrong:['What went wrong?','Wat ging er mis?','Qu’est-ce qui a échoué ?'],
 reasonLbl:['Reason','Reden','Raison'],
 repairP:['Repair clears the offline cache and reloads. Your plan, ticks and settings stay on this phone.','Herstellen wist de offlinecache en herlaadt. Je plan, vinkjes en instellingen blijven op deze telefoon.','La réparation efface le cache hors ligne et recharge. Votre plan, vos cases et vos réglages restent sur ce téléphone.'],
 noFeedP:['The app could not load the signed feed. This is not an all-clear. Check BE-Alert or your phone alerts.','De app kon de ondertekende feed niet laden. Dit is geen alles-veilig. Controleer BE-Alert of je telefoonmeldingen.','L’app n’a pas pu charger le flux signé. Ce n’est pas un feu vert. Vérifiez BE-Alert ou vos alertes téléphone.'],
 lastVerified:['Last verified feed: {d}.','Laatst geverifieerde feed: {d}.','Dernier flux vérifié : {d}.'],
 retry:['Try again','Opnieuw proberen','Réessayer'],
 exampleWhat:['Why is there example data?','Waarom zijn er voorbeeldgegevens?','Pourquoi des données d’exemple ?'],
 exampleP:['The app has a built-in example from 10 Nov 2026 for development. It is never shown as the current level.','De app heeft een ingebouwd voorbeeld van 10 nov 2026 voor ontwikkeling. Het wordt nooit als het huidige niveau getoond.','L’app contient un exemple intégré du 10 nov. 2026 pour le développement. Il n’est jamais affiché comme le niveau actuel.'],
 noFeedTile:['No feed','Geen feed','Aucun flux'],
 liveDelayed:['Last update {d} ({n} ago). The feed is published hourly; the next update is due soon.','Laatste update {d} ({n} geleden). De feed wordt elk uur gepubliceerd; de volgende update volgt binnenkort.','Dernière mise à jour {d} (il y a {n}). Le flux est publié toutes les heures ; la prochaine mise à jour arrive bientôt.'],
 liveOk:['Live from Sentinel. Last scan: {d}.','Live van Sentinel. Laatste scan: {d}.','En direct de Sentinel. Dernier scan : {d}.'],
 liveStale:['No update for {n} (last scan: {d}). The feed is published hourly. If this lasts more than two hours, the home Mac may be off; phone alerts may still run from the cloud backup.','Geen update sinds {n} (laatste scan: {d}). De feed wordt elk uur gepubliceerd. Duurt dit langer dan twee uur, dan staat de Mac thuis mogelijk uit; telefoonmeldingen lopen mogelijk door via de cloudback-up.','Pas de mise à jour depuis {n} (dernier scan : {d}). Le flux est publié toutes les heures. Si cela dure plus de deux heures, le Mac à la maison est peut-être éteint ; les alertes téléphone peuvent continuer via la sauvegarde cloud.'],
 lastKnown:['Last known','Laatst bekend','Dernier état connu'],
 saveFailT:['This device is not saving your changes','Dit toestel bewaart je wijzigingen niet','Cet appareil n’enregistre pas vos modifications'],
 saveFailP:['Your ticks, plan and meeting points may be lost. Print the plan or install the app, and check that private browsing is off.','Je vinkjes, plan en afspraakpunten kunnen verloren gaan. Druk het plan af of installeer de app, en controleer of privénavigatie uit staat.','Vos cases, votre plan et vos points de rendez-vous peuvent être perdus. Imprimez le plan ou installez l’app, et vérifiez que la navigation privée est désactivée.'],
 emgT:['In immediate danger','Meteen gevaar','Danger immédiat'],
 emgP:['Smoke, gas or CO: leave now, then call. For official alerts, BE-Alert.','Rook, gas of CO: ga nu naar buiten en bel dan. Voor officiële meldingen: BE-Alert.','Fumée, gaz ou CO : sortez maintenant, puis appelez. Pour les alertes officielles : BE-Alert.'],
 staleDo:['Trust your phone alerts over this page until it updates again. The feed has not updated for over 90 minutes; check the home Mac and your phone alerts.','Vertrouw op de meldingen op je telefoon tot deze pagina weer bijwerkt. De feed is al meer dan 90 minuten niet bijgewerkt; controleer de Mac thuis en je telefoonmeldingen.','Fiez-vous aux alertes de votre téléphone tant que cette page n’est pas à jour. Le flux n’a pas été mis à jour depuis plus de 90 minutes ; vérifiez le Mac à la maison et vos alertes téléphone.'],
 mt:['','Vaste signalen zijn vertaald; krantenkoppen blijven in de taal van hun bron.','Les signaux à format fixe sont traduits ; les titres de presse restent dans la langue de leur source.'],
 saved:['Print sheet saved. Open the file and print it.','Afdrukblad opgeslagen. Open het bestand en druk het af.','Feuille d’impression enregistrée. Ouvrez le fichier et imprimez-le.'],
 printFail:['Could not save here. Open this page in a browser and print from there.','Opslaan lukt hier niet. Open deze pagina in een browser en druk daar af.','Enregistrement impossible ici. Ouvrez cette page dans un navigateur et imprimez de là.'],
 printNow:['Print','Afdrukken','Imprimer'],
 openLive:['This copy inside claude.ai shows the built-in example, not live data. For live, signed data with no account or setup, open the app:','Deze kopie in claude.ai toont het ingebouwde voorbeeld, geen live data. Voor live, ondertekende data zonder account of instellingen, open de app:','Cette copie dans claude.ai montre l’exemple intégré, pas les données en direct. Pour des données en direct signées, sans compte ni réglage, ouvrez l’app :'],
 report:['Ovrin · Situation report','Ovrin · Situatierapport','Ovrin · Rapport de situation'],
 repMeta:['{n} signals in {k} areas','{n} signalen in {k} domeinen','{n} signaux dans {k} domaines'], calmAll:['No elevated signals.','Geen verhoogde signalen.','Aucun signal élevé.'],
 moving:['What is moving','Wat beweegt er','Ce qui bouge'], allSignals:['All signals and sources →','Alle signalen en bronnen →','Tous les signaux et sources →'],
 kitLine:['Your kit lasts {d} days on its weakest line ({x}).','Je pakket houdt {d} dagen op de zwakste lijn ({x}).','Votre kit tient {d} jours sur sa ligne la plus faible ({x}).'],
 signals:['Signals','Signalen','Signaux'],
 sigIntro:['Signals sorted by area. Pick an area to see what it covers, what stands out and the three that matter most.','Signalen per domein. Kies een domein: waar het over gaat, wat opvalt en de drie die het meest tellen.','Signaux par domaine. Choisissez un domaine : de quoi il s’agit, ce qui ressort et les trois qui comptent le plus.'],
 about:['What this covers','Waar dit over gaat','De quoi il s’agit'], keyHl:['Key highlights','Belangrijkste punten','Points clés'],
 top3:['Top 3 to know','Top 3 om te weten','Top 3 à connaître'], overview:['Signals overview','Overzicht signalen','Vue d’ensemble des signaux'],
 hlCount:['{n} signals. Highest level: {lvl}.','{n} signalen. Hoogste niveau: {lvl}.','{n} signaux. Niveau le plus élevé : {lvl}.'],
 hlOne:['1 signal. Level: {lvl}.','1 signaal. Niveau: {lvl}.','1 signal. Niveau : {lvl}.'],
 hlSrc:['{a} of {n} come from official sources or measured data.','{a} van {n} komen uit officiële bronnen of gemeten data.','{a} sur {n} viennent de sources officielles ou de données mesurées.'],
 hlDo:['What to do: {a}','Wat te doen: {a}','À faire : {a}'], legend:[['Calm','Act soon','Act now'],['Rustig','Binnenkort','Nu'],['Calme','Bientôt','Agir']],
 doNowT:['What to do','Wat te doen','À faire'],
 urg:[['Low urgency','Urgent soon','Act now'],['Weinig dringend','Binnenkort dringend','Nu handelen'],['Peu urgent','Bientôt urgent','Agir maintenant']],
 showAll:['Show all {n} signals','Toon alle {n} signalen','Afficher les {n} signaux'], hideAll:['Hide the list','Lijst verbergen','Masquer la liste'],
 srcTz:['time zone not shown','tijdzone niet vermeld','fuseau horaire non indiqué'],
 srcExact:['Opens the exact item, checked {d}.','Opent het exacte item, gecontroleerd op {d}.','Ouvre l’élément exact, vérifié le {d}.'],
 srcUnch:['Link to the item found, but the site refused our check.','Link naar het item gevonden, maar de site weigerde onze controle.','Lien vers l’élément trouvé, mais le site a refusé notre vérification.'],
 srcHome:['Opens the outlet’s front page: the exact item was not found.','Opent de voorpagina van de bron: het exacte item is niet gevonden.','Ouvre la page d’accueil de la source : l’élément exact n’a pas été trouvé.'],
 srcNone:['No link: the exact item was not found.','Geen link: het exacte item is niet gevonden.','Pas de lien : l’élément exact n’a pas été trouvé.'],
 srcNoDate:['The page shows no publication date.','De pagina toont geen publicatiedatum.','La page n’affiche pas de date de publication.'],
 pubAt:['Published {d}','Gepubliceerd {d}','Publié le {d}'], pubOn:['Published {d} (the source gives no time)','Gepubliceerd {d} (de bron geeft geen uur)','Publié le {d} (la source ne donne pas l’heure)'],
 pubNone:['The source gives no publication time. First seen by Sentinel {d}','De bron geeft geen publicatietijd. Eerst gezien door Sentinel {d}','La source ne donne pas d’heure de publication. Vu par Sentinel le {d}'],
 pubUnknown:['Publication time not known yet','Publicatietijd nog niet bekend','Heure de publication pas encore connue'],
 sortBy:['Order','Volgorde','Ordre'], sortLv:['Most urgent first','Dringendste eerst','Le plus urgent d’abord'], sortNew:['Newest first','Nieuwste eerst','Le plus récent d’abord'],
 dayPick:['Day','Dag','Jour'], dayLive:['Now (live)','Nu (live)','Maintenant (en direct)'], dayOf:['Highest level on {d}','Hoogste niveau op {d}','Niveau le plus élevé le {d}'],
 dayDo:['What we advised that day','Wat we die dag aanraadden','Ce que nous conseillions ce jour-là'], dayNote:['Earlier days are kept from 26 Nov 2026. Each day shows its {n} highest signals.','Eerdere dagen worden bewaard vanaf 26 nov. 2026. Elke dag toont zijn {n} hoogste signalen.','Les jours précédents sont conservés depuis le 26 nov. 2026. Chaque jour affiche ses {n} signaux les plus élevés.'],
 refresh:['Refresh now','Nu vernieuwen','Actualiser'],
 range:['{a}–{b} of {n}','{a}–{b} van {n}','{a}–{b} sur {n}'], prev:['Previous','Vorige','Précédent'], next:['Next','Volgende','Suivant'],
 listOther:['Background: world prices and far-away events','Achtergrond: wereldprijzen en gebeurtenissen ver weg','En arrière-plan : prix mondiaux et événements lointains'],
 listInfo:['For information. What to do, if anything, is always at the top of this page.','Ter informatie. Wat je moet doen, als er iets te doen is, staat altijd bovenaan deze pagina.','Pour information. Ce qu’il faut faire, s’il y a lieu, figure toujours en haut de cette page.'],
 pxUp:['{x}: {a}% more expensive than {k} months ago. Figures up to {d}.','{x}: {a}% duurder dan {k} maanden geleden. Cijfers tot {d}.','{x} : {a} % plus cher qu’il y a {k} mois. Chiffres jusqu’au {d}.'],
 pxDown:['{x}: {a}% cheaper than {k} months ago. Figures up to {d}.','{x}: {a}% goedkoper dan {k} maanden geleden. Cijfers tot {d}.','{x} : {a} % moins cher qu’il y a {k} mois. Chiffres jusqu’au {d}.'],
 pxSame:['{x}: about the same price as {k} months ago. Figures up to {d}.','{x}: ongeveer dezelfde prijs als {k} maanden geleden. Cijfers tot {d}.','{x} : à peu près le même prix qu’il y a {k} mois. Chiffres jusqu’au {d}.'],
 listMacro:['Slow price trends ({n})','Trage prijstrends ({n})','Tendances lentes des prix ({n})'],
 listMacroNote:['Monthly world prices. They move slowly and arrive about a month late.','Maandelijkse wereldprijzen. Ze bewegen traag en komen ongeveer een maand later.','Prix mondiaux mensuels. Ils bougent lentement et arrivent avec environ un mois de retard.'],
 listFar:['Outside Europe ({n})','Buiten Europa ({n})','Hors d’Europe ({n})'],
 listFarNote:['Events far from Belgium that Sentinel keeps an eye on.','Gebeurtenissen ver van België die Sentinel in het oog houdt.','Événements loin de la Belgique que Sentinel surveille.'],
 feedRefused:['The newest live data failed its signature check and was not accepted.','De nieuwste live data doorstond de handtekeningcontrole niet en is niet aanvaard.','Les dernières données en direct n’ont pas passé le contrôle de signature et n’ont pas été acceptées.'],
 otherCat:['Other','Overig','Autres'], doNow:['Do now','Doe nu','À faire maintenant'], ifLevel:['If the level becomes {lvl}','Als het niveau {lvl} wordt','Si le niveau passe à {lvl}'], ifRise:['If the level rises: what to do','Als het niveau stijgt: wat te doen','Si le niveau monte : que faire'],
 openKit:['Open the kit →','Open het pakket →','Ouvrir le kit →'],
 water:['Water','Water','Eau'], food:['Food','Eten','Nourriture'], petfood:['Pet food','Dierenvoer','Nourriture pour animaux'], meds:['Medicines','Medicijnen','Médicaments'], power:['Power','Stroom','Énergie'],
 days:['{n} d','{n} d','{n} j'], target:['Target: 30 days. Counts what you ticked. Estimates.','Doel: 30 dagen. Telt wat je hebt afgevinkt. Schattingen.','Objectif : 30 jours. Compte ce que vous avez coché. Estimations.'],
 tier:['Tier {n} days','Niveau {n} dagen','Palier {n} jours'], now:['Now','Nu','Maintenant'], catchup:['Catch up','Inhalen','À rattraper'], done:['Done','Klaar','Fait'], free:['Free','Gratis','Gratuit'],
 bought:['Bought','Gekocht','Acheté'], have:['Already have','Heb ik al','Déjà là'], doneBtn:['Done','Gedaan','Fait'], close:['Close','Sluiten','Fermer'],
 forHouse:['Amounts for your household','Hoeveelheden voor jouw huishouden','Quantités pour votre foyer'], est:['Prices are estimates.','Prijzen zijn schattingen.','Les prix sont des estimations.'],
 print:['Print A4 pack','A4-pakket afdrukken','Imprimer le dossier A4'], printHint:['In the Claude app this saves a print sheet you open and print. In a browser it prints directly.','In de Claude-app slaat dit een afdrukblad op dat je opent en afdrukt. In een browser drukt het meteen af.','Dans l’app Claude, ceci enregistre une feuille à ouvrir et imprimer. Dans un navigateur, l’impression est directe.'],
 name:['First name','Voornaam','Prénom'], people:['People','Mensen','Personnes'], adults:['Adults','Volwassenen','Adultes'], older:['Older adults (65+)','Ouderen (65+)','Seniors (65+)'], kids:['Children 3–12','Kinderen 3–12','Enfants 3–12'], babies:['Babies 0–2','Baby’s 0–2','Bébés 0–2'],
 needs:['Needs (yes or no only)','Noden (alleen ja of nee)','Besoins (oui ou non uniquement)'],
 preg:['Pregnant or breastfeeding','Zwanger of geeft borstvoeding','Enceinte ou allaitante'], rx:['Prescription medicines','Medicijnen op voorschrift','Médicaments sur ordonnance'], fridge:['Medicines that need a fridge','Medicijnen die gekoeld moeten blijven','Médicaments à garder au frais'], device:['Powered medical device','Medisch toestel op stroom','Appareil médical électrique'], mob:['Reduced mobility','Beperkte mobiliteit','Mobilité réduite'],
 animals:['Animals','Dieren','Animaux'], dog:['Dog','Hond','Chien'], cat:['Cat','Kat','Chat'], adult:['Adult','Volwassen','Adulte'], young:['Puppy / kitten','Puppy / kitten','Chiot / chaton'], senior:['Senior','Senior','Senior'],
 neut:['Neutered','Gecastreerd','Stérilisé'], add:['Add an animal','Dier toevoegen','Ajouter un animal'], remove:['Remove','Verwijderen','Retirer'],
 house:['Home','Woning','Logement'], heat:['Heating','Verwarming','Chauffage'], cooker:['Cooker','Fornuis','Cuisinière'], outdoor:['Outdoor space','Buitenruimte','Espace extérieur'], storage:['Storage','Opslag','Rangement'],
 gas:['Gas','Gas','Gaz'], electric:['Electric','Elektrisch','Électrique'], heatpump:['Heat pump','Warmtepomp','Pompe à chaleur'], wood:['Wood','Hout','Bois'], district:['District heating','Stadsverwarming','Chauffage urbain'],
 none:['None','Geen','Aucun'], balcony:['Balcony','Balkon','Balcon'], garden:['Garden','Tuin','Jardin'], cupboard:['Cupboard','Kast','Placard'], cellar:['Cellar','Kelder','Cave'],
 nuc:['Inside a nuclear planning zone','In een nucleaire planningszone','Dans une zone de planification nucléaire'], unknown:['I don’t know','Weet ik niet','Je ne sais pas'], yes:['Yes','Ja','Oui'], no:['No','Nee','Non'],
 car:['We have a car','We hebben een auto','Nous avons une voiture'],
 privacy:['Who can see what','Wie ziet wat','Qui voit quoi'],
 p1:['This device only','Alleen dit toestel','Cet appareil seulement'], p1d:['Needs, medicine items, cash and the nuclear-zone answer. Stored in this browser and sent nowhere. Without a code, everything else stays here too.','Noden, medicijnitems, cash en het antwoord over de nucleaire zone. Het staat in deze browser en gaat nergens heen. Zonder code blijft ook al de rest hier.','Besoins, articles liés aux médicaments, espèces et réponse sur la zone nucléaire. Stocké dans ce navigateur et envoyé nulle part. Sans code, tout le reste demeure ici aussi.'],
 p2:['Household','Huishouden','Foyer'], p2d:['Kit list, ticks and household set-up, for people who have your household code. Encrypted on your device before it leaves.','Pakketlijst, vinkjes en samenstelling van het huishouden, voor mensen die jouw huishoudcode hebben. Versleuteld op je toestel voor het vertrekt.','Liste, coches et composition du foyer, pour les personnes qui ont votre code de foyer. Chiffré sur votre appareil avant de partir.'],
 p3:['Circle','Kring','Cercle'], p3d:['Only OK / need help / moving, readiness % and the rally point, for people who have your circle code. Encrypted the same way.','Alleen OK / hulp nodig / onderweg, paraatheid in % en het verzamelpunt, voor mensen die jouw kringcode hebben. Op dezelfde manier versleuteld.','Seulement OK / besoin d’aide / en déplacement, le % de préparation et le point de ralliement, pour les personnes qui ont votre code de cercle. Chiffré de la même façon.'],
 layerOn:['on','aan','actif'], layerOff:['off','uit','inactif'],
 shHouse:['Household sharing','Huishouden delen','Partage du foyer'], shCircle:['Circle','Kring','Cercle'],
 shHouseD:['People in your home share one kit list: what is bought and the household set-up. Needs, medicine items and cash stay on each device.','Mensen in jouw woning delen één pakketlijst: wat gekocht is en de samenstelling van het huishouden. Noden, medicijnitems en cash blijven op elk toestel.','Les personnes de votre logement partagent une seule liste : ce qui est acheté et la composition du foyer. Besoins, articles liés aux médicaments et espèces restent sur chaque appareil.'],
 shCircleD:['Family and friends see only your status, how ready your kit is and your rally point.','Familie en vrienden zien alleen je status, hoe paraat je pakket is en je verzamelpunt.','Famille et amis voient seulement votre statut, l’état de préparation de votre kit et votre point de ralliement.'],
 mkCode:['Create a code','Maak een code','Créer un code'], join:['Join','Deelnemen','Rejoindre'], orJoin:['Or join with a code you received','Of neem deel met een code die je kreeg','Ou rejoignez avec un code reçu'],
 codeHintH:['Give this code only to people who live with you. Anyone who has it can read and change the shared list.','Geef deze code alleen aan mensen die bij je wonen. Wie hem heeft, kan de gedeelde lijst lezen en wijzigen.','Ne donnez ce code qu’aux personnes qui vivent avec vous. Toute personne qui l’a peut lire et modifier la liste partagée.'],
 codeHintC:['Give this code to the family and friends you want in your circle. Say it or show it; do not post it in a public place.','Geef deze code aan de familie en vrienden die je in je kring wilt. Zeg of toon hem; zet hem niet op een openbare plek.','Donnez ce code à la famille et aux amis que vous voulez dans votre cercle. Dites-le ou montrez-le ; ne le publiez pas dans un lieu public.'],
 badCode:['That is not a valid code. A code has 16 letters and digits.','Dat is geen geldige code. Een code heeft 16 letters en cijfers.','Ce code n’est pas valide. Un code compte 16 lettres et chiffres.'],
 leave:['Leave','Verlaten','Quitter'], leaveSure:['Tap again to leave','Tik nogmaals om te verlaten','Touchez encore pour quitter'],
 members:['Members','Leden','Membres'], noMembers:['Nobody else yet.','Nog niemand anders.','Personne d’autre pour l’instant.'], someone:['Someone','Iemand','Quelqu’un'],
 ago:['{n} ago','{n} geleden','il y a {n}'], justNow:['just now','zonet','à l’instant'],
 st_ok:['OK','OK','OK'], st_help:['Need help','Hulp nodig','Besoin d’aide'], st_move:['Moving','Onderweg','En déplacement'],
 myStatus:['My status. Tap again to check in.','Mijn status. Tik opnieuw om je te melden.','Mon statut. Touchez encore pour vous signaler.'],
 rally:['Rally point','Verzamelpunt','Point de ralliement'], rallyPh:['A public place, not a home address','Een openbare plek, geen thuisadres','Un lieu public, pas une adresse privée'],
 ready:['{n}% ready','{n}% paraat','prêt à {n} %'], helpN:['Need help: {n}','Hulp nodig: {n}','Besoin d’aide : {n}'],
 syncOn:['Updates travel by themselves while this page is open in Claude.','Updates gaan vanzelf mee zolang deze pagina open is in Claude.','Les mises à jour partent seules tant que cette page est ouverte dans Claude.'],
 syncOff:['No automatic sync here. Send your update as a code through any channel: chat, e-mail or mesh radio.','Hier geen automatische sync. Stuur je update als code via eender welk kanaal: chat, e-mail of mesh-radio.','Pas de synchronisation automatique ici. Envoyez votre mise à jour sous forme de code par n’importe quel canal : messagerie, e-mail ou radio mesh.'],
 myUpdate:['My update as a code ({n} characters)','Mijn update als code ({n} tekens)','Ma mise à jour sous forme de code ({n} caractères)'], copy:['Copy','Kopiëren','Copier'], copied:['Copied.','Gekopieerd.','Copié.'], copyFail:['Select the code and copy it by hand.','Selecteer de code en kopieer hem met de hand.','Sélectionnez le code et copiez-le à la main.'],
 pasteLbl:['Paste an update you received','Plak een update die je kreeg','Collez une mise à jour reçue'], addUpd:['Add','Toevoegen','Ajouter'],
 updOk:['Update from {n} added.','Update van {n} toegevoegd.','Mise à jour de {n} ajoutée.'], updOld:['You already have this update or a newer one.','Je hebt deze update of een nieuwere al.','Vous avez déjà cette mise à jour ou une plus récente.'],
 updBad:['This update does not open with your code. Check that you both use the same code.','Deze update gaat niet open met jouw code. Controleer of jullie dezelfde code gebruiken.','Cette mise à jour ne s’ouvre pas avec votre code. Vérifiez que vous utilisez le même code.'],
 noCrypto:['Sharing is not available in this browser.','Delen is niet beschikbaar in deze browser.','Le partage n’est pas disponible dans ce navigateur.'],
 meshLong:['Long for one mesh radio message (aim for 200 characters or fewer). Shorten your name or rally point.','Lang voor één mesh-radiobericht (mik op 200 tekens of minder). Kort je naam of verzamelpunt in.','Long pour un seul message radio mesh (visez 200 caractères ou moins). Raccourcissez votre nom ou le point de ralliement.'],
 setup:['Set up →','Instellen →','Configurer →'],
 pxNote:['Prices: estimates of Nov 2026, moved with Belgium’s official price index (Eurostat, data to {m}). Since then: food {a}, pet food {b}, equipment {c}. Checked {d}. These are not shop prices.','Prijzen: schattingen van nov 2026, aangepast met de officiële Belgische prijsindex (Eurostat, data tot {m}). Sindsdien: eten {a}, dierenvoer {b}, materiaal {c}. Gecontroleerd op {d}. Dit zijn geen winkelprijzen.','Prix : estimations de nov. 2026, ajustées avec l’indice officiel des prix belge (Eurostat, données jusqu’à {m}). Depuis : alimentation {a}, nourriture pour animaux {b}, équipement {c}. Vérifié le {d}. Ce ne sont pas des prix en magasin.'],
 pxSrc:['Source','Bron','Source'],
 p4:['Public','Publiek','Public'], p4d:['Nothing personal, ever.','Nooit iets persoonlijks.','Jamais rien de personnel.'],
 chipA:['{n} adult','{n} volw.','{n} adulte'], chipO:['{n} 65+','{n} 65+','{n} 65+'], chipK:['{n} child','{n} kind','{n} enfant'], chipB:['{n} baby','{n} baby','{n} bébé'],
 summary:['Household summary','Overzicht huishouden','Résumé du foyer'], printed:['Printed {d}. Estimates: see sources in the project.','Afgedrukt {d}. Schattingen: zie bronnen in het project.','Imprimé le {d}. Estimations : voir les sources du projet.'],
 emergency:['Emergency: 112 · Info: be-alert.be · crisiscenter.be','Nood: 112 · Info: be-alert.be · crisiscentrum.be','Urgence : 112 · Info : be-alert.be · centredecrise.be'],
 perDay:['per day','per dag','par jour'], reset:['Clear all ticks','Alle vinkjes wissen','Effacer toutes les coches'], sure:['Tap again to clear','Tik nogmaals om te wissen','Touchez encore pour effacer'],
};
kitText();shopText();buyText();intelText();earlyText();setupText();pwaText();sharefileText();plainText();guideText();fourText();Object.assign(T,(window.OVRIN_AREAS||{}).t||{});
/* ---------- state (stored on this device only) ---------- */
const DEF={lang:(LANGS.includes((navigator.language||'en').slice(0,2))?(navigator.language||'en').slice(0,2):'en'),name:'',page:'ovrin',ed:'ovrin',
 h:{adults:1,older:0,kids:0,babies:0,flags:{preg:false,rx:false,fridge:false,device:false,mob:false},
    animals:[],
    heat:'gas',cooker:'electric',outdoor:'balcony',storage:'none',nuc:'unknown',car:false},
 ticks:{},tt:{},ht:0,me:'',px:null,country:'',de:true,q3:0,onbSeen:0,share:{house:'',circle:'',st:'ok',stT:0,rally:''},peers:{house:{},circle:{}}};
let S=JSON.parse(JSON.stringify(DEF));
try{const s=JSON.parse(localStorage.getItem('ovrin-sentinel-v1')||'null'); if(s&&s.h){S=Object.assign(S,s); S.h=Object.assign(JSON.parse(JSON.stringify(DEF.h)),s.h);}}catch(e){}
S.share=Object.assign({house:'',circle:'',st:'ok',stT:0,rally:''},S.share||{});S.peers={house:(S.peers&&S.peers.house)||{},circle:(S.peers&&S.peers.circle)||{}};
S.tt=S.tt||{};for(const k in S.ticks)if(!S.tt[k])S.tt[k]=1;
S.ed='ovrin';S.country=okCountry(S.country);if(typeof S.de!=='boolean')S.de=true;if(S.ht&&!S.q3)S.q3=1;if(S.howSeen||S.q3)S.onbSeen=1;  // people who already use the app skip the new onboarding (design plan P7)
let SAVE_FAIL=false;
const save=()=>{try{const v=JSON.stringify(S);localStorage.setItem('ovrin-sentinel-v1',v);if(localStorage.getItem('ovrin-sentinel-v1')!==v)throw new Error('read-back')}catch(e){SAVE_FAIL=true}syncSoon()};
const li=()=>LANGS.indexOf(S.lang);
const t=(k,v)=>{let s=T[k][li()]; if(v) for(const x in v) s=s.split('{'+x+'}').join(v[x]); return s};
const tr=a=>a[li()];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- household maths (rules and sources: docs/survival-kit, kit v2 brief §3.2; pet figures are estimates) ---------- */
const H=()=>S.h;
const persons=()=>H().adults+H().older+H().kids+H().babies;
const dogs=()=>H().animals.filter(a=>a.sp==='dog'), cats=()=>H().animals.filter(a=>a.sp==='cat');
const waterPeople=()=>persons()*3+H().babies*1;                       // 3 L per person per day; +1 L per baby for bottle feeds (est.)
const waterPets=()=>dogs().reduce((s,a)=>s+a.kg*0.1,0)+cats().reduce((s,a)=>s+a.kg*0.055,0);
const petKg=()=>dogs().reduce((s,a)=>s+70*Math.pow(a.kg,.75)*(a.stage==='young'?2:a.neut?1.6:1.8)/3600,0)
               +cats().reduce((s,a)=>s+70*Math.pow(a.kg,.75)*1.2/3800,0);       // kg of dry food per day (est.)
const r1=x=>Math.round(x*10)/10, r0=x=>Math.round(x);
const hasPets=()=>H().animals.length>0, outdoor=()=>H().outdoor!=='none';

/* ---------- the 13 weekly baskets ---------- */
/* item: id, w(eek), n[en,nl,fr], y[why en,nl,fr], c(ost fn → €; 0 = free), if(cond), q(quantity line fn), d(ays added to a meter) */
const foodQ=n=>()=>tr([`${n} days × ${persons()} = ${n*persons()} person-days of no-cook food`,`${n} dagen × ${persons()} = ${n*persons()} persoonsdagen eten zonder koken`,`${n} jours × ${persons()} = ${n*persons()} jours-personne sans cuisson`]);
const petQ=n=>()=>tr([`${r1(petKg()*n)} kg for ${n} days (${r1(petKg())} kg a day)`,`${r1(petKg()*n)} kg voor ${n} dagen (${r1(petKg())} kg per dag)`,`${r1(petKg()*n)} kg pour ${n} jours (${r1(petKg())} kg par jour)`]);
const waterQ=n=>()=>{const p=r0(waterPeople()*n),a=r0(waterPets()*n);return tr([`${p+a} L for ${n} days: ${p} L people`+(a?` · ${a} L animals`:''),`${p+a} L voor ${n} dagen: ${p} L mensen`+(a?` · ${a} L dieren`:''),`${p+a} L pour ${n} jours : ${p} L personnes`+(a?` · ${a} L animaux`:'')])};
const foodC=n=>()=>r0(25/7*n*persons()), petC=n=>()=>r0(petKg()*n*3.6);
const ITEMS=[
 {id:'bealert',w:1,n:['Register at be-alert.be','Schrijf je in op be-alert.be','Inscrivez-vous sur be-alert.be'],y:['Official alerts by text, straight from the authorities.','Officiële meldingen per sms, rechtstreeks van de overheid.','Alertes officielles par SMS, directement des autorités.'],c:()=>0},
 {id:'iodine',w:1,n:['Iodine tablets from a pharmacy','Jodiumtabletten bij de apotheek','Comprimés d’iode en pharmacie'],y:['Free with your ID. Over 40: ask your GP first. Take them only when the authorities say so.','Gratis met je identiteitskaart. Ouder dan 40: vraag eerst je huisarts. Neem ze alleen als de overheid het zegt.','Gratuits avec votre carte d’identité. Plus de 40 ans : demandez d’abord à votre médecin. À prendre seulement sur consigne des autorités.'],c:()=>0},
 {id:'maps',w:1,n:['Offline maps on your phone','Offline kaarten op je telefoon','Cartes hors ligne sur votre téléphone'],y:['Organic Maps is free; download Belgium while the internet works.','Organic Maps is gratis; download België zolang het internet werkt.','Organic Maps est gratuit ; téléchargez la Belgique tant qu’internet fonctionne.'],c:()=>0},
 {id:'water1',w:1,n:['Fill clean bottles with tap water','Vul schone flessen met kraanwater','Remplissez des bouteilles propres d’eau du robinet'],y:['Water comes first. Tap water in your own bottles costs nothing.','Water komt eerst. Kraanwater in eigen flessen kost niets.','L’eau d’abord. L’eau du robinet dans vos bouteilles ne coûte rien.'],c:()=>0,q:waterQ(7),d:{water:7}},
 {id:'host',w:1,if:hasPets,n:['Agree a place that takes you and your animals','Spreek een plek af waar jij en je dieren terechtkunnen','Convenez d’un lieu qui vous accueille avec vos animaux'],y:['Reception centres may refuse pets. Ask family or friends now.','Opvangcentra kunnen huisdieren weigeren. Vraag het nu aan familie of vrienden.','Les centres d’accueil peuvent refuser les animaux. Demandez maintenant à vos proches.'],c:()=>0},
 {id:'medres',w:1,if:()=>H().flags.rx,n:['Ask your GP about a one-month medicine reserve','Vraag je huisarts naar een reserve van één maand','Demandez à votre médecin une réserve d’un mois'],y:['Medicines cannot be replaced in a crisis.','Medicijnen zijn in een crisis niet te vervangen.','Les médicaments sont irremplaçables en crise.'],c:()=>0,d:{meds:30}},
 {id:'co',w:1,n:['CO alarm (EN 50291)','CO-melder (EN 50291)','Détecteur de CO (EN 50291)'],y:['In a blackout you use flames. CO kills silently. Never skimp on this.','Bij een stroompanne gebruik je vlammen. CO doodt geruisloos. Bespaar hier nooit op.','En panne de courant, on utilise des flammes. Le CO tue sans bruit. Ne rognez jamais là-dessus.'],c:()=>20},
 {id:'bleach',w:1,n:['Unscented bleach and a dropper','Ongeparfumeerd bleekwater en een druppelaar','Eau de Javel non parfumée et un compte-gouttes'],y:['Makes water safe for very little money.','Maakt water veilig voor heel weinig geld.','Rend l’eau sûre pour très peu d’argent.'],c:()=>4},
 {id:'jerry',w:1,n:['2 jerrycans of 10 L','2 jerrycans van 10 L','2 jerricans de 10 L'],y:['Easier to carry and stack than loose bottles.','Makkelijker te dragen en te stapelen dan losse flessen.','Plus faciles à porter et à empiler que des bouteilles.'],c:()=>15},
 {id:'radio',w:1,n:['FM radio, wind-up or battery','FM-radio, opwindbaar of op batterijen','Radio FM, à manivelle ou à piles'],y:['Official information when phones are down.','Officiële informatie als telefoons uitvallen.','L’information officielle quand les téléphones tombent.'],c:()=>20},

 {id:'lamp',w:2,n:['Headlamp and spare batteries','Hoofdlamp en reservebatterijen','Lampe frontale et piles de rechange'],y:['Light with both hands free; safe on stairs.','Licht met beide handen vrij; veilig op de trap.','De la lumière les mains libres ; sûr dans l’escalier.'],c:()=>15},
 {id:'pet1',w:2,if:hasPets,n:['Pet food: one week ahead','Dierenvoer: één week vooruit','Nourriture pour animaux : une semaine d’avance'],y:['Sized from each animal’s weight and age (estimate).','Berekend op gewicht en leeftijd van elk dier (schatting).','Calculé selon le poids et l’âge de chaque animal (estimation).'],c:petC(7),q:petQ(7),d:{petfood:7}},
 {id:'food1',w:2,n:['7 days of no-cook food','7 dagen eten zonder koken','7 jours de nourriture sans cuisson'],y:['About 2,200 kcal a day each: tins, crackers, nuts, peanut butter, UHT milk, a can opener.','Ongeveer 2.200 kcal per dag elk: blikken, crackers, noten, pindakaas, UHT-melk, een blikopener.','Environ 2 200 kcal par jour chacun : conserves, crackers, noix, beurre de cacahuète, lait UHT, un ouvre-boîte.'],c:foodC(7),q:foodQ(7),d:{food:7}},
 {id:'baby1',w:2,if:()=>H().babies>0,n:['Baby supplies for 7 days','Babyspullen voor 7 dagen','Nécessaire bébé pour 7 jours'],y:['Formula, bottles, nappies, wipes, rash cream; a manual breast pump as backup.','Flesvoeding, flessen, luiers, doekjes, zalf; een handkolf als reserve.','Lait infantile, biberons, couches, lingettes, crème ; un tire-lait manuel en secours.'],c:()=>30*H().babies},

 {id:'stove',w:3,if:outdoor,n:['Camping stove and 4 cartridges','Kampeervuurtje en 4 gasbusjes','Réchaud de camping et 4 cartouches'],y:['Outdoor use only: balcony or garden. Never indoors.','Alleen buiten gebruiken: balkon of tuin. Nooit binnen.','Usage extérieur uniquement : balcon ou jardin. Jamais à l’intérieur.'],c:()=>30},
 {id:'cold',w:3,if:()=>!outdoor(),n:['Plan cold meals only','Plan alleen koude maaltijden','Prévoyez des repas froids uniquement'],y:['With no outdoor space, no stove: never cook with flames indoors.','Zonder buitenruimte geen vuurtje: kook nooit met vlammen binnen.','Sans espace extérieur, pas de réchaud : ne cuisinez jamais à la flamme à l’intérieur.'],c:()=>0},
 {id:'toilet',w:3,n:['Emergency toilet: bucket with lid, strong bags, litter','Noodtoilet: emmer met deksel, stevige zakken, kattenbakvulling','Toilettes de secours : seau à couvercle, sacs solides, litière'],y:['Hygiene prevents illness when the water stops.','Hygiëne voorkomt ziekte als het water wegvalt.','L’hygiène évite les maladies quand l’eau s’arrête.'],c:()=>15},
 {id:'pb1',w:3,n:['Power bank, 20,000 mAh','Powerbank, 20.000 mAh','Batterie externe, 20 000 mAh'],y:['Keeps a phone and a mesh radio going for days.','Houdt een telefoon en een mesh-radio dagenlang aan.','Fait tenir un téléphone et une radio mesh plusieurs jours.'],c:()=>25,d:{power:3}},
 {id:'cooler',w:3,if:()=>H().flags.fridge,n:['Cooler and chemical ice packs','Koelbox en chemische koelpacks','Glacière et poches de froid chimiques'],y:['For medicines that must stay cold.','Voor medicijnen die koel moeten blijven.','Pour les médicaments à garder au frais.'],c:()=>15},
 {id:'devbat',w:3,if:()=>H().flags.device,n:['Spare battery for the medical device','Reservebatterij voor het medisch toestel','Batterie de rechange pour l’appareil médical'],y:['Ask your supplier what it needs and how long it lasts.','Vraag je leverancier wat nodig is en hoe lang het meegaat.','Demandez à votre fournisseur ce qu’il faut et l’autonomie.'],c:()=>0},
 {id:'catkit',w:3,if:()=>cats().length>0,n:['Cat carrier and extra litter','Kattenreismand en extra kattenbakvulling','Caisse de transport et litière supplémentaire'],y:['One carrier per cat, ready by the door.','Eén reismand per kat, klaar bij de deur.','Une caisse par chat, prête près de la porte.'],c:()=>25*cats().length},

 {id:'aid',w:4,n:['First-aid kit','EHBO-kit','Trousse de premiers secours'],y:['For cuts, burns and sprains when help is slow.','Voor snijwonden, brandwonden en verstuikingen als hulp traag is.','Pour coupures, brûlures et entorses quand les secours tardent.'],c:()=>15},
 {id:'petaid',w:4,if:hasPets,n:['Pet first-aid add-ons','EHBO-extra’s voor dieren','Compléments de premiers secours pour animaux'],y:['Vet wrap, saline, tick remover, thermometer.','Zelfklevend verband, zoutoplossing, tekentang, thermometer.','Bande cohésive, sérum physiologique, tire-tique, thermomètre.'],c:()=>10},
 {id:'smoke',w:4,n:['Smoke alarm, if missing','Rookmelder, als die ontbreekt','Détecteur de fumée, s’il manque'],y:['Candles and stoves raise the fire risk.','Kaarsen en vuurtjes verhogen het brandrisico.','Bougies et réchauds augmentent le risque d’incendie.'],c:()=>10},
 {id:'map',w:4,n:['Paper map of your region and a compass','Papieren kaart van je regio en een kompas','Carte papier de votre région et une boussole'],y:['Works with a dead phone.','Werkt ook met een lege telefoon.','Fonctionne même téléphone éteint.'],c:()=>20},
 {id:'bowls',w:4,if:hasPets,n:['Travel bowls for the animals','Reisbakjes voor de dieren','Gamelles de voyage pour les animaux'],y:['One per animal, in the grab-bag.','Eén per dier, in de vluchttas.','Une par animal, dans le sac d’évacuation.'],c:()=>3*H().animals.length},
 {id:'cash',w:4,n:['€100 in small notes','€100 in kleine biljetten','100 € en petites coupures'],y:['Savings, not spending. Card payments can fail. Legal ceiling for paying in cash: Belgium, not above €3,000 (law of 18 Sept 2017, art. 67); Netherlands, traders may not take €3,000 or more (Wwft art. 1f).','Sparen, geen uitgave. Kaartbetalingen kunnen uitvallen. Wettelijk plafond voor cash betalen: België, niet boven €3.000 (wet van 18 sept. 2017, art. 67); Nederland, handelaars mogen geen €3.000 of meer aannemen (Wwft art. 1f).','De l’épargne, pas une dépense. Les paiements par carte peuvent tomber. Plafond légal des paiements en espèces : Belgique, pas au-delà de 3 000 € (loi du 18 sept. 2017, art. 67) ; Pays-Bas, les commerçants ne peuvent accepter 3 000 € ou plus (Wwft art. 1f).'],c:()=>0},
 {id:'grab',w:4,n:['Pack the grab-bag','Maak de vluchttas klaar','Préparez le sac d’évacuation'],y:['Documents, medicines, water, torch, radio, chargers.','Documenten, medicijnen, water, zaklamp, radio, laders.','Documents, médicaments, eau, lampe, radio, chargeurs.'],c:()=>0},
 {id:'kidkit',w:4,if:()=>H().kids>0,n:['Comfort item, health booklet and vaccination record','Knuffel, gezondheidsboekje en vaccinatiekaart','Doudou, carnet de santé et carte de vaccination'],y:['Familiar things calm children.','Vertrouwde dingen stellen kinderen gerust.','Les objets familiers rassurent les enfants.'],c:()=>0},
 {id:'key',w:4,if:()=>H().older>0||H().flags.mob,n:['Give a spare key to someone you trust and plan your transport','Geef een reservesleutel aan iemand die je vertrouwt en plan je vervoer','Confiez un double des clés à une personne de confiance et prévoyez votre transport'],y:['One person who knows your kit and can reach you.','Eén persoon die je pakket kent en je kan bereiken.','Une personne qui connaît votre kit et peut vous rejoindre.'],c:()=>0},

 {id:'bag',w:5,n:['Sleeping bags, second-hand first','Slaapzakken, eerst tweedehands','Sacs de couchage, d’occasion d’abord'],y:['Gas boilers, heat pumps and electric heaters all stop in a blackout. Sleep warm in one room.','Gasketels, warmtepompen en elektrische verwarming vallen allemaal uit. Slaap warm in één kamer.','Chaudières au gaz, pompes à chaleur et chauffages électriques s’arrêtent tous. Dormez au chaud dans une seule pièce.'],c:()=>20*persons(),q:()=>tr([`${persons()} needed`,`${persons()} nodig`,`${persons()} nécessaires`])},
 {id:'wool',w:5,n:['Wool or fleece layers, hat, gloves, thick socks','Wol- of fleecelagen, muts, handschoenen, dikke sokken','Couches en laine ou polaire, bonnet, gants, grosses chaussettes'],y:['Cheaper and safer than any fuel heater.','Goedkoper en veiliger dan elke brandstofkachel.','Moins cher et plus sûr que tout chauffage à combustible.'],c:()=>15*persons()},
 {id:'coats',w:5,if:()=>dogs().length>0,n:['Dog coats','Hondenjassen','Manteaux pour chiens'],y:['A precaution for short-coated dogs in an unheated home.','Een voorzorg voor kortharige honden in een onverwarmde woning.','Une précaution pour les chiens à poil court dans un logement non chauffé.'],c:()=>15*dogs().length},

 {id:'filter',w:6,n:['Hollow-fibre water filter','Holle-vezel waterfilter','Filtre à eau à fibres creuses'],y:['Water beyond what you can store. Never skimp on this.','Water voorbij wat je kan opslaan. Bespaar hier nooit op.','De l’eau au-delà de vos réserves. Ne rognez jamais là-dessus.'],c:()=>30,d:{water:16}},
 {id:'water2',w:6,n:['2 more jerrycans; store a second week of water','Nog 2 jerrycans; sla een tweede week water op','2 jerricans de plus ; stockez une deuxième semaine d’eau'],y:['Cap stored water at 14 days; after that, filter and bleach.','Sla maximaal 14 dagen water op; daarna filteren en bleekwater.','Limitez le stock à 14 jours ; ensuite, filtre et Javel.'],c:()=>15,q:waterQ(14),d:{water:7}},
 {id:'pharm',w:6,n:['Pharmacy top-up','Aanvulling bij de apotheek','Complément en pharmacie'],y:['Painkillers, rehydration salts, anti-diarrhoea.','Pijnstillers, rehydratatiezout, middel tegen diarree.','Antidouleurs, sels de réhydratation, antidiarrhéique.'],c:()=>15},

 {id:'food2',w:7,n:['Second week of food','Tweede week eten','Deuxième semaine de nourriture'],y:['Oats, couscous, red lentils, rice, tins.','Havermout, couscous, rode linzen, rijst, blikken.','Flocons d’avoine, couscous, lentilles corail, riz, conserves.'],c:foodC(7),q:foodQ(7),d:{food:7}},
 {id:'pet2',w:7,if:hasPets,n:['Pet food: second week','Dierenvoer: tweede week','Nourriture pour animaux : deuxième semaine'],y:['Rotate: feed the oldest bag first.','Roteer: geef eerst de oudste zak.','Faites tourner : le sac le plus ancien d’abord.'],c:petC(7),q:petQ(7),d:{petfood:7}},
 {id:'pb2',w:7,n:['Second power bank','Tweede powerbank','Deuxième batterie externe'],y:['One charges while the other is in use.','De ene laadt terwijl de andere in gebruik is.','L’une charge pendant que l’autre sert.'],c:()=>25,d:{power:3}},
 {id:'wifiups',w:7,n:['Mini DC UPS for the internet box (keeps home Wi-Fi up during a power cut)','Mini-DC-UPS voor de internetbox (houdt de wifi thuis aan tijdens een stroompanne)','Mini-onduleur DC pour la box internet (garde le Wi-Fi allumé pendant une panne de courant)'],
  y:['Read the label on your box’s adapter first: the UPS must match its voltage and give at least its current. Aim for 3–6 hours of Wi-Fi. Without it the box stops with the power (Proximus).','Lees eerst het label op de adapter van je box: de UPS moet dezelfde spanning hebben en minstens evenveel stroom leveren. Mik op 3–6 uur wifi. Zonder UPS valt de box samen met de stroom uit (Proximus).','Lisez d’abord l’étiquette de l’adaptateur de votre box : l’onduleur doit avoir la même tension et fournir au moins son courant. Visez 3 à 6 heures de Wi-Fi. Sans lui, la box s’arrête avec le courant (Proximus).'],c:()=>25},

 {id:'solar',w:8,n:['USB solar panel, 20–28 W','USB-zonnepaneel, 20–28 W','Panneau solaire USB, 20–28 W'],y:['Phone power that does not run out. Works best outdoors; weaker behind glass.','Stroom voor je telefoon die niet opraakt. Werkt best buiten; zwakker achter glas.','De l’énergie pour le téléphone qui ne s’épuise pas. Mieux dehors ; plus faible derrière une vitre.'],c:()=>50,d:{power:24}},

 {id:'rain',w:9,if:outdoor,n:['Tarp, 2 lidded buckets, coffee filters','Zeil, 2 emmers met deksel, koffiefilters','Bâche, 2 seaux à couvercle, filtres à café'],y:['Collect rainwater, then filter and treat it.','Vang regenwater op, filter en behandel het daarna.','Récupérez l’eau de pluie, puis filtrez et traitez-la.'],c:()=>23},
 {id:'fire',w:9,n:['Fire blanket','Blusdeken','Couverture anti-feu'],y:['Puts out a pan or candle fire in seconds.','Dooft een pan- of kaarsbrand in seconden.','Éteint un feu de casserole ou de bougie en quelques secondes.'],c:()=>15},
 {id:'batt',w:9,n:['Spare batteries','Reservebatterijen','Piles de rechange'],y:['For the radio, headlamp and alarms.','Voor radio, hoofdlamp en melders.','Pour la radio, la frontale et les détecteurs.'],c:()=>10},
 {id:'hyg',w:9,n:['Soap, toothpaste, no-rinse wipes','Zeep, tandpasta, doekjes zonder spoelen','Savon, dentifrice, lingettes sans rinçage'],y:['Staying clean keeps you healthy and steady.','Proper blijven houdt je gezond en rustig.','Rester propre, c’est rester en bonne santé et serein.'],c:()=>10},

 {id:'pack',w:10,n:['Large light backpack, second-hand','Grote lichte rugzak, tweedehands','Grand sac à dos léger, d’occasion'],y:['Pack it and weigh it; keep it light enough to walk an hour.','Pak hem in en weeg hem; licht genoeg om een uur te stappen.','Remplissez-le et pesez-le ; assez léger pour marcher une heure.'],c:()=>30},
 {id:'gas2',w:10,if:outdoor,n:['4 more gas cartridges','Nog 4 gasbusjes','4 cartouches de gaz en plus'],y:['Hot food and boiled water for longer.','Langer warm eten en gekookt water.','Repas chauds et eau bouillie plus longtemps.'],c:()=>10},
 {id:'toilet2',w:10,n:['More bags and litter for the toilet','Meer zakken en vulling voor het toilet','Plus de sacs et de litière pour les toilettes'],y:['A month uses more than you expect.','Een maand verbruikt meer dan je denkt.','Un mois en consomme plus qu’on ne croit.'],c:()=>10},

 {id:'food3',w:11,n:['Third week of food','Derde week eten','Troisième semaine de nourriture'],y:['Cheap dry staples you already eat.','Goedkope droge basis die je al eet.','Des produits secs bon marché que vous mangez déjà.'],c:foodC(7),q:foodQ(7),d:{food:7}},
 {id:'pet3',w:11,if:hasPets,n:['Pet food: third week','Dierenvoer: derde week','Nourriture pour animaux : troisième semaine'],y:['Check the dates on the older bags.','Controleer de data op de oudere zakken.','Vérifiez les dates des sacs plus anciens.'],c:petC(7),q:petQ(7),d:{petfood:7}},

 {id:'food4',w:12,n:['Last 9 days of food','Laatste 9 dagen eten','Les 9 derniers jours de nourriture'],y:['That makes 30 days.','Dat maakt 30 dagen.','Cela fait 30 jours.'],c:foodC(9),q:foodQ(9),d:{food:9}},
 {id:'pet4',w:12,if:hasPets,n:['Pet food: last 9 days','Dierenvoer: laatste 9 dagen','Nourriture pour animaux : 9 derniers jours'],y:['That makes 30 days.','Dat maakt 30 dagen.','Cela fait 30 jours.'],c:petC(9),q:petQ(9),d:{petfood:9}},

 {id:'gas3',w:13,if:outdoor,n:['4 more gas cartridges','Nog 4 gasbusjes','4 cartouches de gaz en plus'],y:['The last top-up for the month.','De laatste aanvulling voor de maand.','Le dernier complément pour le mois.'],c:()=>10},
 {id:'morale',w:13,n:['Books, cards, a game','Boeken, kaarten, een spel','Livres, cartes, un jeu'],y:['Long dark evenings are easier with something to do.','Lange donkere avonden gaan beter met iets om handen.','Les longues soirées sans lumière passent mieux avec une occupation.'],c:()=>10},
 {id:'toys',w:13,if:hasPets,n:['Chew toy and lick mat','Kauwspeeltje en likmat','Jouet à mâcher et tapis de léchage'],y:['Bored animals get stressed indoors.','Verveelde dieren raken binnen gestrest.','Un animal qui s’ennuie stresse à l’intérieur.'],c:()=>15},
 {id:'bleach2',w:13,n:['Fresh bleach','Vers bleekwater','Javel fraîche'],y:['Bleach loses strength; replace it yearly.','Bleekwater verliest kracht; vervang het jaarlijks.','La Javel perd en force ; remplacez-la chaque année.'],c:()=>2},
];
kitSetup();
const WTITLE={1:['Free steps, CO alarm, water, radio','Gratis stappen, CO-melder, water, radio','Gestes gratuits, détecteur CO, eau, radio'],2:['Light and a first week of food','Licht en een eerste week eten','Lumière et première semaine de nourriture'],3:['Cooking, toilet, power','Koken, toilet, stroom','Cuisson, toilettes, énergie'],4:['First aid, map, grab-bag','EHBO, kaart, vluchttas','Premiers secours, carte, sac d’évacuation'],5:['Staying warm','Warm blijven','Rester au chaud'],6:['Water for longer','Langer water','De l’eau plus longtemps'],7:['Second week of food','Tweede week eten','Deuxième semaine de nourriture'],8:['Solar power','Zonne-energie','Énergie solaire'],9:['Rain, fire safety, hygiene','Regen, brandveiligheid, hygiëne','Pluie, sécurité incendie, hygiène'],10:['Backpack and refills','Rugzak en aanvullingen','Sac à dos et recharges'],11:['Third week of food','Derde week eten','Troisième semaine de nourriture'],12:['Food to 30 days','Eten tot 30 dagen','Nourriture jusqu’à 30 jours'],13:['Morale and last top-ups','Moreel en laatste aanvullingen','Moral et derniers compléments']};
const TIER={1:7,5:14,9:21,12:30};
const START=new Date(2026,10,7);
/* Each household's plan starts on its own first visit; a household that already used the app keeps the original start. */
if(!S.start){S.start=(S.ht||Object.keys(S.ticks).length)?+START:Date.now();try{localStorage.setItem('ovrin-sentinel-v1',JSON.stringify(S))}catch(e){}}
const curWeek=()=>Math.min(13,Math.max(1,Math.floor((Date.now()-S.start)/6048e5)+1));
const wItems=w=>ITEMS.filter(i=>i.w===w&&(!i.if||i.if()));
const allItems=()=>ITEMS.filter(i=>!i.if||i.if());
const wLeft=w=>wItems(w).filter(i=>!S.ticks[i.id]);
/* ---------- prices: base estimates × official index factor per category (from the Sentinel feed; last known is kept) ---------- */
for(const i of ITEMS)i.k=/^food\d/.test(i.id)?'food':/^pet\d/.test(i.id)?'pet':'goods';
const okPx=p=>{if(!p||typeof p!=='object'||!p.cats||!/^\d{4}-\d\d-\d\d$/.test(p.checked||''))return null;const cats={};
 for(const k of['food','pet','goods']){const c=p.cats[k];if(c&&typeof c.f==='number'&&c.f>.5&&c.f<2&&/^\d{4}-\d\d$/.test(c.m||''))cats[k]={f:c.f,m:c.m}}
 return Object.keys(cats).length?{checked:p.checked,cats,u:/^https:\/\/ec\.europa\.eu\//.test(p.u||'')?p.u:''}:null};
let PXLIVE=false;S.px=okPx(S.px);
const pf=k=>S.px&&S.px.cats[k]?S.px.cats[k].f:1;
const cost=i=>{const b=i.c();return b?Math.max(1,r0(b*pf(i.k))):0};
const pctTxt=f=>{const v=Math.round((f-1)*1000)/10;return (v>0?'+':v<0?'−':'')+String(Math.abs(v)).replace('.',S.lang==='en'?'.':',')+(S.lang==='fr'?' %':'%')};
function priceNote(){const p=S.px;if(!p)return t('est');const ms=Object.values(p.cats).map(c=>c.m).sort(),fmt=d=>new Date(d).toLocaleDateString(S.lang,{day:'numeric',month:'short',year:'numeric'});
 return (PXLIVE?'':t('lastKnown')+'. ')+t('pxNote',{m:new Date(ms[ms.length-1]+'-15').toLocaleDateString(S.lang,{month:'short',year:'numeric'}),a:pctTxt(pf('food')),b:pctTxt(pf('pet')),c:pctTxt(pf('goods')),d:fmt(p.checked)})+(p.u?` <a href="${esc(p.u)}" target="_blank" rel="noopener">${t('pxSrc')}</a>`:'')}
const wCost=w=>wLeft(w).reduce((s,i)=>s+cost(i),0);
const meters=()=>{const m={water:0,food:0,petfood:0,meds:0,power:0};
  for(const i of allItems()) if(S.ticks[i.id]&&i.d) for(const k in i.d) m[k]+=i.d[k];
  if(!hasPets()) delete m.petfood; if(!H().flags.rx) delete m.meds;
  for(const k in m) m[k]=Math.min(30,m[k]); return m};
const weakest=()=>{const m=meters();let k=Object.keys(m).sort((a,b)=>m[a]-m[b])[0];return{k,d:m[k]}};

/* ---------- Sentinel snapshot (from monitor/latest-report.md, 10 Nov 2026 05:12 UTC) ---------- */
const SENT={level:1,at:{en:'10 Nov 2026, 06:12',nl:'10 nov 2026, 06:12',fr:'10 nov. 2026, 06:12'},sigs:[
 {lv:2,dom:'economy',g:'B2 · MEASURED',u:'https://fred.stlouisfed.org/series/PNGASEUUSDM',n:['EU natural gas price: +69% in 3 months, +134% in a year','EU-gasprijs: +69% in 3 maanden, +134% in een jaar','Prix du gaz UE : +69 % en 3 mois, +134 % en un an']},
 {lv:2,dom:'cyber',g:'B1 · OFFICIAL',u:'https://ccb.belgium.be/advisories',n:['Belgian cyber centre warning: attacks across Europe on remote controllers of refrigeration installations','Waarschuwing Centrum voor Cybersecurity België: aanvallen in Europa op de afstandsbesturing van koelinstallaties','Avertissement du Centre pour la Cybersécurité Belgique : attaques en Europe contre les commandes à distance d’installations frigorifiques']},
 {lv:1,dom:'health',g:'B2 · OFFICIAL',u:'https://www.who.int/emergencies/disease-outbreak-news',n:['WHO: Ebola (Bundibugyo) in DR Congo, Kenya and Nigeria; Shamonda virus in a human in France','WHO: ebola (Bundibugyo) in DR Congo, Kenia en Nigeria; Shamonda-virus bij een mens in Frankrijk','OMS : Ebola (Bundibugyo) en RD Congo, au Kenya et au Nigeria ; virus Shamonda chez un humain en France']},
 {lv:1,dom:'disaster',g:'B2 · OFFICIAL',u:'https://www.gdacs.org',n:['Drought ongoing across Europe, Belgium included','Aanhoudende droogte in Europa, ook in België','Sécheresse en cours en Europe, Belgique comprise']},
 {lv:1,dom:'economy',g:'B2 · MEASURED',u:'https://fred.stlouisfed.org/series/PWHEAMTUSDM',n:['Wheat +57% and maize +20% in a year','Tarwe +57% en maïs +20% in een jaar','Blé +57 % et maïs +20 % en un an']},
]};
/* ---------- live Sentinel data: Google Drive connector (published page) or live.js (local file) ---------- */
let LIVE=null,liveErr='',UNVERIFIED=false,feedReason='';
/* Where the live app is published (signed feed, no account). Inside claude.ai the page links here instead of
   reading a cloud drive: the owner 2026-12-01, "will other users also need to do this??? ... I dont believe it is!!!". */
const HOSTED=['https://ovrin-umber.vercel.app/'];  // the backup copy's address holds the owner's account name, so the published page names only this one
const cur=()=>LIVE||SENT;
const sigT=s=>(S.lang!=='en'&&s[S.lang])||(S.lang!=='en'&&/^News \([\w -]+\): /.test(s.t||'')?s.t.replace(/^News \(([\w -]+)\): /,S.lang==='fr'?'Actualité ($1) : ':'Nieuws ($1): '):'')||s.t||tr(s.n);
const ageMin=()=>LIVE?Math.round((Date.now()-new Date(LIVE.updated))/6e4):0;
const stale=()=>!!LIVE&&ageMin()>90;  // one missed hourly publish is not a dead monitor
const dur=m=>m<90?m+' min':m<2880?Math.round(m/60)+' h':Math.round(m/1440)+' d';
const clampLv=x=>Math.max(0,Math.min(3,x|0));
/* p = when the source published it (pk 't' = date and time, 'd' = date only); f = when Sentinel first saw it. */
const okWhen=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d(T\d\d:\d\dZ)?$/.test(x)&&!isNaN(new Date(x))?x:'';
const okSig=s=>({lv:clampLv(s.lv),dom:String(s.dom||''),t:String(s.t||''),nl:typeof s.nl==='string'?s.nl:'',fr:typeof s.fr==='string'?s.fr:'',u:String(s.u||''),code:'',type:String(s.type||''),g:String(s.type||''),p:okWhen(s.p),pk:s.pk==='t'?'t':'d',f:okWhen(s.f),pl:okPlace(s.place),old:s.old_data===true||s.old===1});
/* Fields the introduction needs: theme, number of outlets, independent confirmation, copied-text flag. */
const okMore=s=>({th:/^[a-z_]{1,20}$/.test(s.th||'')?s.th:'',or:Math.max(0,Math.min(999,s.origins|0)),co:s.corroborated===true,cp:Array.isArray(s.flags)&&s.flags.some(f=>/copied/i.test(String(f)))});
const okDays=a=>Array.isArray(a)?a.filter(d=>d&&/^\d{4}-\d\d-\d\d$/.test(d.d)&&Array.isArray(d.sigs)).slice(0,14).map(d=>({d:d.d,max:clampLv(d.max),n:d.n|0,sigs:d.sigs.filter(s=>s&&typeof s.t==='string').slice(0,45).map(s=>Object.assign(okSig(s),okMore(s))),calm:(Array.isArray(d.calm)?d.calm:[]).filter(s=>s&&typeof s.t==='string').slice(0,120).map(s=>Object.assign(okSig(s),okMore(s),{lv:0}))})):[];
/* Measured price outlook from Sentinel's report: plain text per language, shown as text only. */
const okOutlook=o=>o&&typeof o.en==='string'?{en:o.en.slice(0,400),nl:typeof o.nl==='string'?o.nl.slice(0,400):'',fr:typeof o.fr==='string'?o.fr.slice(0,400):''}:null;
function outlookCard(){const o=LIVE&&LIVE.outlook;if(!o)return '';const txt=(S.lang!=='en'&&o[S.lang])||o.en,pl=outlookPlain(o);
 return `<div class="card"><span class="lbl">${t('priceOutlook')}</span><p>${esc(pl||txt)}</p>${pl?`<details class="more"><summary>${t('olRaw')}</summary><p class="muted" style="font-size:14px">${esc(txt)}</p></details>`:''}</div>`}
/* How many sources failed the last scan: shown on both level tiles, so a calm level is never a silent all-clear. */
const failN=()=>LIVE&&Array.isArray(LIVE.failing)?LIVE.failing.length:0;
/* Fact checks and failing sources from the feed, kept for Ask Ovrin (four.js): plain strings only, links https only, capped. */
const VERD=['TRUE','FALSE','PARTLY','NOT CONFIRMED'],strs=(a,n,m)=>Array.isArray(a)?a.filter(x=>typeof x==='string').slice(0,n).map(x=>x.slice(0,m)):[];
const okChecks=c=>{c=c&&typeof c==='object'?c:{};return {feeds:(Array.isArray(c.feeds)?c.feeds:[]).slice(0,60).map(f=>({name:String((f&&f.name)||'').slice(0,80)})),
 claims:(Array.isArray(c.claims)?c.claims:[]).filter(x=>x&&typeof x.q==='string'&&typeof x.a==='string').slice(0,60).map(x=>({id:String(x.id||'').slice(0,40),rumour:x.rumour===true,q:x.q.slice(0,400),a:x.a.slice(0,800),v:VERD.includes(x.v)?x.v:'NOT CONFIRMED',
  match:strs(x.match,20,400),must:strs(x.must,10,60),ev:(Array.isArray(x.ev)?x.ev:[]).filter(e=>e&&typeof e.p==='string').slice(0,8).map(e=>({p:e.p.slice(0,120),u:/^https:\/\//.test(e.u||'')?String(e.u).slice(0,400):''}))}))}};
const okFailing=a=>(Array.isArray(a)?a:[]).filter(x=>x&&typeof x.name==='string').slice(0,30).map(x=>({name:x.name.slice(0,80)}));
function setLive(d){if(!d||typeof d.level!=='number'||!Array.isArray(d.sigs)||isNaN(new Date(d.updated)))return;
 const prevLv=LIVE?LIVE.level:null;
 LIVE={level:clampLv(d.level),updated:d.updated,count:d.count|0,unverified:!!d.unverified,rolledBack:!!d.rolledBack,sigs:d.sigs.filter(s=>s&&typeof s.t==='string').map(s=>({id:String(s.id||''),lv:clampLv(s.lv),dom:String(s.dom||''),t:s.t,nl:typeof s.nl==='string'?s.nl:'',fr:typeof s.fr==='string'?s.fr:'',u:String(s.u||''),code:String(s.code||''),type:String(s.type||''),p:okWhen(s.p),pk:s.pk==='t'?'t':'d',f:okWhen(s.f),b:s.bucket==='macro'||s.bucket==='global_watch'?s.bucket:'',pl:okPlace(s.place),old:s.old_data===true||s.old===1,...okMore(s)})),days:okDays(d.days)};
 LIVE.checked=(Array.isArray(d.checked)?d.checked:[]).filter(s=>s&&typeof s.t==='string').slice(0,120).map(s=>Object.assign(okSig(s),{lv:0},okMore(s)));
 LIVE.basis=Array.isArray(d.level_basis)?d.level_basis.filter(b=>b&&typeof b.theme==='string').slice(0,12).map(b=>({theme:String(b.theme).slice(0,40),domains:b.domains&&typeof b.domains==='object'?b.domains:{},ids:Array.isArray(b.ids)?b.ids.filter(x=>typeof x==='string').slice(0,60):[]})):[];
 LIVE.outlook=okOutlook(d.outlook);LIVE.early=okEarly(d.early);LIVE.checks=okChecks(d.checks);LIVE.failing=okFailing(d.failing);LIVE.be=okBe(d.belgium);
 const px=okPx(d.prices);if(px){S.px=px;PXLIVE=true}
 noteLevel(prevLv,LIVE.level);
 try{localStorage.setItem('ovrin.feed.last',JSON.stringify({updated:LIVE.updated,level:LIVE.level}))}catch(e){}
 liveErr='';softRender()}
function lastFeed(){try{const x=JSON.parse(localStorage.getItem('ovrin.feed.last')||'null');return x&&typeof x.updated==='string'?x:null}catch(e){return null}}
function liveNote(){let s,dot='';
 if(!LIVE)s=t('snapshot',{d:SENT.at[S.lang]});
 else{const age=ageMin(),when=new Date(LIVE.updated).toLocaleString(S.lang,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  /* The feed is published hourly: 56-90 min is normal cadence, not a dead monitor. */
  s=age>90?t('liveStale',{d:when,n:dur(age)}):age>55?t('liveDelayed',{d:when,n:dur(age)}):t('liveOk',{d:when});if(S.lang!=='en')s+=' '+t('mt');dot=`<span class="dot" style="background:${age>90?'var(--ignite)':'var(--mint)'}"></span> `}
 const x=liveErr==='hosted'?`<p class="muted" style="font-size:14px">${t('openLive')} <a href="${HOSTED[0]}" target="_blank" rel="noopener">${HOSTED[0].replace(/^https:\/\/|\/$/g,'')}</a></p>`:liveErr==='refused'?`<p role="status" style="font-size:14px">${t('feedRefused')}</p>`:'';
 return `<p class="muted" style="font-size:14px">${dot}${s}</p>${x}`}
const DO={
 1:[['Check this week’s basket and tick what you have.','Charge the power banks.','Check the dates on water and tins.'],['Bekijk het mandje van deze week en vink af wat je hebt.','Laad de powerbanks op.','Controleer de data op water en blikken.'],['Regardez le panier de la semaine et cochez ce que vous avez.','Chargez les batteries externes.','Vérifiez les dates de l’eau et des conserves.']],
 2:[['Fill every water container now.','Buy the open food, pet food and medicine items today.','Take out cash in small notes.','Charge everything; put your animals’ host on standby.'],['Vul nu alle waterhouders.','Koop vandaag de open items voor eten, dierenvoer en medicijnen.','Haal cash af in kleine biljetten.','Laad alles op; verwittig de opvang voor je dieren.'],['Remplissez tous les récipients d’eau maintenant.','Achetez aujourd’hui les articles ouverts : vivres, nourriture pour animaux, médicaments.','Retirez des espèces en petites coupures.','Chargez tout ; prévenez l’accueil prévu pour vos animaux.']],
 3:[['Follow official instructions: BE-Alert and FM radio.','Put the grab-bag by the door.','Stay inside unless told to leave; check in with your circle at 08:00 and 20:00.'],['Volg de officiële instructies: BE-Alert en FM-radio.','Zet de vluchttas bij de deur.','Blijf binnen tenzij anders gezegd; meld je bij je kring om 08:00 en 20:00.'],['Suivez les consignes officielles : BE-Alert et radio FM.','Posez le sac d’évacuation près de la porte.','Restez à l’intérieur sauf consigne contraire ; contactez votre cercle à 08 h et 20 h.']],
};
const SEVC=['var(--mint)','var(--sky)','var(--ignite)','var(--flare)'];

/* ---------- sharing: household and circle ----------
   One sealed payload per layer, two ways to carry it: automatic sync (the artifact's shared store, where the
   viewer may write) or a code the person sends through any channel. Sealing is AES-GCM with a key derived from
   the 16-character code, done on this device: the store and anyone without the code see only ciphertext.
   Never shared: health flags, the items they unlock, cash, the nuclear-zone answer. */
const PRIV=new Set(['medres','cooler','devbat','key','cash','pay2']);
const IDS=new Set(ITEMS.map(i=>i.id));
const ALPHA='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const CAN=!!(window.crypto&&crypto.subtle&&crypto.getRandomValues);
const enc=new TextEncoder(),dec=new TextDecoder();
const b64=u=>{let x='';for(const b of u)x+=String.fromCharCode(b);return btoa(x).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ub64=x=>Uint8Array.from(atob(x.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
function newCode(){let c='';while(c.length<16){for(const b of rnd(32))if(b<248&&c.length<16)c+=ALPHA[b%31]}return c}
const normCode=x=>{const c=String(x||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return /^[A-HJKMNP-Z2-9]{16}$/.test(c)?c:''};
const showCode=c=>c.replace(/(.{4})(?=.)/g,'$1-');
const KEYS={};
async function keyOf(L){const c=S.share[L];if(!c||!CAN)return null;const id=L+c;
 if(!KEYS[id])KEYS[id]=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',enc.encode('ovrin-sentinel|'+L+'|'+c)),'AES-GCM',false,['encrypt','decrypt']);return KEYS[id]}
async function seal(L,o){const k=await keyOf(L);if(!k)return'';const iv=rnd(12),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,enc.encode(JSON.stringify(o))));
 const out=new Uint8Array(12+ct.length);out.set(iv);out.set(ct,12);return b64(out)}
async function unseal(L,x){try{const k=await keyOf(L),u=ub64(x);return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},k,u.slice(12))))}catch(e){return null}}
const readyPct=()=>{const a=allItems();return a.length?Math.round(a.filter(i=>S.ticks[i.id]).length/a.length*100):0};
const HKEYS=['adults','older','kids','babies'],HSEL={heat:['gas','electric','heatpump','wood','district'],cooker:['gas','electric'],outdoor:['none','balcony','garden'],storage:['none','cupboard','cellar']};
function payload(L){const n=(S.name||'').slice(0,20);
 if(L==='circle')return[1,S.me,n,STCODE[S.share.st]||'o',readyPct(),S.share.rally.slice(0,50),Math.round((S.share.stT||0)/1000)];   // short on purpose: must fit one mesh radio message
 const k={},h=H();for(const id in S.tt)if(!PRIV.has(id)&&IDS.has(id))k[id]=[S.ticks[id]||'',S.tt[id]];
 const pl=window.OvrinEscape&&window.OvrinEscape.places?window.OvrinEscape.places.raw():{p:{},t:0};
 return{v:1,id:S.me,n,pl:pl.p,plt:pl.t,ht:S.ht||0,h:{adults:h.adults,older:h.older,kids:h.kids,babies:h.babies,animals:h.animals,heat:h.heat,cooker:h.cooker,outdoor:h.outdoor,storage:h.storage,car:!!h.car},k}}
const int=(x,a,b)=>Math.max(a,Math.min(b,Math.round(+x)||0)),str=(x,n)=>String(x==null?'':x).slice(0,n);
/* Take a peer's payload. Everything in it is checked: it comes from someone else's device. Returns 1 new, 0 nothing new, -1 invalid. */
function take(L,o,via){if(L==='circle'&&Array.isArray(o))o={v:o[0],id:o[1],n:o[2],st:{o:'ok',h:'help',m:'move','1':'p1','2':'p2'}[o[3]],p:o[4],r:o[5],ts:(+o[6]||0)*1000};
 if(!o||o.v!==1||typeof o.id!=='string'||!/^[0-9a-f]{8}$/.test(o.id)||o.id===S.me)return -1;
 const now=Date.now()+3e5,P=S.peers[L],old=P[o.id];
 if(!old&&Object.keys(P).length>=30)return -1;
 if(L==='circle'){const ts=Math.min(+o.ts||0,now);if(old&&old.ts>=ts){old.via=via;return 0}
  P[o.id]={n:str(o.n,20),st:['ok','help','move','p1','p2'].includes(o.st)?o.st:'ok',p:int(o.p,0,100),r:str(o.r,50),ts,via};return 1}
 const t0=Math.min(+o.t||0,now);if(old&&old.ts>=t0){old.via=via;return 0}
 P[o.id]={n:str(o.n,20),ts:t0,via};
 if(o.k&&typeof o.k==='object')for(const id in o.k){const e=o.k[id];if(!IDS.has(id)||PRIV.has(id)||!Array.isArray(e))continue;const ts=Math.min(+e[1]||0,now);
  if(ts>(S.tt[id]||0)){S.tt[id]=ts;if(e[0]==='b'||e[0]==='h')S.ticks[id]=e[0];else delete S.ticks[id]}}
 if(o.pl&&window.OvrinEscape&&window.OvrinEscape.places)window.OvrinEscape.places.setAll(o.pl,o.plt);
 const ht=Math.min(+o.ht||0,now),h=o.h;
 if(h&&typeof h==='object'&&ht>(S.ht||0)){const m=H();for(const k of HKEYS)m[k]=int(h[k],0,12);if(!persons())m.adults=1;
  for(const k in HSEL)if(HSEL[k].includes(h[k]))m[k]=h[k];m.car=!!h.car;
  if(Array.isArray(h.animals))m.animals=h.animals.slice(0,10).filter(a=>a&&typeof a==='object').map(a=>({sp:a.sp==='cat'?'cat':'dog',kg:Math.max(1,Math.min(90,parseFloat(a.kg)||1)),stage:['adult','young','senior'].includes(a.stage)?a.stage:'adult',neut:!!a.neut}));
  S.ht=ht}
 return 1}
const OUT={house:'',circle:''},SIG={house:'',circle:''},MSG={house:'',circle:''},SNAP={house:[],circle:[]};
let DB=null,UID=null,syncOk=false,pushQ=Promise.resolve(),syncTimer=0,pend=false,leaveArmed={house:0,circle:0};
function softRender(){const a=document.activeElement;
 if(document.querySelector('.sheet')||(a&&(a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&a.type!=='checkbox')))){pend=true;return}pend=false;render(true)}
function syncSoon(){if(!CAN||(!S.share.house&&!S.share.circle))return;clearTimeout(syncTimer);syncTimer=setTimeout(syncNow,400)}
async function syncNow(){for(const L of['house','circle']){if(!S.share[L]){OUT[L]=SIG[L]='';continue}
 const o=payload(L),sig=S.share[L]+JSON.stringify(o);if(sig===SIG[L])continue;
 const now=Date.now();if(!Array.isArray(o))o.t=now;const c=await seal(L,o);if(!c)continue;SIG[L]=sig;OUT[L]=(L==='house'?'OVH1.':'OVC1.')+c;
 const el=$('out-'+L),ln=$('len-'+L);if(el)el.value=OUT[L];if(ln)ln.textContent=t('myUpdate',{n:OUT[L].length});const wn=$('warn-'+L);if(wn)wn.hidden=OUT[L].length<=200;
 if(DB&&UID)pushQ=pushQ.then(()=>DB.doc(L+'/'+UID).set({c,t:now})).then(()=>{if(!syncOk){syncOk=true;softRender()}}).catch(()=>{if(syncOk){syncOk=false;softRender()}})}}
async function readSnap(L){if(!S.share[L])return;let ch=false;const seen=new Set();
 for(const d of SNAP[L]){const o=await unseal(L,d);if(!o)continue;if(typeof o.id==='string')seen.add(o.id);if(take(L,o,'sync')===1)ch=true}
 for(const id in S.peers[L])if(S.peers[L][id].via==='sync'&&!seen.has(id)){delete S.peers[L][id];ch=true}
 if(ch){save();softRender()}}
function watch(L){DB.collection(L).limit(200).onSnapshot(sn=>{SNAP[L]=sn.docs.filter(d=>d.exists&&d.id!==UID).map(d=>{const x=d.data()||{};return typeof x.c==='string'&&x.c.length<60000?x.c:''}).filter(Boolean);readSnap(L)},()=>{})}
function startShare(L,code){if(!S.me)S.me=[...rnd(4)].map(b=>b.toString(16).padStart(2,'0')).join('');
 S.share[L]=code;S.peers[L]={};MSG[L]='';if(L==='circle'&&!S.share.stT)S.share.stT=Date.now();render();readSnap(L)}
function leaveShare(L){if(DB&&UID)pushQ=pushQ.then(()=>DB.doc(L+'/'+UID).delete()).catch(()=>{});S.share[L]='';S.peers[L]={};OUT[L]=SIG[L]=MSG[L]='';render()}
function addUpdate(L,raw){const x=String(raw||'').replace(/\s+/g,''),pre=L==='house'?'OVH1.':'OVC1.';
 if(!x.startsWith(pre)){MSG[L]=t('updBad');render(true);return}
 unseal(L,x.slice(5)).then(o=>{const r=o?take(L,o,'code'):-1;MSG[L]=r===1?t('updOk',{n:((Array.isArray(o)?o[2]:o.n)||t('someone'))}):r===0?t('updOld'):t('updBad');render(true)})}
const ageTxt=ts=>{const m=Math.round((Date.now()-ts)/6e4);return !ts?'':m<2?t('justNow'):t('ago',{n:dur(m)})};
const STC={ok:'var(--mint)',help:'var(--flare)',move:'var(--sky)',p1:'var(--sky)',p2:'var(--sky)'},STCODE={ok:'o',help:'h',move:'m',p1:'1',p2:'2'};
function statusBtns(){const st=S.share.st;return `<div class="stack" style="gap:6px"><span class="muted" style="font-size:14px">${t('myStatus')}${S.share.stT?' · '+ageTxt(S.share.stT):''}</span>
 <div class="row" role="group">${[['ok','on'],['help','primary'],['p1','sky'],['p2','sky']].map(([k,c])=>`<button class="btn ${st===k?c:''}" id="st-${k}" data-st="${k}" aria-pressed="${st===k}">${t('st_'+k)}</button>`).join('')}</div></div>`}
function memberList(L){const ps=Object.entries(S.peers[L]).sort((a,b)=>(b[1].st==='help')-(a[1].st==='help')||b[1].ts-a[1].ts);
 if(!ps.length)return `<p class="muted" style="font-size:14px">${t('noMembers')}</p>`;
 return `<div>${ps.map(([id,m])=>`<div class="sig"><span class="dot" style="background:${L==='circle'?STC[m.st]:'var(--mint)'}"></span><div class="stack" style="gap:2px;flex:1"><span><strong>${esc(m.n||t('someone'))}</strong>${L==='circle'?` <span class="pill">${t('st_'+m.st)}</span> <span class="pill">${t('ready',{n:m.p})}</span>`:''}</span>
  <span class="muted" style="font-size:14px">${L==='circle'&&m.r?esc(t('rally')+(S.lang==='fr'?' : ':': ')+m.r)+' · ':''}${ageTxt(m.ts)}</span></div><button class="linkbtn" data-rmp="${L}:${id}">${t('remove')}</button></div>`).join('')}</div>`}
function shareCard(L){const c=S.share[L],H1=L==='house',ttl=t(H1?'shHouse':'shCircle'),sig=H1?'var(--flare)':'var(--sky)';
 if(!CAN)return `<div class="card share"><span class="lbl">${ttl}</span><p class="muted">${t('noCrypto')}</p></div>`;
 if(!c)return `<div class="card share"><span class="lbl">${ttl}</span><p>${t(H1?'shHouseD':'shCircleD')}</p>
  <div><button class="btn" id="mk-${L}" data-mk="${L}">${t('mkCode')}</button></div>
  <label for="code-${L}" class="muted" style="font-size:14px">${t('orJoin')}</label>
  <div class="row"><input type="text" id="code-${L}" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX"><button class="btn" id="join-${L}" data-join="${L}">${t('join')}</button></div>
  ${MSG[L]?`<p role="status" style="font-size:14px">${esc(MSG[L])}</p>`:''}</div>`;
 return `<div class="card share"><div class="row between"><span class="lbl" style="color:${sig}">${ttl} · ${t('layerOn')}</span><button class="linkbtn" id="leave-${L}" data-leave="${L}">${t('leave')}</button></div>
  <span class="code">${showCode(c)}</span><p class="muted" style="font-size:14px">${t(H1?'codeHintH':'codeHintC')}</p>
  ${H1?'':statusBtns()+`<div class="field" style="border-top:0;padding:0"><label for="f-rally">${t('rally')}</label><input type="text" id="f-rally" maxlength="50" value="${esc(S.share.rally)}" placeholder="${t('rallyPh')}" autocomplete="off" style="flex:1 1 200px"></div>`}
  <span class="lbl" style="margin-top:4px">${t('members')}</span>${memberList(L)}
  <p class="muted" style="font-size:14px"><span class="dot" style="background:${syncOk?'var(--mint)':'var(--slate)'}"></span> ${t(syncOk?'syncOn':'syncOff')}</p>
  <label for="out-${L}" class="muted" style="font-size:14px" id="len-${L}">${t('myUpdate',{n:OUT[L].length})}</label>
  <textarea id="out-${L}" readonly rows="${H1?3:2}">${esc(OUT[L])}</textarea>${H1?'':`<p id="warn-circle" style="font-size:14px;color:var(--ignite)" ${OUT.circle.length>200?'':'hidden'}>${t('meshLong')}</p>`}<div><button class="btn" id="copy-${L}" data-copy="${L}">${t('copy')}</button></div>
  <label for="in-${L}" class="muted" style="font-size:14px">${t('pasteLbl')}</label>
  <textarea id="in-${L}" rows="2" autocomplete="off" spellcheck="false"></textarea><div><button class="btn" id="add-${L}" data-add="${L}">${t('addUpd')}</button></div>
  ${shareFileBtns(L)}
  ${MSG[L]?`<p role="status" style="font-size:14px">${esc(MSG[L])}</p>`:''}</div>`}
function circleCard(){if(!S.share.circle)return'';const help=Object.values(S.peers.circle).filter(m=>m.st==='help').length;
 return `<div class="card"><div class="row between"><span class="lbl" style="color:${help?'var(--flare)':'var(--sky)'}">${t('shCircle')}${help?' · '+t('helpN',{n:help}):''}</span><button class="linkbtn" data-go="home">${t('setup')}</button></div>${statusBtns()}${memberList('circle')}</div>`}

/* ---------- rendering ---------- */
const $=id=>document.getElementById(id);
/* The brand mark (brand kit Cubes board, same geometry and motions). Sentinel lights one tile, Flare, in its master position.
   Motion only while something happens: assemble in the first seconds after opening, think while the live feed loads, otherwise still.
   Delays are counted from page start, so a re-render continues the motion instead of restarting it. */
const MARK_T0=Date.now();let MARK_BUSY=false;
function markHtml(size){const s=size/4.6,g=s*.28,G=s*3+g*2,px=v=>v.toFixed(1)+'px',el=(Date.now()-MARK_T0)/1000,corner=[[-1,-1],[1,-1],[1,1],[-1,1]];
 const into=el<1.3+8*.07+.1;let h='';
 for(let i=0;i<9;i++){const r=Math.floor(i/3),q=i%3,k=corner[i%4];
  const an=into?`vx-in 1.3s cubic-bezier(.16,1,.3,1) ${(i*.07-el).toFixed(2)}s backwards`:MARK_BUSY?`vx-think 2.2s cubic-bezier(.3,.7,.3,1) ${([0,5,2,7,4,1,6,3,8][i]*.24-el%2.2).toFixed(2)}s infinite`:'none';
  h+=`<div class="vx-c" style="left:${px(q*(s+g))};top:${px(r*(s+g))};width:${px(s)};height:${px(s)};--s:${px(s)};--c:${i===3?'var(--flare)':'var(--slate)'};--lift2:${px(s*.9)};--fx:${px(k[0]*size*1.4)};--fy:${px(k[1]*size*1.4)};--fz:${px(size*(1+(i%3)*.5))};--fr:${k[0]*180}deg;animation:${an}"><i class="b"></i><i class="a"></i><i class="t"></i></div>`}
 return `<span class="vx-wrap" aria-hidden="true" style="width:${size}px;height:${Math.round(size*.86)}px"><span class="vx" style="width:${px(G)};height:${px(G)};display:block">${h}</span></span>`}
function markBusy(on){if(MARK_BUSY===on)return;MARK_BUSY=on;const m=document.querySelector('.brand .vx-wrap');if(m)m.outerHTML=markHtml(32)}
function header(){return `<header class="top"><div class="brand">${markHtml(32)}<span>Ovrin</span></div>
 <div class="row" style="gap:6px;flex-wrap:nowrap"><div class="seg" role="group" aria-label="Language">${LANGS.map(l=>`<button id="lang-${l}" aria-pressed="${S.lang===l}" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div>
 <button class="gear" id="hsearch" data-go="search" aria-label="${t('srchBtn')}" ${S.page==='search'?'aria-current="page"':''}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M10.5 4a6.5 6.5 0 1 1 0 13a6.5 6.5 0 0 1 0-13zM15.4 15.4L20 20"/></svg></button>
 <button class="gear" id="gear" data-go="home" aria-label="${t('settings')}" ${S.page==='home'||S.page==='about'?'aria-current="page"':''}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.6 7.6 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.6 7.6 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.6 7.6 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.6 7.6 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/></svg></button></div></header>${levelNotice()}`}
function emergencyCard(){return `<div class="card" style="border-color:var(--flare);flex-direction:row;align-items:center;gap:12px">
 <a class="btn primary" href="tel:112" style="flex:none;font-weight:700">112</a>
 <div class="stack" style="gap:2px;min-width:0"><strong>${t('emgT')}</strong><span class="muted" style="font-size:14px">${t('emgP')}</span></div></div>`}
function chips(){const h=H(),c=[];
 if(h.adults)c.push(t('chipA',{n:h.adults})); if(h.older)c.push(t('chipO',{n:h.older})); if(h.kids)c.push(t('chipK',{n:h.kids})); if(h.babies)c.push(t('chipB',{n:h.babies}));
 for(const a of h.animals)c.push(`${t(a.sp)} ${a.kg} kg`);
 return `<div class="chips">${c.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>`}
function meterHtml(){const m=meters();return `<div class="meter">${Object.keys(m).map(k=>`<span>${t(k)}</span><div class="bar" role="img" aria-label="${t(k)} ${m[k]}/30"><b class="${m[k]>=30?'full':''}" style="width:${m[k]/30*100}%"></b></div><span class="num">${t('days',{n:m[k]})}</span>`).join('')}</div>`}

/* What each signal area means for a household, and the one thing to do about it. */
const DOMS={
 economy:{i:["Prices of energy, food and raw materials on world markets. Rises reach Belgian shops and bills weeks to months later.", "Prijzen van energie, voedsel en grondstoffen op de wereldmarkt. Stijgingen bereiken Belgische winkels en facturen weken tot maanden later.", "Prix de l’énergie, de l’alimentation et des matières premières sur les marchés mondiaux. Les hausses arrivent dans les magasins et factures belges des semaines ou des mois plus tard."],n:['Prices','Prijzen','Prix'],a:['Buy this week’s food and fuel items now, while prices and stock are normal.','Koop de voedsel- en brandstofitems van deze week nu, terwijl prijzen en voorraad normaal zijn.','Achetez dès maintenant les vivres et le combustible de la semaine, tant que prix et stocks sont normaux.']},
 news:{i:["Headlines about crises that could reach Belgium. Early warning, but not yet confirmed.", "Krantenkoppen over crisissen die België kunnen bereiken. Vroeg signaal, nog niet bevestigd.", "Titres de presse sur des crises qui pourraient toucher la Belgique. Alerte précoce, pas encore confirmée."],n:['News','Nieuws','Actualité'],a:['Read the linked source before acting; act only on confirmed reports.','Lees de gelinkte bron voor je handelt; handel alleen op bevestigde berichten.','Lisez la source liée avant d’agir ; n’agissez que sur des informations confirmées.']},
 cyber:{i:["Cyber attacks on companies, payment systems and utilities. They can stop card payments, shops and services for days.", "Cyberaanvallen op bedrijven, betaalsystemen en nutsbedrijven. Ze kunnen kaartbetalingen, winkels en diensten dagenlang stilleggen.", "Cyberattaques contre des entreprises, des systèmes de paiement et des services publics. Elles peuvent bloquer paiements par carte, magasins et services pendant des jours."],n:['Cyber attacks','Cyberaanvallen','Cyberattaques'],a:['Keep some cash at home: card payments and shop systems can fail.','Hou wat cash in huis: kaartbetalingen en winkelsystemen kunnen uitvallen.','Gardez des espèces à la maison : les paiements par carte et les systèmes des magasins peuvent tomber en panne.']},
 disaster:{i:["Floods, droughts, earthquakes and other disasters tracked worldwide. Nearby ones can cut water, food supply or roads.", "Overstromingen, droogte, aardbevingen en andere rampen wereldwijd. Rampen dichtbij kunnen water, voedselaanvoer of wegen afsnijden.", "Inondations, sécheresses, séismes et autres catastrophes suivies dans le monde. Les plus proches peuvent couper l’eau, l’approvisionnement ou les routes."],n:['Disasters','Rampen','Catastrophes'],a:['Check that BE-Alert is on and the grab-bag is packed.','Controleer of BE-Alert aanstaat en de vluchttas klaarstaat.','Vérifiez que BE-Alert est activé et que le sac d’évacuation est prêt.']},
 weather:{i:["Official weather warnings for Belgium. Storms, heat and floods are the most common reason to use your kit.", "Officiële weerwaarschuwingen voor België. Storm, hitte en overstromingen zijn de vaakste reden om je pakket te gebruiken.", "Avertissements météo officiels pour la Belgique. Tempêtes, chaleur et inondations sont la raison la plus fréquente d’utiliser votre kit."],n:['Weather','Weer','Météo'],a:['Follow the official weather warning; secure loose items outside.','Volg de officiële weerwaarschuwing; zet losse spullen buiten vast.','Suivez l’avertissement météo officiel ; fixez les objets à l’extérieur.']},
 health:{i:["Outbreaks reported by WHO and European health agencies. Most stay far away; a few reach Europe and strain care.", "Uitbraken gemeld door de WHO en Europese gezondheidsagentschappen. De meeste blijven ver weg; enkele bereiken Europa en belasten de zorg.", "Épidémies signalées par l’OMS et les agences sanitaires européennes. La plupart restent lointaines ; quelques-unes atteignent l’Europe et pèsent sur les soins."],n:['Health','Gezondheid','Santé'],a:['Check your medicine reserve, soap and masks.','Controleer je medicijnreserve, zeep en mondmaskers.','Vérifiez votre réserve de médicaments, savon et masques.']},
 grid:{i:["The electricity grid in Belgium and its neighbours. A blackout stops heating, water pumps, payments and phones.", "Het stroomnet in België en de buurlanden. Een stroompanne legt verwarming, waterpompen, betalingen en telefoons stil.", "Le réseau électrique en Belgique et chez ses voisins. Une panne arrête chauffage, pompes à eau, paiements et téléphones."],n:['Power grid','Stroomnet','Réseau électrique'],a:['Charge phones and power banks, fill water bottles, check the torch and radio.','Laad telefoons en powerbanks, vul waterflessen, controleer zaklamp en radio.','Chargez les téléphones et les batteries externes, remplissez des bouteilles d’eau, vérifiez la lampe et la radio.']},
 internet:{i:["Internet and phone network outages. When they fail, official alerts reach you by FM radio instead.", "Storingen van internet en telefoonnetwerk. Vallen ze uit, dan bereiken officiële berichten je via FM-radio.", "Pannes d’internet et du réseau téléphonique. En cas de coupure, les alertes officielles passent par la radio FM."],n:['Internet','Internet','Internet'],a:['Download offline maps and keep the FM radio within reach.','Download offline kaarten en hou de FM-radio binnen bereik.','Téléchargez les cartes hors ligne et gardez la radio FM à portée.']},
 security:{i:["Terror threat level and security incidents. A higher level can close places and slow transport.", "Terreurdreigingsniveau en veiligheidsincidenten. Een hoger niveau kan plaatsen sluiten en vervoer vertragen.", "Niveau de la menace terroriste et incidents de sécurité. Un niveau plus élevé peut fermer des lieux et ralentir les transports."],n:['Security','Veiligheid','Sécurité'],a:['Follow police instructions and avoid crowded places if advised.','Volg de instructies van de politie en mijd drukke plaatsen als dat wordt aangeraden.','Suivez les consignes de la police et évitez les lieux très fréquentés si c’est conseillé.']},
 radiation:{i:["Radiation readings near Belgian nuclear sites. Confirmed rises are rare and always come with official instructions.", "Stralingsmetingen bij Belgische nucleaire sites. Bevestigde stijgingen zijn zeldzaam en komen altijd met officiële instructies.", "Mesures de radiation près des sites nucléaires belges. Les hausses confirmées sont rares et viennent toujours avec des consignes officielles."],n:['Radiation','Straling','Radiation'],a:['Go indoors, close windows, listen to the radio. Take iodine only when the authorities say so.','Ga naar binnen, sluit ramen, luister naar de radio. Neem jodium alleen als de overheid het zegt.','Rentrez, fermez les fenêtres, écoutez la radio. Ne prenez l’iode que sur consigne des autorités.']},
 official:{i:["Notices from the Belgian Crisis Centre and other authorities. These are instructions to follow.", "Berichten van het Nationaal Crisiscentrum en andere overheden. Dit zijn instructies om te volgen.", "Avis du Centre de crise national et d’autres autorités. Ce sont des consignes à suivre."],n:['Official notices','Officiële berichten','Avis officiels'],a:['Read the official notice in full and follow it.','Lees het officiële bericht volledig en volg het.','Lisez l’avis officiel en entier et suivez-le.']},
 social:{i:["Patterns on social media, such as panic buying. Unconfirmed; useful only as an early hint.", "Patronen op sociale media, zoals hamsteren. Onbevestigd; alleen nuttig als vroege hint.", "Tendances sur les réseaux sociaux, comme les achats de panique. Non confirmées ; utiles seulement comme indice précoce."],n:['Media patterns','Mediapatronen','Tendances médias'],a:['Unconfirmed pattern: check official sites first; no panic buying.','Onbevestigd patroon: controleer eerst officiële sites; niet hamsteren.','Tendance non confirmée : vérifiez d’abord les sites officiels ; pas d’achats de panique.']},
};
const AR=window.OVRIN_AREAS||{groups:[],doms:{},from:[],kw:[],t:{},ev:{},watch:{}},WATCHED=Object.keys(DOMS);Object.assign(DOMS,AR.doms);
/* A signal's area: Sentinel's own, unless a news, cyber, security or media headline names one of the new areas (areas.js). */
const areaOf=s=>{const d=DOMS[s.dom]?s.dom:'news';if(!AR.from.includes(s.dom||''))return d;const h=[s.t,s.nl,s.fr].join(' ');for(const [k,re] of AR.kw)if(re.test(h))return k;return d==='news'&&TH_AREA[s.th]?TH_AREA[s.th]:d};
/* A news headline with no area word goes to the area of Sentinel's own theme (power cut news to Power grid). */
const TH_AREA={blackout:'grid',cyber:'cyber',pandemic:'health',war:'conflict',shortage:'food',radiation:'radiation',disaster:'disaster'};
function reportCard(w){const c=cur(),lv=c.level,by={};
 for(const s of c.sigs){const k=s.dom||'other',b=by[k]||(by[k]={lv:0,n:0,top:null}),l=shownLv(s);b.n++;if(!b.top||l>b.lv||(l===b.lv&&isOld(b.top,Date.now())&&!isOld(s,Date.now()))){b.lv=Math.max(b.lv,l);b.top=s}}
 const doms=Object.keys(by).sort((a,b)=>by[b].lv-by[a].lv||by[b].n-by[a].n),total=c.count||c.sigs.length;
 const mv=doms.filter(k=>by[k].lv>0||!isOld(by[k].top,Date.now()));  // a calm area that only has old figures is not 'moving' (review 2026-11-28)
 const acts=[...(stale()?[t('staleDo')]:[]),...(lv>0?tr(DO[lv]):[])];
 for(const k of doms)if(by[k].lv>=2&&DOMS[k]){const a=tr(DOMS[k].a);if(!acts.includes(a))acts.push(a)}
 const wk=weakest(),left=wLeft(w);
 return `<div class="card"><span class="lbl" style="color:var(--ovrin)">${t('report')}</span>
  <h2>${stale()?t('lastKnown')+': ':''}${tr(T.lvl)[lv]}. ${tr(T.lvlhint)[lv]}</h2>
  <p class="muted" style="font-size:14px">${doms.length?t('repMeta',{n:total,k:doms.length}):t('calmAll')}</p>${liveNote()}
  ${mv.length?`<span class="lbl" style="margin-top:6px">${t('moving')}</span><div>${mv.map(k=>`<div class="sig"><span class="dot" style="background:${SEVC[by[k].lv]}"></span><div class="stack" style="gap:2px"><span><strong>${esc(DOMS[k]?tr(DOMS[k].n):k)}</strong> <span class="pill">${tr(T.lvl)[by[k].lv]}${by[k].n>1?' · '+by[k].n:''}</span></span><span class="muted" style="font-size:14px;overflow-wrap:anywhere">${esc(plainTitle(by[k].top,sigT,d=>fmtWhen(d)))}</span></div></div>`).join('')}</div>`:''}
  <span class="lbl" style="margin-top:6px">${t('doNow')}</span>
  <div class="do"><ul>${acts.map(a=>`<li>${a}</li>`).join('')}<li>${kitKnown()?t('kitLine',{d:wk.d,x:t(wk.k).toLowerCase()}):`${t('kitAsk')} <button class="linkbtn" data-go="home">${t('kitAskBtn')}</button>`}${kitKnown()&&left.length?' '+t('thisWeek')+': '+t('left',{n:left.length,e:wCost(w)})+'.':''}</li></ul></div>
  <div class="row" style="gap:18px"><button class="linkbtn" data-week="${w}">${t('openWeek')}</button><button class="linkbtn" data-go="sentinel">${t('allSignals')}</button></div></div>`}
/* ---------- the 2027 edition and the source list (data: editions.js) ---------- */
const ED=window.OVRIN_ED||{themes:[],sources:[],types:{}};
let STH='',SRCALL=false,SRCPG=0,SRCOPEN=false;const SPP=6;
const UC=['#1FA463','var(--ignite)','var(--flare)'],US=['2.4s','1.2s','.6s'];
const edTag=e=>t(e==='o'?'edO':e==='y'?'edY':'edB');
/* x[7] = {p: when the source published it, ex: 1 link opened and matches, 2 link found but not openable}. p with a
   trailing Z is shown in the reader's own time; a time without Z is shown as the page wrote it. */
const srcWhen=p=>{if(!p)return '';if(/Z$/.test(p)||p.length===10)return fmtWhen(p,true);const d=new Date(p+'Z');return d.toLocaleString(S.lang,{timeZone:'UTC',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})+' ('+t('srcTz')+')'};
const srcNote=x=>{const m=x[7]||{},link=/^https:\/\//.test(x[5]||'');const a=m.p?t('pubAt',{d:srcWhen(m.p)})+'. ':m.ex===1?t('srcNoDate')+' ':'';
 return a+(m.ex===1?t('srcExact',{d:fmtWhen(ED.checked)}):m.ex===2?t('srcUnch'):link?t('srcHome'):t('srcNone'))};
const srcRow=x=>`<div class="src">${/^https:\/\//.test(x[5]||'')?`<a href="${esc(x[5])}" target="_blank" rel="noopener">${esc(x[1])}</a>`:`<strong>${esc(x[1])}</strong>`}<span>${esc(tr(x[4]))}</span><span><span class="tag">${esc(tr(ED.types[x[2]]||[x[2],x[2],x[2]]))}</span><span class="tag">${edTag(x[3])}</span>${x[6]?`<span class="tag">${t('srcUnc')}</span>`:''}</span><span class="muted" style="font-size:14px">${esc(srcNote(x))}</span></div>`;
/* Which source list a page shows: the 2027 page its own ('y'), the Sentinel page the blackout list ('o'); 'b' is on both. */
let SRCED='o';
const srcFor=()=>ED.sources.filter(x=>x[3]==='b'||x[3]===SRCED);
function sourcesCard(){const mine=srcFor(),list=SRCALL?ED.sources:mine,n=list.length,pages=Math.ceil(n/SPP);SRCPG=Math.max(0,Math.min(SRCPG,pages-1));const a=SRCPG*SPP,b=Math.min(n,a+SPP);
 return `<div class="card" id="srcCard"><span class="lbl">${t('srcT')}</span><p class="muted" style="font-size:14px">${t('srcIntro',{n:ED.sources.length})}</p>
  <details class="more"${SRCOPEN?' open':''}><summary>${t('srcShow')}</summary><div class="cats"><button class="cat" id="srcMine" data-srcall="0" aria-pressed="${!SRCALL}">${t(SRCED==='y'?'srcThis27':'srcThis',{n:mine.length})}</button><button class="cat" id="srcEvery" data-srcall="1" aria-pressed="${SRCALL}">${t('srcAll',{n:ED.sources.length})}</button></div>
  <div>${list.slice(a,b).map(srcRow).join('')}</div>
  <div class="pager"><button class="btn" id="srcPrev" data-srcpg="-1" ${SRCPG?'':'disabled'}>${t('prev')}</button><span class="num" style="font-size:14px" aria-live="polite">${t('range',{a:a+1,b,n})}</span><button class="btn" id="srcNext" data-srcpg="1" ${SRCPG<pages-1?'':'disabled'}>${t('next')}</button></div></details></div>`}
function themesCard(){const th=ED.themes;if(!th.length)return'';if(!th.some(x=>x.k===STH))STH=th[0].k;const c=th.find(x=>x.k===STH),ss=c.s.map(i=>ED.sources.find(x=>x[0]===i)).filter(Boolean);
 return `<div class="card"><span class="lbl">${t('themes')}</span>
  <div class="cats grid" role="tablist" aria-label="${t('themes')}">${th.map(x=>`<button role="tab" class="cat" id="th-${x.k}" data-th="${x.k}" aria-selected="${x.k===STH}" aria-controls="thp" tabindex="${x.k===STH?0:-1}"><span class="dot" style="background:${UC[x.u]};border-radius:50%"></span>${esc(tr(x.n))}</button>`).join('')}</div>
  <div id="thp" role="tabpanel" aria-labelledby="th-${c.k}" class="stack" style="gap:12px">
   <div class="sec"><span class="lbl">${t('says')}</span><p>${esc(tr(c.says))}</p></div>
   <div class="sec"><span class="lbl">${t('hints')}</span><p>${esc(tr(c.hint))}</p></div>
   <div class="sec"><div class="todo" style="--tc:${UC[c.u]};--bs:${US[c.u]}"><span class="blink" aria-hidden="true"></span><div class="stack do" style="gap:2px"><span class="tl">${t('doNowT')} · ${tr(T.urg)[c.u]}</span><ul>${tr(c.act).map(a=>`<li>${esc(a)}</li>`).join('')}</ul></div></div>
    <p class="legend">${tr(T.legend).map((x,i)=>`<span><i style="background:${UC[i]}"></i>${esc(x)}</span>`).join('')}</p></div>
   <div class="sec"><span class="lbl">${t('thSrc')}</span>${ss.length?`<div>${ss.slice(0,3).map(srcRow).join('')}</div>`:`<p class="note">${t('thNoSrc')}</p>`}
    <div><a class="linkbtn" href="#srcCard">${t('allSrc',{n:srcFor().length})}</a></div></div>
  </div></div>`}
/* 2027 (restored 2026-11-30 as its own page, reached from Today and Check; the owner: "where and how do people using the
   app can find info to help them know what to expect in 2027 and how to prepare themselves for that???"). */
function page2027(){SRCED='y';return header()+`
 <button class="linkbtn kback" data-go="ovrin">${t('toToday')}</button>
 <div class="stack"><h1>2027</h1><p class="muted">${t('y27sub')}</p></div>
 ${themesCard()}
 <div class="card"><span class="lbl">${t('alsoT')}</span><p>${esc(tr(ED.other))}</p><p>${esc(tr(ED.leftOut))}</p><p class="note">${t('y27note',{a:esc(ED.srcSays),b:esc(ED.srcHint),da:esc(fmtWhen(ED.srcSaysAt,true)),db:esc(fmtWhen(ED.srcHintAt,true))})}</p></div>
 ${sourcesCard()}`}
const y27Btn=()=>`<button class="tile neutral" data-go="y27"><span class="k">${t('y27Go')}</span><span class="v">${t('y27Tile')}</span></button>`;
function pageMap(){return header()+mapStay(cur().level)+(window.OvrinEscape?window.OvrinEscape.html(S.lang):'')}
function pageOvrin(){const hr=new Date().getHours(),g=hr<12?'morning':hr<18?'afternoon':'evening',w=curWeek(),left=wLeft(w),wk=weakest(),
  all=allItems(),dn=all.filter(i=>S.ticks[i.id]).length,lv=cur().level;
 const d=new Date().toLocaleDateString(S.lang,{weekday:'short',day:'numeric',month:'short'});
 return header()+`
 ${SAVE_FAIL?`<div class="card" role="alert" style="border-color:var(--flare)"><strong>${t('saveFailT')}</strong><p class="muted" style="font-size:14px">${t('saveFailP')}</p></div>`:''}
 <div class="stack"><span class="lbl">${esc(cTitle())} · ${esc(d)}</span><h1>${t(g)}${S.name?', '+esc(S.name):''}.</h1>
 <p class="muted">${left.length?t('sub1',{n:left.length}):t('sub0')}</p>${readBtn()}</div>
 ${emergencyCard()}
 ${onbCard()}
 ${q3Due()?q3Card('today'):''}
 ${installCard()}
 ${briefCard(w)}
 ${beCard()}
 ${circleCard()}
 <div class="tiles">
  <button class="tile sev${LIVE?lv:0}" data-go="${LIVE?'sentinel':'check'}"><span class="k">${t('sentLevel')}</span><span class="v">${LIVE?tr(T.lvl)[lv]:t('noFeedTile')}</span>${!LIVE?`<span class="tfail">${t('noFeedH')}</span>`:failN()?`<span class="tfail">${t('srcDown',{n:failN()})}</span>`:''}</button>
  <button class="tile ${left.length?'t-flare':'t-mint'}" data-week="${w}"><span class="k">${t('week')} ${String(w).padStart(2,'0')}</span><span class="v">${left.length?t('left',{n:left.length,e:wCost(w)}):t('weekDone')}</span></button>
  <button class="tile neutral" data-go="kit"><span class="k">${t('autonomy')}</span><span class="v">${kitKnown()?t('days',{n:wk.d})+' · '+t('weakest',{x:t(wk.k).toLowerCase()}):t('kitAskTile')}</span></button>
  <button class="tile ${dn?'t-mint':'neutral'}" data-go="${kitKnown()?'kit':'home'}"><span class="k">${t('doneItems')}</span><span class="v">${kitKnown()?t('ofItems',{a:dn,b:all.length}):t('kitAskBtn')}</span></button>
  ${y27Btn()}
 </div>`}

/* Signals grouped by area, one area open at a time, so the page stays short on any screen.
   Each area leads with what it covers, its key highlights and its three most important signals; the full list follows, five at a time. */
let SCAT='',SPG=0,SALL=false,SDAY='',SSORT='lv';const PG=5;
/* What the Sentinel page shows: the live feed, or one earlier day from the feed's archive. */
const dayList=()=>(LIVE&&LIVE.days)||[];
const view=()=>{const d=SDAY&&dayList().find(x=>x.d===SDAY);return d?{level:d.max,sigs:d.sigs,day:d}:cur()};
const whenOf=s=>s.p||s.f||'';
const fmtWhen=(x,time)=>{const d=new Date(x.length===10?x+'T12:00Z':x);return time&&x.length>10?d.toLocaleString(S.lang,{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString(S.lang,{day:'numeric',month:'short',year:'numeric'})};
const sigWhen=s=>s.p?t(s.pk==='t'?'pubAt':'pubOn',{d:fmtWhen(s.p,true)}):s.f?t('pubNone',{d:fmtWhen(s.f,true)}):LIVE?t('pubUnknown'):'';
/* Three lists (decided 2026-11-27): the areas show what concerns the household now; slow price trends and
   events outside Europe sit below, closed. A past day shows everything it recorded. */
/* One calm line per row in the two background lists: the headline as a link, and its date once, only when
   the headline does not already carry it (old data says "last value <date>" itself). No chips, no details. */
const PXN={'EU natural gas price':['Gas in Europe','Gas in Europa','Gaz en Europe'],'Wheat price (world)':['Wheat (world price)','Tarwe (wereldprijs)','Blé (prix mondial)'],'Maize price (world)':['Maize (world price)','Maïs (wereldprijs)','Maïs (prix mondial)'],'Brent crude oil':['Crude oil (Brent)','Ruwe olie (Brent)','Pétrole brut (Brent)']};
/* A price row in plain words: "Wheat (world price): 24% dearer than 3 months ago. Figures up to 1 Sep 2026."
   Built from Sentinel's fixed English format; anything else keeps its own headline. */
function pricePlain(s){const m=String(s.t||'').match(/^(?:Old data, last value \d{4}-\d\d-\d\d: )?(.+?) [\d.]+ \((\d{4}-\d\d-\d\d)\): ([+-])(\d+)% over (\d+) months/);
 if(!m||!PXN[m[1]])return '';return t(m[4]==='0'?'pxSame':m[3]==='+'?'pxUp':'pxDown',{x:tr(PXN[m[1]]),a:m[4],k:m[5],d:fmtWhen(m[2])})}
const miniRow=s=>{const fl=foreign(s),ti=pricePlain(s)||plainTitle(s,sigT,d=>fmtWhen(d)).replace(/(\d{4}-\d\d-\d\d)(.*?) \(\1\)/,'$1$2'),w=isOld(s)||/\d{4}-\d\d-\d\d/.test(sigT(s))?'':sigWhen(s);
 return `<div class="sig"><div class="stack" style="gap:4px;min-width:0"><a href="${/^https?:\/\//.test(s.u)?esc(s.u):'#'}" target="_blank" rel="noopener" style="overflow-wrap:anywhere"${fl?` lang="${fl}"`:''}>${esc(ti)}</a>${w?`<span class="muted" style="font-size:14px">${esc(w)}</span>`:''}</div></div>`};
function watchCard(){const L=ovrinLists(view().sigs),one=(k,rows)=>rows.length?`<details class="more"><summary>${t(k,{n:rows.length})}</summary><p class="muted" style="font-size:14px">${t(k+'Note')}</p><div>${rows.map(miniRow).join('')}</div></details>`:'';
 const x=one('listMacro',L.macro)+one('listFar',L.far);return x?`<div class="card"><span class="lbl">${t('listOther')}</span><p class="muted" style="font-size:14px">${t('listInfo')}</p>${x}</div>`:''}
function catsOf(){const by={};for(const s of ovrinLists(view().sigs).now){const k=areaOf(s);(by[k]||(by[k]=[])).push(s)}
 for(const k in by)by[k].sort((a,b)=>shownLv(b)-shownLv(a)||placeRank(a)-placeRank(b)||(whenOf(b)>whenOf(a)?1:-1));
 return by}
const catName=k=>DOMS[k]?tr(DOMS[k].n):t('otherCat');
const isStrong=s=>/OFFICIAL|MEASURED/i.test(s.g||s.type||'');
const sigRow=s=>{const lv=shownLv(s),fl=foreign(s),g=gradeText(s),old=isOld(s);
 return `<div class="sig"><span class="dot" style="background:${SEVC[lv]}"></span><div class="stack" style="gap:4px;min-width:0"><a href="${/^https?:\/\//.test(s.u)?esc(s.u):'#'}" target="_blank" rel="noopener" style="overflow-wrap:anywhere"${fl?` lang="${fl}"`:''}>${esc(plainTitle(s,sigT,d=>fmtWhen(d)))}</a><div class="row" style="gap:6px;flex-wrap:wrap"><span class="pill">${old?t('oldPill'):tr(T.lvl)[lv]}</span>${s.pl==='world'?`<span class="pill">${t('elsewhere')}</span>`:''}${fl?`<span class="pill">${t('inLang',{x:t('lang_'+fl)})}</span>`:''}</div>${isCyberNews(s)?`<span style="font-size:14px">${t('cyberDo')}</span>`:''}${sigWhen(s)?`<span class="muted" style="font-size:14px">${esc(sigWhen(s))}</span>`:''}${g?`<details class="more"><summary>${t('details')}</summary><span class="muted" style="font-size:14px">${esc(g)}</span></details>`:''}</div></div>`};
/* Highest level and number of signals in a list of areas; -1 when none has a signal. */
const lvOf=(by,ks)=>Math.max(-1,...ks.map(k=>by[k]?shownLv(by[k][0]):known(k)&&!SDAY?0:-1)),nOf=(by,ks)=>ks.reduce((n,k)=>n+(by[k]?by[k].length:0),0);
const dotOf=l=>l<0?'var(--line)':C3(l);
/* What already happened in an area, each with its source (areas.js), and where to look yourself. */
/* What Sentinel itself found for this area in the last days of scans (LIVE.days), newest first, each dated and linked.
   Shown before the background events, so the area leads with fresh material, not history. */
/* Newsroom headlines (belgium_now.py, local and international desks) join the area they name. Sentinel's own
   keyword rules (areaOf) come first; these extra rules apply to headlines only, so Sentinel's sorting is unchanged. */
const BE_KW=[['grid',/\b(power (cut|outage|failure)s?|blackouts?|stroomstoring(en)?|stroompanne|stroomuitval|panne de courant|panne d['’]électricité|coupures? de courant|stromausfall|electricity|elektriciteit|électricité|substations?|onderstation|elia|sibelga|fluvius|ores|tennet|enexis|liander|stedin|rte|enedis)\b/i],
 ['internet',/\b(internet (outage|storing|panne)|network outage|netwerkstoring|telecom|proximus|telenet|orange belgium|kpn|odido|vodafone|cloudflare|aws|azure|microsoft 365|undersea cables?|onderzeese kabels?)\b/i],
 ['cyber',/\b(cyber\w*|hack(ers?|ed|ing)?|ransomware|phishing|ddos|data breach|datalek|fuite de données)\b/i],
 ['weather',/\b(storms?|floods?|flooding|overstroming(en)?|inondations?|heatwave|hittegolf|canicule|code (orange|red|rood|rouge)|snow|sneeuw|neige|ijzel|verglas|gladheid)\b/i],
 ['health',/\b(outbreaks?|epidemic|pandemic|virus|flu|griep|grippe|measles|mazelen|rougeole|bird flu|vogelgriep)\b/i]];
const beArea=i=>{const x=i.t+' '+(i.d||''),a=areaOf({dom:'news',t:x});if(a!=='news')return a;for(const [k,re] of BE_KW)if(re.test(x))return k;return 'news'};
/* Warnings, outlooks and planned measures: what lies ahead, listed first. A plain word list in four languages. */
const AHEAD=/\b(warn(s|ed|ing|ings)?|alerts?|forecasts?|outlook|expected|expects|tomorrow|next week|this winter|coming (days|weeks)|plans? to|planned|will (cut|close|rise|fall|strike|stop)|waarschuw\w*|verwacht\w*|morgen|volgende week|deze winter|staking|avertit|alerte\w*|prévu\w*|prévision\w*|demain|semaine prochaine|cet hiver|grève|warnt|erwartet\w*|Prognose)\b/i;
function weekRows(k){const days=(LIVE&&Array.isArray(LIVE.days))?LIVE.days:[];if(!days.length&&!(LIVE&&LIVE.be&&LIVE.be.items&&LIVE.be.items.length))return '';
 const seen=new Set(),out=[];for(const s of (view().sigs||[]))seen.add(s.u||s.t);
 for(const d of days)for(const s of [...(Array.isArray(d.sigs)?d.sigs:[]),...(Array.isArray(d.calm)?d.calm:[])]){const id=s.u||s.t;if(!id||seen.has(id)||areaOf(s)!==k)continue;seen.add(id);out.push({s,w:String(s.p||d.d||'')})}
 for(const i of (LIVE&&LIVE.be&&LIVE.be.items)||[]){if(!i.u||seen.has(i.u)||beArea(i)!==k)continue;seen.add(i.u);out.push({s:{t:i.t,u:i.u,p:i.p,src:i.src,lg:i.lg},w:String(i.p||'')})}
 out.sort((a,b)=>b.w.localeCompare(a.w));const n=Math.max(days.length,2),ah=out.filter(x=>AHEAD.test(x.s.t)).slice(0,5),rest=out.filter(x=>!ah.includes(x));
 /* The source line names the newsroom: a Google News link says which outlet it opens ("AD.nl · via Google News"),
    and an MSN copy, which no longer opens (checked 1 Dec 2026), shows its outlet without a link. */
 const row=({s,w})=>{let tx=String(sigT(s)||'').replace(/^(News|Nieuws|Actualité) \([\w -]+\) ?: /,''),u=/^https:\/\//.test(s.u||'')?s.u:'';let h='';try{h=u?new URL(u).hostname.replace(/^www\./,''):''}catch(e){}
  const pub=(tx.match(/ [-–] ([^-–]{2,60})$/)||[])[1]||'',gn=/^news\.google\./.test(h),msn=/(^|\.)msn\.com$/.test(h);if(pub&&(gn||msn||!u))tx=tx.slice(0,tx.length-pub.length).replace(/ [-–] $/,'');
  const src=s.src||(gn?(pub?pub+' · ':'')+t('viaGN'):msn?(pub||'MSN')+' · '+t('msnNoLink'):h||(pub?pub+' · '+t('noLinkFound'):''));if(msn)u='';
  return `<div class="sig"><div class="stack" style="gap:4px;min-width:0"><span${s.lg&&s.lg!==S.lang?` lang="${esc(s.lg)}"`:''}>${w?`<strong>${esc(fmtWhen(w.slice(0,10)))}</strong> · `:''}${esc(tx)}</span>${u?`<a href="${esc(u)}" target="_blank" rel="noopener" style="font-size:14px;overflow-wrap:anywhere">${esc(src)}</a>`:src?`<span class="muted" style="font-size:14px">${esc(src)}</span>`:''}</div></div>`};
 const sub=x=>`<p class="muted" style="font-size:14px;font-weight:600;margin-top:8px">${t(x)}</p>`;
 return `<details class="sec more" id="wk"${WKOPEN?' open':''}><summary><span class="lbl">${t('wkT',{n})}</span> (${out.length})</summary>${out.length?`${ah.length?sub('wkAhead')+`<div>${ah.map(row).join('')}</div>`+sub('wkLatest'):''}<div>${rest.slice(0,5).map(row).join('')}</div>${rest.length>5?`<details class="more"><summary>${t('wkMore',{n:Math.min(rest.length,80)-5})}</summary><div>${rest.slice(5,80).map(row).join('')}</div></details>`:''}`:`<p class="muted" style="font-size:14px">${t('wkNone',{n})}</p>`}</details>`}
/* Folded so the Sentinel tab stays short (the owner 1 Dec 2026: "no endless scrolling"); the count shows what is inside. */
let WKOPEN=false;
document.addEventListener('toggle',e=>{if(e.target&&e.target.id==='wk')WKOPEN=e.target.open},true);
/* Past events (areas.js): background only, folded at the end of the area (the owner 1 Dec 2026: "these are old news that
   have no direct relevance to todays and tomorrows ... situations"). */
function evRows(k){const ev=[...(AR.ev[k]||[])].sort((a,b)=>String(b.d).localeCompare(String(a.d)));if(!ev.length)return '';const row=e=>`<div class="sig"><div class="stack" style="gap:4px;min-width:0"><span><strong>${esc(fmtWhen(e.d))}</strong> · ${esc(tr(e.t))}</span>${e.m?`<span class="muted" style="font-size:14px">${esc(tr(e.m))}</span>`:''}<a href="${esc(e.u)}" target="_blank" rel="noopener" style="font-size:14px;overflow-wrap:anywhere">${esc(e.p)}</a></div></div>`;
 return `<div class="sec"><details class="more"><summary>${t('evAll',{n:ev.length})}</summary><p class="muted" style="font-size:14px">${t('evNote',{d:esc(fmtWhen(AR.checked))})}</p><div>${ev.map(row).join('')}</div></details></div>`}
function watchRows(k){const w=AR.watch[k]||[];if(!w.length)return '';
 return `<details class="more"><summary>${t('watchT',{n:w.length})}</summary><p class="muted" style="font-size:14px">${t('watchNote')}</p><div>${w.map(x=>`<div class="sig"><div class="stack" style="gap:2px;min-width:0"><a href="${esc(x.u)}" target="_blank" rel="noopener" style="overflow-wrap:anywhere">${esc(x.p)}</a><span class="muted" style="font-size:14px">${esc(tr(x.s))}</span></div></div>`).join('')}</div></details>`}
/* Every area, in six groups (areas.js); one group and one area open at a time. Calm is said only for areas Sentinel
   really scans, and never as a full all-clear while a source is failing. */
let SGRP='',PICKED=false;  // PICKED: the reader chose a group or area, so new data no longer moves the view
function signalsCard(){const by=catsOf(),G=AR.groups;if(!G.length)return '';
 if(!PICKED||!G.some(g=>g.k===SGRP)){const best=[...G].sort((x,y)=>lvOf(by,y.a)-lvOf(by,x.a)||nOf(by,y.a)-nOf(by,x.a))[0];if(best.k!==SGRP){SGRP=best.k;SCAT=''}}
 const g=G.find(x=>x.k===SGRP);
 if(!g.a.includes(SCAT)||!PICKED&&SCAT!==[...g.a].sort((x,y)=>lvOf(by,[y])-lvOf(by,[x])||nOf(by,[y])-nOf(by,[x]))[0]){SCAT=[...g.a].sort((x,y)=>lvOf(by,[y])-lvOf(by,[x])||nOf(by,[y])-nOf(by,[x]))[0];SPG=0;SALL=false}
 const k=SCAT,ss=by[k]||[],n=ss.length,D=DOMS[k],pages=Math.max(1,Math.ceil(n/PG));SPG=Math.max(0,Math.min(SPG,pages-1));
 const a=SPG*PG,b=Math.min(n,a+PG),fails=LIVE&&LIVE.failing?LIVE.failing.length:0,watched=WATCHED.includes(k);
 const tab=(id,key,on,lv,num,label,panel)=>`<button role="tab" class="cat" id="${id}" ${key} aria-selected="${on}" aria-controls="${panel}" tabindex="${on?0:-1}"><span class="dot" style="background:${dotOf(lv)}"></span>${esc(label)}${num?`<span class="num">${num}</span>`:''}</button>`;
 const body=areaBody(k);  // intel.js: key highlights, sourced advice, items with introductions, calm checks
 return `<div class="card"><span class="lbl">${t('signals')}</span><p class="muted" style="font-size:14px">${t('sigIntro2')}</p>
  <div class="cats grid" role="tablist" aria-label="${t('areasT')}">${G.map(x=>tab('grp-'+x.k,`data-grp="${x.k}"`,x.k===SGRP,lvOf(by,x.a),nOf(by,x.a),tr(x.n),'grpp')).join('')}</div>
  <div id="grpp" role="tabpanel" aria-labelledby="grp-${g.k}" class="stack" style="gap:12px">
   <div class="cats grid${g.a.length>2?' grid3':''}" role="tablist" aria-label="${esc(tr(g.n))}">${g.a.map(x=>tab('cat-'+x,`data-cat="${x}"`,x===k,lvOf(by,[x]),nOf(by,[x]),catName(x),'catp')).join('')}</div>
   <div id="catp" role="tabpanel" aria-labelledby="cat-${k}" class="stack" style="gap:12px">
    <div class="sec"><span class="lbl">${t('about')}</span><p>${esc(tr(D.i))}</p></div>
    ${body}
    ${weekRows(k)}${evRows(k)}${watchRows(k)}
   </div></div></div>`}
function dayBar(){const ds=dayList().filter(d=>!LIVE||d.d!==LIVE.updated.slice(0,10)||d.d===SDAY);if(!LIVE)return '';
 return `<div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end">${ds.length?`<div class="field" style="flex:1;min-width:150px"><label for="sDay">${t('dayPick')}</label><select id="sDay"><option value="">${t('dayLive')}</option>${ds.map(d=>`<option value="${d.d}" ${d.d===SDAY?'selected':''}>${esc(fmtWhen(d.d))}</option>`).join('')}</select></div>`:''}<button class="btn" id="refLive">${t('refresh')}</button></div>${ds.length?`<p class="muted" style="font-size:14px">${t('dayNote',{n:45})}</p>`:''}`}
function pageSentinel(){SRCED='o';const V=view(),lv=V.level,past=!!V.day;
 const doCard=(l,title)=>`<div class="card do"><span class="lbl" style="color:${l===lv?'var(--text)':'var(--text3)'}">${title}</span><ul>${tr(DO[l]).map(x=>`<li>${x}</li>`).join('')}</ul>${l===lv?`<button class="linkbtn" data-go="kit">${t('openKit')}</button>`:''}</div>`;
 return header()+`
 <button class="linkbtn kback" data-go="ovrin" id="toToday">${t('toToday')}</button>
 <div class="stack"><h1>${t('sentinel')}</h1>
  <div class="tile sev${lv}" style="min-height:0"><span class="k">${!LIVE?t('noFeedTile'):past?t('dayOf',{d:fmtWhen(V.day.d)}):t('sentLevel')+(stale()?' · '+t('lastKnown').toLowerCase():'')}</span><span class="v" style="font-size:28px;letter-spacing:-.02em">${LIVE?tr(T.lvl)[lv]:t('noFeedTile')}</span><span>${!LIVE?t('noFeedH'):!past&&failN()?(lv?tr(T.lvlhint)[lv]+' ':'')+t('calmFail',{n:failN()}):tr(T.lvlhint)[lv]}</span></div>
  ${liveNote()}${dayBar()}</div>
 ${past?'':outlookCard()}
 ${lv>0?doCard(lv,past?t('dayDo'):t('doNow')):''}
 ${signalsCard()}
 ${past?'':watchCard()}
 ${past?'':highlightsCard()}
 ${past?'':earlyCard()}
 ${sourcesCard()}
 ${past?'':riseCard(lv)}`}
/* What to do if the level rises, folded so the Sentinel page stays within 6 phone screens (Reader first). */
let RISEOPEN=false;
function riseCard(lv){const ls=[2,3].filter(l=>l>lv);if(!ls.length)return '';
 return `<details class="card more" id="rise"${RISEOPEN?' open':''}><summary>${t('ifRise')}</summary>${ls.map(l=>`<div class="do" style="margin-top:8px"><span class="lbl">${t('ifLevel',{lvl:tr(T.lvl)[l]})}</span><ul>${tr(DO[l]).map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</details>`}
document.addEventListener('toggle',e=>{if(e.target&&e.target.id==='rise')RISEOPEN=e.target.open},true);

function weekTile(w){const its=wItems(w),left=wLeft(w),cw=curWeek(),done=!left.length,cls=done?'done':w===cw?'now':w<cw?'late':'';
 const meta=done?t('done'):w===cw?t('now'):w<cw?t('catchup'):(wCost(w)?'€'+wCost(w):t('free'));
 return `<button class="wk ${cls}" data-week="${w}" id="wk-${w}"><div class="row between" style="align-items:flex-start"><span class="ix">${String(w).padStart(2,'0')}</span><span class="meta">${meta}</span></div>
  <div class="stack" style="gap:4px"><span class="ttl">${tr(WTITLE[w])}</span><span class="meta">${its.length-left.length}/${its.length}</span></div></button>`}
function pageKit(){let g='';for(let w=1;w<=13;w++){if(TIER[w])g+=`<span class="lbl tierlbl">${t('tier',{n:TIER[w]})}</span>`;g+=weekTile(w)}
 return header()+`
 <div class="stack"><span class="lbl">${t('sentinel')} · ${t('kit')}</span><h2>${t('forHouse')}</h2>${chips()}</div>
 <div class="card"><span class="lbl">${t('autonomy')}</span>${meterHtml()}<p class="muted" style="font-size:14px">${t('target')}</p></div>
 <div class="weeks">${g}</div>
 <div class="stack"><div class="row"><button class="btn" id="printBtn">${t('print')}</button><button class="btn" id="resetBtn">${t('reset')}</button></div><p class="muted" style="font-size:14px" role="status">${printMsg?esc(printMsg)+' ':''}${t('printHint')}</p><p class="muted" style="font-size:14px">${priceNote()}</p></div>`}

function stepper(k){return `<div class="field"><span id="l-${k}">${t(k)}</span><div class="step"><button data-step="${k}" data-by="-1" aria-label="−">−</button><output id="n-${k}" aria-labelledby="l-${k}">${H()[k]}</output><button data-step="${k}" data-by="1" aria-label="+">+</button></div></div>`}
function sel(k,opts){return `<div class="field"><label for="s-${k}">${t(k)}</label><select id="s-${k}" data-sel="${k}">${opts.map(o=>`<option value="${o}" ${H()[k]===o?'selected':''}>${t(o)}</option>`).join('')}</select></div>`}
function pageHome(){const h=H();
 return header()+`
 <div class="stack"><h1>${t('settings')}</h1><h2>${t('forHouse')}</h2>${chips()}</div>
 ${q3Card('home')}
 <details class="card more" id="more-house"><summary>${t('moreT')}</summary><p class="muted" style="font-size:14px">${t('whyHouse')}</p>${sel('heat',['gas','electric','heatpump','wood','district'])}${sel('cooker',['gas','electric'])}${sel('outdoor',['none','balcony','garden'])}${sel('storage',['none','cupboard','cellar'])}${sel('nuc',['unknown','yes','no'])}
  <div class="field"><label for="c-car">${t('car')}</label><input type="checkbox" id="c-car" ${h.car?'checked':''}></div></details>
 <details class="card more" id="more-needs"><summary>${t('needsT')}</summary><p class="muted" style="font-size:14px">${t('whyNeeds')}</p>${['preg','rx','fridge','device','mob'].map(k=>`<div class="field"><label for="c-${k}">${t(k)}</label><input type="checkbox" id="c-${k}" data-flag="${k}" ${h.flags[k]?'checked':''}></div>`).join('')}</details>
 <details class="card more" id="more-name"><summary>${t('nameT')}</summary><div class="field"><label for="f-name">${t('name')}</label><input type="text" id="f-name" value="${esc(S.name)}" maxlength="30" autocomplete="given-name"></div><p class="muted" style="font-size:14px">${t('whyName')}</p></details>
 ${deCard()}
 ${soundCard()}
 ${shareCard('house')}${shareCard('circle')}
 <details class="card more" id="more-privacy"><summary>${t('privacy')}</summary><div class="lock">${[1,2,3,4].map(n=>{const on=n===1||(n===2&&S.share.house)||(n===3&&S.share.circle);return `<span class="lbl" style="color:${on?'var(--text)':'var(--text3)'}"><span class="dot" style="background:${on?'var(--mint)':'var(--slate)'}"></span> ${t('p'+n)}${n===2||n===3?' · '+t(on?'layerOn':'layerOff'):''}</span><span class="${on?'':'muted'}">${t('p'+n+'d')}</span>`}).join('')}</div></details>
 <div><button class="btn" id="aboutGo">${t('onbAbout')}</button></div>`}

let sheetW=0;
function sheet(w){sheetW=w;const its=wItems(w);
 $('sheetHost').innerHTML=`<div class="scrim" id="scrim"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t">
  <div class="row between"><div class="stack" style="gap:4px"><span class="lbl">${t('week')} ${String(w).padStart(2,'0')} · ${wCost(w)?'€'+wCost(w):t('free')}</span><h2 id="sh-t">${tr(WTITLE[w])}</h2></div><button class="btn" id="sh-close">${t('close')}</button></div>
  ${chips()}
  <div>${its.map(i=>{const tk=S.ticks[i.id],c=cost(i);return `<div class="item ${tk?'ticked':''}"><div class="row between" style="align-items:flex-start;flex-wrap:nowrap"><span class="nm">${tr(i.n)}</span><span class="price">${c?'€'+c:t('free')}</span></div>${deName(i)}
   ${i.q?`<span class="num" style="color:var(--text)">${i.q()}</span>`:''}<span class="why">${tr(i.y)}</span>${buyLine(i)}
   <div class="row"><button class="btn ${tk==='b'?'on':''}" data-tick="${i.id}" data-v="b" data-w="${w}" aria-pressed="${tk==='b'}">${c?t('bought'):t('doneBtn')}</button>${c?`<button class="btn ${tk==='h'?'on':''}" data-tick="${i.id}" data-v="h" data-w="${w}" aria-pressed="${tk==='h'}">${t('have')}</button>`:''}</div></div>`}).join('')}</div>
 </div></div>`;
 $('sh-close').focus()}
function closeSheet(){$('sheetHost').innerHTML='';render();const b=document.querySelector('[data-week="'+sheetW+'"]');if(b)b.focus()}

function printHtml(){const h=H();let s=`<div class="printonly"><div class="ph"><h2>Ovrin Sentinel · ${t('kit')}</h2><p>${t('summary')}: ${[h.adults&&t('chipA',{n:h.adults}),h.older&&t('chipO',{n:h.older}),h.kids&&t('chipK',{n:h.kids}),h.babies&&t('chipB',{n:h.babies}),...h.animals.map(a=>`${t(a.sp)} ${a.kg} kg`)].filter(Boolean).join(' · ')}</p>
 <p>${t('water')}: ${r1(waterPeople()+waterPets())} L ${t('perDay')}${hasPets()?` · ${t('petfood')}: ${r1(petKg())} kg ${t('perDay')}`:''}</p><p>${t('emergency')}</p></div><div class="pw">`;
 for(let w=1;w<=13;w++){const its=wItems(w);s+=`<div class="pt ${wLeft(w).length?'':'done'}"><strong>${t('week')} ${String(w).padStart(2,'0')} · ${tr(WTITLE[w])}</strong><ul>${its.map(i=>`<li class="${S.ticks[i.id]?'x':''}">${tr(i.n)}${dePrint(i)}${i.q?' · '+i.q():''}${cost(i)?' · €'+cost(i):''}</li>`).join('')}</ul></div>`}
 return s+`</div>${kitPrintPlan()}<p style="margin-top:6mm;font-size:9pt">${t('printed',{d:new Date().toLocaleDateString(S.lang)})} ${t('est')}</p></div>`}

const PCSS='body{font-family:Geist,system-ui,-apple-system,Segoe UI,sans-serif;background:#fff;color:#111114;font-size:11pt;margin:12mm}h2{margin:0 0 2mm}p{margin:1mm 0}.pw{display:grid;grid-template-columns:1fr 1fr;gap:6mm}.pt{border:1px solid #111114;border-top:6mm solid #F0414F;border-radius:3mm;padding:4mm;break-inside:avoid}.pt.done{border-top-color:#8FE8CF}.pt ul{list-style:none;margin:2mm 0 0;padding:0}.pt li{margin:1.5mm 0;font-size:9.5pt;line-height:1.3}.pt li::before{content:"\\25A1  "}.pt li.x::before{content:"\\25A0  "}.ph{margin-bottom:6mm}button{font:inherit;padding:3mm 6mm;margin-bottom:6mm;border:1px solid #111114;border-radius:2mm;background:#fff}@page{size:A4;margin:0}@media print{button{display:none}}';
function printDoc(){return '<!doctype html><html lang="'+S.lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ovrin Sentinel · '+t('kit')+'</title><style>'+PCSS+'</style></head><body><button onclick="window.print()">'+t('printNow')+'</button>'+printHtml()+'</body></html>'}
let DL=null,printMsg='';
function doPrint(){if(!DL){try{window.print()}catch(x){}return}
 DL.save({filename:'ovrin-sentinel-kit.html',data:printDoc()}).then(()=>{printMsg=t('saved');render(true)}).catch(e=>{if(e&&e.code==='declined')return;printMsg=t('printFail');render(true)})}
const PAGES={search:pageSearch,ovrin:pageOvrin,sentinel:pageSentinel,y27:page2027,kit:kitPage,check:pageCheck,home:pageHome,map:pageMap,about:pageAbout};
const TABS=['ovrin','kit','check','map'],tabOf=p=>p==='sentinel'||p==='y27'||p==='search'?'ovrin':p;
const tabName=p=>t({ovrin:'tabToday',kit:'tabReady',check:'tabCheck',map:'map'}[p]);
function render(keepFocus){
 const f=keepFocus&&document.activeElement&&document.activeElement.id;
 document.documentElement.lang=S.lang;
 const PT={ovrin:t('tabToday'),kit:t('tabReady'),check:t('tabCheck'),map:t('map'),search:t('srchBtn'),sentinel:t('sentinel'),y27:'2027',home:t('settings'),about:t('onbAbout')};
 document.title=(PT[S.page]||'Ovrin Sentinel')+' · Ovrin Sentinel';
 document.body.classList.remove('kflow');
 $('app').innerHTML=PAGES[S.page]()+printHtml();
 $('tabs').innerHTML=TABS.map(p=>`<button class="tab" id="tab-${p}" data-go="${p}" ${tabOf(S.page)===p?'aria-current="page"':''} style="--sig:${p==='ovrin'?'var(--ovrin)':p==='map'?'var(--sky)':'var(--flare)'}"><span class="dot"></span>${tabName(p)}</button>`).join('');
 if(S.page==='map'&&window.OvrinEscape)window.OvrinEscape.attach(S.lang);
 if(f&&$(f))$(f).focus();
 save()}
async function repairApp(){try{if(navigator.serviceWorker){const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()))}if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(e){}location.reload()}
function go(p){S.page=p;render();window.scrollTo(0,0);const h=document.querySelector('#app h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}

let resetArmed=0;
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-go]');
 if(e.target.id==='scrim'){closeSheet();return}
 if(!b)return;const d=b.dataset;
 if(intelClick(b,d))return;
 if(kitClick(b,d))return;
 if(shopClick(b,d))return;
 if(buyClick(b,d))return;
 if(earlyClick(b,d))return;
 if(setupClick(b,d))return;
 if(pwaClick(b))return;
 if(sharefileClick(b,d))return;
 if(guideClick(b))return;
 if(fourClick(b,d))return;
 if(d.lang){S.lang=d.lang;render();if($('lang-'+d.lang))$('lang-'+d.lang).focus();return}
 if(d.repair){repairApp();return}
 if(d.retry){LIVE_TRY=0;liveErr='';feedReason='';loadLive();return}
 if(d.go){go(d.go);return}
 if(d.srcall){SRCOPEN=true;SRCALL=d.srcall==='1';SRCPG=0;render();const nb=$(SRCALL?'srcEvery':'srcMine');if(nb)nb.focus();return}
 if(d.srcpg){SRCOPEN=true;SRCPG+=+d.srcpg;render();const nb=$(d.srcpg==='1'?'srcNext':'srcPrev'),ob=$(d.srcpg==='1'?'srcPrev':'srcNext');if(nb&&!nb.disabled)nb.focus();else if(ob)ob.focus();return}
 if(d.th){STH=d.th;render();if($('th-'+d.th))$('th-'+d.th).focus();return}
 if(d.grp){PICKED=true;SGRP=d.grp;SCAT='';SPG=0;SALL=false;render();if($('grp-'+d.grp))$('grp-'+d.grp).focus();return}
 if(d.cat){PICKED=true;SCAT=d.cat;SPG=0;SALL=false;render();if($('cat-'+d.cat))$('cat-'+d.cat).focus();return}
 if(b.id==='sAll'){SALL=!SALL;SPG=0;render();if($('sAll'))$('sAll').focus();return}
 if(d.spg){SPG+=+d.spg;render();const nb=$(d.spg==='1'?'sNext':'sPrev'),ob=$(d.spg==='1'?'sPrev':'sNext');if(nb&&!nb.disabled)nb.focus();else if(ob)ob.focus();return}
 if(b.id==='refLive'){SDAY='';location.reload();render();if($('refLive'))$('refLive').focus();return}
 if(d.week){sheet(+d.week);return}
 if(d.tick){S.ticks[d.tick]===d.v?delete S.ticks[d.tick]:S.ticks[d.tick]=d.v;S.tt[d.tick]=Date.now();save();const sc=document.querySelector('.sheet'),y=sc?sc.scrollTop:0;if(d.w===undefined){render(true);const nb=document.querySelector(`[data-tick="${d.tick}"][data-v="${d.v}"]`);if(nb)nb.focus();return}sheet(+d.w);const s2=document.querySelector('.sheet');if(s2)s2.scrollTop=y;const nb=document.querySelector(`[data-tick="${d.tick}"][data-v="${d.v}"]`);if(nb)nb.focus();return}
 if(b.id==='sh-close'){closeSheet();return}
 if(d.step){const k=d.step,v=Math.max(k==='adults'&&H().older===0?0:0,Math.min(12,H()[k]+ +d.by));H()[k]=v;if(persons()===0)H().adults=1;S.ht=Date.now();render();const nb=document.querySelector(`[data-step="${k}"][data-by="${d.by}"]`);if(nb)nb.focus();return}
 if(d.rm){H().animals.splice(+d.rm,1);S.ht=Date.now();render();return}
 if(b.id==='addAnimal'){H().animals.push({sp:'dog',kg:20,stage:'adult',neut:true});S.ht=Date.now();render();return}
 if(b.id==='printBtn'){doPrint();return}
 if(d.mk){S.ht=Date.now();startShare(d.mk,newCode());if($('leave-'+d.mk))$('leave-'+d.mk).focus();return}
 if(d.join){const c=normCode($('code-'+d.join).value);if(!c){MSG[d.join]=t('badCode');render(true);return}if(d.join==='house')S.ht=0;startShare(d.join,c);return}
 if(d.leave){const L=d.leave;if(Date.now()-leaveArmed[L]<4000){leaveArmed[L]=0;leaveShare(L)}else{leaveArmed[L]=Date.now();b.textContent=t('leaveSure')}return}
 if(d.st){S.share.st=d.st;S.share.stT=Date.now();render();if($('st-'+d.st))$('st-'+d.st).focus();return}
 if(d.copy){const L=d.copy,el=$('out-'+L),fail=()=>{MSG[L]=t('copyFail');render(true);const e2=$('out-'+L);if(e2){e2.focus();e2.select()}};
  try{navigator.clipboard.writeText(OUT[L]).then(()=>{MSG[L]=t('copied');render(true)},fail)}catch(x){fail()}return}
 if(d.add){addUpdate(d.add,$('in-'+d.add).value);return}
 if(d.rmp){const [L,id]=d.rmp.split(':');delete S.peers[L][id];render();return}
 if(b.id==='resetBtn'){if(Date.now()-resetArmed<4000){for(const k in S.tt)S.tt[k]=Date.now();S.ticks={};resetArmed=0;render()}else{resetArmed=Date.now();b.textContent=t('sure')}return}
});
document.addEventListener('change',e=>{const el=e.target,d=el.dataset;
 if(kitChange(el,d))return;
 if(sharefileChange(el,d))return;
 if(fourChange(el))return;
 if(el.id==='sDay'){SDAY=el.value;SPG=0;SALL=false;render();if($('sDay'))$('sDay').focus();return}
 if(el.id==='sSort'){SSORT=el.value;SPG=0;render();if($('sSort'))$('sSort').focus();return}
 if(el.id==='f-name'){S.name=el.value.trim();save();return}
 if(d.flag){H().flags[d.flag]=el.checked;S.ht=Date.now();render(true);return}
 if(el.id==='c-car'){H().car=el.checked;S.ht=Date.now();save();return}
 if(el.id==='c-sound'){S.sound=el.checked;save();if(el.checked)alarm();return}
 if(el.id==='f-rally'){S.share.rally=el.value.trim().slice(0,50);S.share.stT=Date.now();save();return}
 if(d.sel){H()[d.sel]=el.value;S.ht=Date.now();render(true);return}
 if(d.a!==undefined){const a=H().animals[+d.a];if(!a)return;
  if(d.k==='kg')a.kg=Math.max(1,Math.min(90,parseFloat(el.value)||1));else if(d.k==='neut')a.neut=el.checked;else a[d.k]=el.value;S.ht=Date.now();render(true)}
});
document.addEventListener('keydown',e=>{const tb=e.target.closest&&e.target.closest('[role=tab]');if(!tb||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 const all=[...tb.parentElement.querySelectorAll('[role=tab]')],i=all.indexOf(tb),j=e.key==='Home'?0:e.key==='End'?all.length-1:(i+(e.key==='ArrowRight'?1:-1)+all.length)%all.length;
 e.preventDefault();all[j].click()});
document.addEventListener('keydown',e=>{const sh=document.querySelector('.sheet');if(!sh)return;
 if(e.key==='Escape'){closeSheet();return}
 if(e.key==='Tab'){const f=[...sh.querySelectorAll('button,a[href],input,select')];if(!f.length)return;const a=f[0],z=f[f.length-1];
  if(!sh.contains(document.activeElement)){e.preventDefault();a.focus()}
  else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
  else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
document.addEventListener('focusout',()=>{if(pend)setTimeout(()=>{if(pend)softRender()},0)});
let wasStale=false;setInterval(()=>{const s=stale();if(s!==wasStale){wasStale=s;if(!document.querySelector('.sheet'))render(true)}},60000);
if(!PAGES[S.page])S.page='ovrin';
/* Deep link: #setup opens the Recommended setup plan (shareable, and used by reader-check). */
if(location.hash==='#setup'){S.page='kit';KV='setup'}
if(location.hash==='#dos'){S.page='kit';KV='dos'}
render();
/* Live data: inside claude.ai through the viewer's Drive connector; everywhere else (a file, any web server,
   the installed app) from live.js next to this page, so no account, connector or vendor is needed. */
function loadLiveJs(){UNVERIFIED=true;busy(true);const s=document.createElement('script');s.src='live.js'+(location.protocol==='file:'?'':'?t='+Date.now());
 s.onload=()=>{busy(false);const d=window.SENTINEL_LIVE;if(d){d.unverified=true;setLive(d)}s.remove()};s.onerror=()=>{busy(false);UNVERIFIED=false;s.remove()};document.head.appendChild(s)}
/* The mark thinks while the feed loads (no-op where the mark is not on the page, as in tests). */
function busy(on){if(typeof markBusy==='function')markBusy(on)}
/* Served from a web address with a pinned key: only the signed feed is accepted (feed.js). If the feed is
   older than the last one this device saw, it is still signed: show it as "last known", never as current.
   If no signed feed can be loaded at all, the unsigned copy is a labelled last resort, never silent. */
let LIVE_TRY=0;
async function loadLive(){const keys=window.OVRIN_FEED_KEYS||[];
 if(location.protocol==='file:'||!keys.length||!(window.crypto&&crypto.subtle)||!window.ovrinVerifyFeed)return loadLiveJs();
 let nb='';try{nb=localStorage.getItem('ovrin.feed.nb')||''}catch(e){}
 busy(true);
 try{
  const r=await fetch('live.signed.json?t='+Date.now(),{cache:'no-store'});
  if(!r.ok){feedReason='http '+r.status;throw new Error(feedReason)}
  let env;try{env=await r.json()}catch(e){feedReason='json';throw e}
  let d;
  try{d=await ovrinVerifyFeed(env,keys,{notBefore:nb})}
  catch(e){
   if(e&&e.reason==='rollback'){d=await ovrinVerifyFeed(env,keys,{notBefore:''});d.rolledBack=true;feedReason='rollback'}
   else{feedReason=(e&&e.reason)||'signature';throw e}
  }
  UNVERIFIED=false;busy(false);LIVE_TRY=0;try{localStorage.setItem('ovrin.feed.nb',d.updated)}catch(e){}setLive(d);
 }catch(e){
  busy(false);console.warn('Live feed not loaded:',e&&e.message);
  if(e&&e.reason){liveErr='refused';render(true);return}
  if(LIVE_TRY<2&&typeof setTimeout==='function'){LIVE_TRY++;setTimeout(()=>{if(!LIVE)loadLive()},2500);return}
  if(!liveErr)liveErr='failed';render(true)
 }
}
const IN_CLAUDE=!!(window.claude&&window.claude.use);
if(!IN_CLAUDE)loadLive();
else{liveErr='hosted';window.claude.use('downloads').then(d=>{DL=d});
 Promise.all([window.claude.use('db'),window.claude.use('user')]).then(([db,u])=>{if(!db||!u||!CAN)return;u.id().then(id=>{if(!id)return;DB=db;UID=id;watch('house');watch('circle');SIG.house=SIG.circle='';syncSoon()})}).catch(()=>{})}
const PWA=pwaStart(IN_CLAUDE);
