/* Intel layer (the owner, 2026-12-01): every one of the 17 areas carries real content; every item has a short
   introduction, a date and time, and a link to its own source (or says it has none); every area has key
   highlights and advice taken from an official page, checked on RCHK; one advanced search over all intel;
   the Today briefing summarises all areas in one screen; saved YouTube videos are listed as they are.
   Display only: it never changes Sentinel's level (LIVE.level) or the feed. No network, no model.
   Loaded after areas.js and before app.js; uses the app's T, t(), tr(), esc(), S, LIVE, AR, DOMS at call time. */

const INTEL_T={
 brSum:['{n} items read in {a} areas.','{n} items gelezen in {a} domeinen.','{n} éléments lus dans {a} domaines.'],
 brAtt:['Needs attention: {x}.','Vraagt aandacht: {x}.','Demande de l’attention : {x}.'],
 brAtt1:['Needs attention: {x}.','Vraagt aandacht: {x}.','Demande de l’attention : {x}.'],
 brRest:['{n} calm.','{n} rustig.','{n} calmes.'],
 brCalm:['{n} areas monitored and calm.','{n} domeinen gevolgd en rustig.','{n} domaines suivis et calmes.'],
 brUnmon:['{n} areas not monitored automatically.','{n} domeinen niet automatisch gevolgd.','{n} domaines non suivis automatiquement.'],
 brAll0:['All areas are calm.','Alle domeinen zijn rustig.','Tous les domaines sont calmes.'],
 brFail:['{n} source not answering: calm is not certain everywhere.','{n} bron antwoordt niet: rustig is niet overal zeker.','{n} source ne répond pas : le calme n’est pas certain partout.'],
 brFailN:['{n} sources not answering: calm is not certain everywhere.','{n} bronnen antwoorden niet: rustig is niet overal zeker.','{n} sources ne répondent pas : le calme n’est pas certain partout.'],
 brGrp:['Areas at a glance','Domeinen in één oogopslag','Les domaines en un coup d’œil'],
 grpCalm:['All calm','Alles rustig','Tout est calme'],
 grpAtt:['{a} of {b} to watch','{a} van {b} opvolgen','{a} sur {b} à suivre'],
 whyT:['Why this level?','Waarom dit niveau?','Pourquoi ce niveau ?'],
 whyP:['The level is set by these reports. Other areas can have signals without raising it.','Het niveau wordt door deze meldingen bepaald. Andere domeinen kunnen signalen hebben zonder het niveau te verhogen.','Le niveau est fixé par ces signalements. D’autres domaines peuvent avoir des signaux sans faire monter le niveau.'],
 whyNone:['This feed does not include the reason for the level yet.','Deze feed bevat de reden voor het niveau nog niet.','Ce flux n’inclut pas encore la raison du niveau.'],
 lifeT:['For daily life:','Voor het dagelijks leven:','Au quotidien :'],
 brTop:['Most important now','Nu het belangrijkst','Le plus important maintenant'],
 brTopNone:['Nothing above calm right now.','Niets boven rustig op dit moment.','Rien au-dessus du calme pour l’instant.'],
 srchBtn:['Search all intel','Zoek in alle info','Chercher dans toutes les infos'],
 /* the introduction of one item */
 in_OFFICIAL:['Official notice from {w}','Officieel bericht van {w}','Avis officiel de {w}'],
 in_MEASURED:['Measurement by {w}','Meting door {w}','Mesure de {w}'],
 in_MEDIA:['News report from {w}','Nieuwsbericht van {w}','Article de presse de {w}'],
 in_X:['Report from {w}','Bericht van {w}','Signalement de {w}'],
 pl_home:[', about Belgium',', over België',', sur la Belgique'],
 pl_neighbour:[', about a neighbouring country',', over een buurland',', sur un pays voisin'],
 pl_europe:[', about elsewhere in Europe',', over elders in Europa',', sur un autre pays d’Europe'],
 pl_world:[', about a place outside Europe',', over een plaats buiten Europa',', sur un lieu hors d’Europe'],
 sure_off:['It comes straight from the source.','Het komt rechtstreeks van de bron.','L’information vient directement de la source.'],
 sure_conf:['Confirmed by {n} independent outlets.','Bevestigd door {n} onafhankelijke media.','Confirmé par {n} médias indépendants.'],
 sure_many:['Carried by {n} outlets; no official confirmation yet.','Gebracht door {n} media; nog geen officiële bevestiging.','Repris par {n} médias ; pas encore de confirmation officielle.'],
 sure_one:['One outlet only; not confirmed.','Slechts één medium; niet bevestigd.','Un seul média ; non confirmé.'],
 sure_unk:['Not confirmed by an official source.','Niet bevestigd door een officiële bron.','Non confirmé par une source officielle.'],
 sure_copy:['Several sites copy the same text.','Meerdere sites nemen dezelfde tekst over.','Plusieurs sites reprennent le même texte.'],
 mean0:['Below Sentinel’s alert threshold: nothing to do.','Onder de alarmdrempel van Sentinel: niets te doen.','Sous le seuil d’alerte de Sentinel : rien à faire.'],
 mean1:['Worth watching: no action beyond your kit.','Om op te volgen: niets extra buiten je pakket.','À suivre : rien de plus que votre kit.'],
 mean2:['Act on this area’s advice now.','Volg nu het advies van dit domein.','Suivez maintenant les conseils de ce domaine.'],
 mean3:['Follow official instructions now.','Volg nu de officiële instructies.','Suivez maintenant les consignes officielles.'],
 meanOld:['Old figure: background only.','Oud cijfer: alleen achtergrond.','Chiffre ancien : contexte seulement.'],
 viaG:['Opens via Google News, which forwards to the outlet.','Opent via Google Nieuws, dat doorstuurt naar het medium.','S’ouvre via Google Actualités, qui renvoie vers le média.'],
 viaM:['MSN copy of a publisher’s article; the original outlet is named on that page.','MSN-kopie van een artikel van een uitgever; het oorspronkelijke medium staat op die pagina.','Copie MSN d’un article d’éditeur ; le média d’origine est indiqué sur cette page.'],
 cntOnly:['A count of headlines, not one article.','Een telling van koppen, geen enkel artikel.','Un comptage de titres, pas un article.'],
 noLink:['No link to the source was given.','De bron gaf geen link.','La source n’a pas donné de lien.'],
 noDate:['The source gives no date.','De bron geeft geen datum.','La source ne donne pas de date.'],
 dayOnly:['{d} (the source gives the day, not the time)','{d} (de bron geeft de dag, niet het uur)','{d} (la source donne le jour, pas l’heure)'],
 /* an area's key highlights */
 abLive:['{n} reports above calm; highest: {lvl}.','{n} meldingen boven rustig; hoogste: {lvl}.','{n} signalements au-dessus du calme ; le plus haut : {lvl}.'],
 abLive1:['1 report above calm: {lvl}.','1 melding boven rustig: {lvl}.','1 signalement au-dessus du calme : {lvl}.'],
 abNew:['Newest: {d}, {x}','Nieuwste: {d}, {x}','Le plus récent : {d}, {x}'],
 abWhere:['Where: {x}.','Waar: {x}.','Où : {x}.'],
 wh_home:['{n} about Belgium','{n} over België','{n} sur la Belgique'],
 wh_neighbour:['{n} in a neighbouring country','{n} in een buurland','{n} dans un pays voisin'],
 wh_europe:['{n} elsewhere in Europe','{n} elders in Europa','{n} ailleurs en Europe'],
 wh_world:['{n} outside Europe','{n} buiten Europa','{n} hors d’Europe'],
 wh_none:['{n} with no place given','{n} zonder plaats','{n} sans lieu précisé'],
 abSure:['{a} of {n} from official agencies or measurements; the rest are news reports.','{a} van {n} van officiële instanties of metingen; de rest zijn nieuwsberichten.','{a} sur {n} viennent d’agences officielles ou de mesures ; le reste sont des articles de presse.'],
 abChk:['Sentinel also read {m} normal items here (newest {d}).','Sentinel las hier ook {m} normale items (nieuwste {d}).','Sentinel a aussi lu {m} éléments normaux ici (le plus récent {d}).'],
 abCalm:['Calm: Sentinel read {m} items here and none was above calm (newest {d}).','Rustig: Sentinel las hier {m} items en geen enkel was boven rustig (nieuwste {d}).','Calme : Sentinel a lu {m} éléments ici, aucun au-dessus du calme (le plus récent {d}).'],
 abCalm0:['Calm: no report above calm in the last scan.','Rustig: geen melding boven rustig in de laatste scan.','Calme : aucun signalement au-dessus du calme lors du dernier passage.'],
 abNotW:['Sentinel has no direct source for this area yet; it files here the headlines that name it.','Sentinel heeft nog geen eigen bron voor dit domein; het plaatst hier de koppen die het noemen.','Sentinel n’a pas encore de source directe pour ce domaine ; il y classe les titres qui le citent.'],
 abEv:['Last real event on record: {d}, {x}.','Laatste echte gebeurtenis: {d}, {x}.','Dernier événement réel connu : {d}, {x}.'],
 recSrc:['Source: {p} · checked {d}','Bron: {p} · gecontroleerd {d}','Source : {p} · vérifié le {d}'],
 recNow:['Now, because this area moved','Nu, omdat dit domein beweegt','Maintenant, car ce domaine bouge'],
 chkT:['Checked and normal ({n})','Gecontroleerd en normaal ({n})','Vérifié et normal ({n})'],
 chkNote:['What Sentinel read here and found below its alert threshold, newest first.','Wat Sentinel hier las en onder de alarmdrempel vond, nieuwste eerst.','Ce que Sentinel a lu ici et trouvé sous son seuil d’alerte, du plus récent au plus ancien.'],
 /* search */
 srchT:['Search','Zoeken','Recherche'],
 srchIntro:['Searches signals, normal checks, earlier days, news from Belgium and Europe, official documents, past events, fact checks and saved videos. Put "quotes" around an exact phrase; -word leaves a word out.','Zoekt in signalen, normale controles, vorige dagen, nieuws uit België en Europa, officiële documenten, eerdere gebeurtenissen, factchecks en bewaarde video’s. Zet "aanhalingstekens" rond een exacte zin; -woord laat een woord weg.','Cherche dans les signaux, contrôles normaux, jours précédents, l’actualité de Belgique et d’Europe, documents officiels, événements passés, vérifications et vidéos enregistrées. Mettez des "guillemets" autour d’une phrase exacte ; -mot exclut un mot.'],
 srchLbl:['Words to find','Woorden om te zoeken','Mots à chercher'],
 srchPh:['For example: power cut Brussels','Bijvoorbeeld: stroompanne Brussel','Par exemple : panne Bruxelles'],
 srchFilters:['Filters','Filters','Filtres'],
 fArea:['Area','Domein','Domaine'], fAnyArea:['All areas','Alle domeinen','Tous les domaines'],
 fLv:['Level','Niveau','Niveau'], lvAny:['Any level','Elk niveau','Tout niveau'], lvW:['Watch or higher','Let op of hoger','Vigilance ou plus'], lvA:['Warning or higher','Waarschuwing of hoger','Alerte ou plus'],
 fKind:['Kind','Soort','Type'], kAll:['All kinds','Alle soorten','Tous les types'],
 k_sig:['Signal','Signaal','Signal'], k_chk:['Checked, normal','Gecontroleerd, normaal','Vérifié, normal'], k_past:['Earlier day','Vorige dag','Jour précédent'],
 k_early:['Official document','Officieel document','Document officiel'], k_ev:['Past event','Eerdere gebeurtenis','Événement passé'], k_fc:['Fact check','Factcheck','Vérification'], k_vid:['Saved video','Bewaarde video','Vidéo enregistrée'],
 fSrc:['Source','Bron','Source'], sAny:['Any source','Elke bron','Toute source'], s_OFFICIAL:['Official','Officieel','Officielle'], s_MEASURED:['Measured','Gemeten','Mesurée'], s_MEDIA:['News','Nieuws','Presse'],
 fPer:['Period','Periode','Période'], perAll:['Any time','Altijd','Toute période'], per1:['Last 24 hours','Laatste 24 uur','Dernières 24 heures'], per7:['Last 7 days','Laatste 7 dagen','7 derniers jours'], per30:['Last 30 days','Laatste 30 dagen','30 derniers jours'],
 srchN:['{n} results','{n} resultaten','{n} résultats'], srchN1:['1 result','1 resultaat','1 résultat'],
 srchEmptyT:['Search the whole record','Zoek in het volledige overzicht','Chercher dans tout l’historique'],
 srchEmptyP:['Start with a word, a place or a date. Everything Sentinel read is searchable: signals, calm checks, earlier days, news, official documents, past events, fact checks and videos.','Begin met een woord, een plaats of een datum. Alles wat Sentinel las is doorzoekbaar: signalen, rustige controles, eerdere dagen, nieuws, officiële documenten, eerdere gebeurtenissen, factchecks en video’s.','Commencez par un mot, un lieu ou une date. Tout ce que Sentinel a lu est consultable : signaux, contrôles calmes, jours précédents, actualités, documents officiels, événements passés, vérifications et vidéos.'],
 srchEx1:['power cut Brussels','stroompanne Brussel','panne Bruxelles'],
 srchEx2:['Ebola','ebola','Ebola'],
 srchEx3:['cash limit','cashlimiet','limite espèces'],
 srch0:['No result. Try fewer words or another filter.','Geen resultaat. Probeer minder woorden of een andere filter.','Aucun résultat. Essayez moins de mots ou un autre filtre.'],
 srchClear:['Clear search','Wis zoekopdracht','Effacer la recherche'],
 /* saved videos */
 vidT:['Your saved videos: what they claim, what holds','Je bewaarde video’s: wat ze beweren, wat klopt','Vos vidéos enregistrées : ce qu’elles affirment, ce qui tient'],
 vidIntro:['Every video from your YouTube Watch Later list, each with a direct link. Checked videos come first: how many of their claims held up against primary sources, the main point, and what it means for the household. Claims of unchecked videos are the creators’ own words.','Elke video uit je YouTube-lijst Later bekijken, elk met een directe link. Gecontroleerde video’s eerst: hoeveel beweringen standhielden tegenover primaire bronnen, het hoofdpunt, en wat het betekent voor het huishouden. Beweringen van niet-gecontroleerde video’s zijn de eigen woorden van de makers.','Chaque vidéo de votre liste YouTube À regarder plus tard, avec un lien direct. Les vidéos vérifiées d’abord : combien d’affirmations ont tenu face aux sources primaires, le point principal, et ce que cela signifie pour le foyer. Les affirmations des vidéos non vérifiées sont les propos des créateurs.'],
 vNoTitle:['Video by {c} (title not read yet)','Video van {c} (titel nog niet gelezen)','Vidéo de {c} (titre pas encore lu)'],
 vcSum:['{n} videos · {k} checked · {f} with a false title or claim','{n} video’s · {k} gecontroleerd · {f} met een valse titel of bewering','{n} vidéos · {k} vérifiées · {f} avec un titre ou une affirmation faux'],
 vcShow:['Show','Toon','Afficher'], vcCk:['Checked ({n})','Gecontroleerd ({n})','Vérifiées ({n})'], vcAll:['All ({n})','Alle ({n})','Toutes ({n})'],
 vcChecked:['Checked {d}:','Gecontroleerd {d}:','Vérifiée le {d} :'],
 vc_ok:['{n} confirmed','{n} bevestigd','{n} confirmées'], vc_pt:['{n} partly true','{n} deels waar','{n} en partie vraies'], vc_f:['{n} false','{n} vals','{n} fausses'],
 vc_nc:['{n} not confirmed','{n} niet bevestigd','{n} non confirmées'], vc_op:['{n} opinion','{n} mening','{n} opinions'],
 vc_x_split:['{n} split','{n} gesplitst','{n} partagées'], vc_x_mixed:['{n} mixed','{n} gemengd','{n} mixtes'],
 vcHouse:['For the household:','Voor het huishouden:','Pour le foyer :'],
 vcFc:['Fact-checked claims: {x}','Gecontroleerde beweringen: {x}','Affirmations vérifiées : {x}'],
 vl_TRUE:['True','Waar','Vrai'], vl_PARTLY:['Partly true','Deels waar','En partie vrai'], vl_FALSE:['False','Vals','Faux'], vl_NOT_CONFIRMED:['Not confirmed','Niet bevestigd','Non confirmé'],
 vcClaims:['What it claims ({n} claims)','Wat ze beweert ({n} beweringen)','Ce qu’elle affirme ({n} affirmations)'],
 vcClaimsNote:['The main claims, as the video says them, with the moment and the source the video itself gives. Not checked by Ovrin.','De hoofdbeweringen zoals de video ze zegt, met het moment en de bron die de video zelf geeft. Niet gecontroleerd door Ovrin.','Les principales affirmations, telles que la vidéo les dit, avec le moment et la source que la vidéo donne. Non vérifiées par Ovrin.'],
 vcAt:['at {x}','op {x}','à {x}'],
 vidBtn:['Videos ({n} checked)','Video’s ({n} gecontroleerd)','Vidéos ({n} vérifiées)'],
 vidRead:['List read {d}.','Lijst gelezen op {d}.','Liste lue le {d}.'],
 vidStale:['The list was last read {n} days ago: the periodic check did not run.','De lijst werd {n} dagen geleden voor het laatst gelezen: de periodieke controle liep niet.','La liste a été lue il y a {n} jours : la vérification périodique ne s’est pas faite.'],
 vidNew:['New','Nieuw','Nouveau'], vidPub:['Published {d}','Gepubliceerd {d}','Publié le {d}'], vidNoPub:['Publication date not read yet','Publicatiedatum nog niet gelezen','Date de publication pas encore lue'],
 vidNone:['No saved list has been read yet.','Er is nog geen bewaarde lijst gelezen.','Aucune liste enregistrée n’a encore été lue.'],
 vidShow:['Show the {n} videos','Toon de {n} video’s','Afficher les {n} vidéos'],
 /* Belgium now */
 beT:['Belgium and Europe now','België en Europa nu','La Belgique et l’Europe maintenant'],
 beIntro:['Last 36 hours from {n} newsrooms, your language first. For context only: never changes the Sentinel level.','Laatste 36 uur van {n} redacties, jouw taal eerst. Enkel ter context: verandert het Sentinel-niveau nooit.','Les 36 dernières heures de {n} rédactions, votre langue d’abord. Pour le contexte seulement : ne change jamais le niveau Sentinel.'],
 beTabs:['Country','Land','Pays'], c_BE:['Belgium','België','Belgique'], c_NL:['Netherlands','Nederland','Pays-Bas'], c_FR:['France','Frankrijk','France'], c_EU:['Europe','Europa','Europe'],
 beFrom:['From {x}.','Van {x}.','De {x}.'],
 beRead:['Read {d}.','Gelezen {d}.','Lu le {d}.'],
 beFail:['Not answering: {x}.','Antwoordt niet: {x}.','Ne répond pas : {x}.'],
 beNone:['The Belgian headlines are not in this copy of the feed yet. They come with the next update from the home Mac.','De Belgische koppen zitten nog niet in deze kopie van de feed. Ze komen met de volgende update van de Mac thuis.','Les titres belges ne sont pas encore dans cette copie du flux. Ils arrivent avec la prochaine mise à jour depuis le Mac de la maison.'],
 beEmpty:['No Belgian headline in the last 36 hours could be read.','Geen Belgische kop van de laatste 36 uur kon gelezen worden.','Aucun titre belge des 36 dernières heures n’a pu être lu.'],
 beShow:['Show all {n}','Toon alle {n}','Afficher les {n}'], beHide:['Show fewer','Toon minder','Afficher moins'],
 k_be:['Belgian news','Belgisch nieuws','Actualité belge']
};
function intelText(){Object.assign(T,INTEL_T)}

/* ---------- official advice per area ----------
   Each line restates one official page, fetched and matched word for word on RCHK (docs/sources/2026-12-01-area-advice.md).
   r = be ready (always shown); a = when the area moves (shown first when it is above calm). */
const RCHK='2026-12-01',CC='https://crisiscenter.be/en/risks-belgium/';
const ARSRC={
 kit:[['Crisis Centre: emergency kit at home','Crisiscentrum: noodkit thuis','Centre de crise : kit d’urgence à domicile'],'https://crisiscenter.be/en/what-can-you-do/build-emergency-kit/emergency-kit-home'],
 cash:[['MCF (Sweden): payments and cash in a crisis','MCF (Zweden): betalen en cash in een crisis','MCF (Suède) : paiements et espèces en temps de crise'],'https://www.mcf.se/en/advice-for-individuals/home-preparedness--prepping-for-at-least-a-week/payments-and-cash-in-times-of-crisis/'],
 elec:[['Crisis Centre: power cut','Crisiscentrum: stroompanne','Centre de crise : coupure d’électricité'],CC+'societal-risks/failure-electricity-supply'],
 water:[['Crisis Centre: drinking-water cut','Crisiscentrum: uitval drinkwater','Centre de crise : coupure d’eau potable'],CC+'societal-risks/failure-drinking-water-supply'],
 gas:[['Crisis Centre: gas shortage','Crisiscentrum: gastekort','Centre de crise : pénurie de gaz'],CC+'maatschappelijke-risicos/failure-natural-gas-supply'],
 digi:[['Crisis Centre: phone and internet failure','Crisiscentrum: uitval telefoon en internet','Centre de crise : panne du téléphone et d’internet'],CC+'societal-risks/failure-digital-infrastructure'],
 digsp:[['Crisis Centre: failure of digital services','Crisiscentrum: uitval digitale diensten','Centre de crise : panne des services numériques'],CC+'maatschappelijke-risicos/failure-digital-service-providers'],
 health:[['Crisis Centre: infectious diseases','Crisiscentrum: infectieziekten','Centre de crise : maladies infectieuses'],CC+'health-risks/infectious-diseases'],
 food:[['Crisis Centre: contaminated food','Crisiscentrum: besmette voeding','Centre de crise : aliments contaminés'],CC+'health-risks/contamination-food-or-feed'],
 wind:[['Crisis Centre: storms','Crisiscentrum: storm','Centre de crise : tempêtes'],CC+'natural-risks/wind'],
 flood:[['Crisis Centre: river floods','Crisiscentrum: overstromingen','Centre de crise : inondations'],CC+'natural-risks/fluvial-riverine-flood'],
 soft:[['Crisis Centre: attacks on public places','Crisiscentrum: aanslagen op publieke plaatsen','Centre de crise : attentats dans les lieux publics'],CC+'security-risks/attack-against-soft-target'],
 iac:[['Crisis Centre: armed conflict','Crisiscentrum: gewapend conflict','Centre de crise : conflit armé'],CC+'security-risks/international-armed-conflict-iac'],
 nuc:[['nucleairrisico.be: questions and answers','nucleairrisico.be: veelgestelde vragen','nucleairrisico.be : questions fréquentes'],'https://nucleairrisico.be/nl/faq'],
 bealert:[['BE-Alert: what is BE-Alert','BE-Alert: wat is BE-Alert','BE-Alert : qu’est-ce que BE-Alert'],'https://www.be-alert.be/en/what-be-alert'],
 disinfo:[['Crisis Centre: disinformation','Crisiscentrum: desinformatie','Centre de crise : désinformation'],CC+'man-made-risks/disinformation']
};
const AREC={
 money:{r:[['Keep some cash for about 72 hours of essentials, in case you can no longer pay online or withdraw money, but no large sums.','Hou cash in huis voor ongeveer 72 uur aan basisbehoeften, voor als je niet meer online kunt betalen of geld afhalen, maar geen grote bedragen.','Gardez des espèces pour environ 72 heures de besoins essentiels, au cas où vous ne pourriez plus payer en ligne ni retirer, mais pas de grosses sommes.'],'kit'],
  a:[['If card payments fail, pay in cash: keep it in small notes, and use cash now and then so you know how it works.','Vallen kaartbetalingen uit, betaal dan cash: bewaar het in kleine biljetten en gebruik af en toe cash, zodat je weet hoe het werkt.','Si les paiements par carte tombent, payez en espèces : gardez-les en petites coupures et utilisez-en de temps en temps pour garder l’habitude.'],'cash']},
 food:{r:[['Keep food that needs no water, gas or electricity to prepare: tinned meat, fish or vegetables, nuts, dried fruit, crackers.','Hou voedsel in huis dat geen water, gas of stroom nodig heeft: vlees, vis of groenten in blik, noten, gedroogd fruit, crackers.','Gardez des aliments qui se préparent sans eau, gaz ni électricité : viande, poisson ou légumes en conserve, noix, fruits secs, crackers.'],'kit'],
  a:[['Check the FASFC (AFSCA/FAVV) list of product recalls and warnings, and follow the authorities’ instructions.','Bekijk de lijst met terugroepingen en waarschuwingen van het FAVV en volg de instructies van de overheid.','Consultez la liste des rappels et avertissements de l’AFSCA et suivez les consignes des autorités.'],'food']},
 economy:{r:[['Build your kit step by step; the weekly list shows what to buy next.','Bouw je noodkit stap voor stap op; de weeklijst toont wat je daarna koopt.','Constituez votre kit étape par étape ; la liste de la semaine montre quoi acheter ensuite.'],'kit'],
  a:[['Keep building the kit step by step, starting with water and food with a long shelf life.','Bouw de noodkit verder stap voor stap op, te beginnen met water en lang houdbaar voedsel.','Continuez le kit étape par étape, en commençant par l’eau et la nourriture de longue conservation.'],'kit']},
 grid:{r:[['Charge your phone and a power bank, and keep food you can eat cold.','Laad je gsm en een powerbank op, en hou eten in huis dat je koud kunt eten.','Chargez votre GSM et une batterie externe, et gardez de la nourriture qui se mange froide.'],'elec'],
  a:[['During a cut: keep the freezer closed (food stays frozen 3 to 4 hours), use a torch rather than candles, and unplug sensitive devices.','Tijdens een panne: hou de diepvries dicht (eten blijft 3 tot 4 uur bevroren), gebruik een zaklamp in plaats van kaarsen en trek gevoelige toestellen uit.','Pendant une coupure : gardez le congélateur fermé (les aliments restent congelés 3 à 4 heures), utilisez une lampe de poche plutôt que des bougies et débranchez les appareils sensibles.'],'elec']},
 water:{r:[['Store bottled water for a few days, 4 litres per person per day, in a cool place, and check the expiry date.','Bewaar flessenwater voor enkele dagen, 4 liter per persoon per dag, op een koele plaats, en let op de houdbaarheidsdatum.','Stockez de l’eau en bouteille pour quelques jours, 4 litres par personne et par jour, au frais, et vérifiez la date de péremption.'],'water'],
  a:[['Use water sparingly and keep extra water for washing. Brown or cloudy tap water: let it run for a few minutes.','Ga zuinig om met water en hou extra water om te wassen. Bruin of troebel kraantjeswater: laat het enkele minuten lopen.','Économisez l’eau et gardez de l’eau en plus pour vous laver. Eau du robinet brune ou trouble : laissez-la couler quelques minutes.'],'water']},
 fuel:{r:[['Avoid wasting energy: set the thermostat one degree lower and watch your hot water use.','Verspil geen energie: zet de thermostaat een graad lager en let op je warmwaterverbruik.','Évitez le gaspillage : baissez le thermostat d’un degré et surveillez votre consommation d’eau chaude.'],'gas'],
  a:[['If the authorities ask, cut gas and electricity use: less hot water, lower heating, wash cold, no tumble dryer.','Vraagt de overheid het, verbruik dan minder gas en stroom: minder warm water, lager verwarmen, koud wassen, geen droogkast.','Si les autorités le demandent, réduisez gaz et électricité : moins d’eau chaude, chauffage plus bas, lavage à froid, pas de sèche-linge.'],'gas']},
 cyber:{r:[['Keep a paper list of key numbers (energy and water supplier, GP, insurer) and some cash, in case systems are down.','Hou een papieren lijst met belangrijke nummers bij (energie- en waterleverancier, huisarts, verzekeraar) en wat cash, voor als systemen uitvallen.','Gardez une liste papier des numéros utiles (fournisseurs d’énergie et d’eau, médecin, assureur) et un peu d’espèces, au cas où les systèmes tombent.'],'kit'],
  a:[['If a service you use is hit, do not keep retrying it: follow the provider’s own channels and use an alternative.','Is een dienst die je gebruikt getroffen, probeer dan niet steeds opnieuw: volg de kanalen van de aanbieder en gebruik een alternatief.','Si un service que vous utilisez est touché, n’insistez pas : suivez les canaux du fournisseur et utilisez une alternative.'],'digsp']},
 internet:{r:[['Agree with your family in advance where you will meet if you cannot reach each other.','Spreek met je gezin vooraf af waar je elkaar treft als je elkaar niet kunt bereiken.','Convenez à l’avance avec votre famille d’un lieu de rendez-vous si vous ne pouvez pas vous joindre.'],'digi'],
  a:[['Do not call or browse unless needed, to keep the network free; if 112 cannot be reached, alternative numbers exist.','Bel of surf niet onnodig, zodat het netwerk vrij blijft; is 112 onbereikbaar, dan zijn er alternatieve nummers.','N’appelez et ne surfez qu’en cas de besoin pour libérer le réseau ; si le 112 est injoignable, il existe des numéros alternatifs.'],'digi']},
 conflict:{r:[['Have a kit to last at least 72 hours at home, as advised throughout the EU.','Zorg voor een noodkit voor minstens 72 uur thuis, zoals in de hele EU wordt aangeraden.','Ayez un kit pour au moins 72 heures à la maison, comme recommandé dans toute l’UE.'],'kit'],
  a:[['A conflict can interrupt essential services: follow only official instructions, and see the advice for power, water, gas and phone cuts in the other areas.','Een conflict kan essentiële diensten onderbreken: volg alleen officiële instructies en bekijk het advies bij stroom-, water-, gas- en telefoonuitval in de andere domeinen.','Un conflit peut interrompre des services essentiels : suivez uniquement les consignes officielles et voyez les conseils pour les coupures d’électricité, d’eau, de gaz et de téléphone dans les autres domaines.'],'iac']},
 security:{r:[['Seen a suspicious object or person? Call 112 and tell the police; do not touch the object.','Een verdacht voorwerp of persoon gezien? Bel 112 en verwittig de politie; raak het voorwerp niet aan.','Vu un objet ou une personne suspecte ? Appelez le 112 et prévenez la police ; ne touchez pas l’objet.'],'soft'],
  a:[['Near an incident: leave if it is safe, do not go and look, and tell your family you are safe by text.','Bij een incident: ga weg als het veilig kan, ga niet kijken en laat je familie per sms weten dat je veilig bent.','Près d’un incident : partez si c’est sûr, n’allez pas voir et prévenez votre famille par SMS que vous êtes en sécurité.'],'soft']},
 radiation:{r:[['Keep iodine tablets in their pack; take them out only when the authorities say so.','Bewaar jodiumtabletten in hun verpakking; haal ze er pas uit als de overheid het zegt.','Gardez les comprimés d’iode dans leur emballage ; ne les sortez que sur consigne des autorités.'],'nuc'],
  a:[['In a nuclear accident, go inside at once and close windows and doors.','Bij een nucleair ongeval: ga meteen naar binnen en sluit ramen en deuren.','En cas d’accident nucléaire, rentrez immédiatement et fermez portes et fenêtres.'],'nuc']},
 health:{r:[['Wash your hands often, air your rooms, and get the vaccines your GP advises.','Was vaak je handen, verlucht je kamers en laat je vaccineren zoals je huisarts aanraadt.','Lavez-vous souvent les mains, aérez les pièces et faites les vaccins que votre médecin conseille.'],'health'],
  a:[['If you are ill: see your doctor, cough into a tissue or your arm, and stay away from work, school and public places.','Ben je ziek: raadpleeg je arts, hoest in een zakdoek of je elleboog en blijf weg van werk, school en openbare plaatsen.','Si vous êtes malade : consultez votre médecin, toussez dans un mouchoir ou votre bras et restez loin du travail, de l’école et des lieux publics.'],'health']},
 weather:{r:[['Follow the RMI forecast; before a storm, secure loose objects outside and keep pets indoors.','Volg de weersvoorspelling van het KMI; zet voor een storm losse voorwerpen buiten vast en hou huisdieren binnen.','Suivez les prévisions de l’IRM ; avant une tempête, fixez les objets dehors et gardez les animaux à l’intérieur.'],'wind'],
  a:[['In a storm, get inside and stay there with doors and windows closed; for storm damage, reach the fire service via 1722.be or 1722.','Bij storm: ga naar binnen en blijf daar met deuren en ramen dicht; voor stormschade bereik je de brandweer via 1722.be of 1722.','Pendant une tempête, rentrez et restez à l’intérieur portes et fenêtres fermées ; pour les dégâts, contactez les pompiers via 1722.be ou le 1722.'],'wind']},
 disaster:{r:[['Find out if you live in a flood-prone area, store important papers high up, and know where to switch off gas and electricity.','Zoek uit of je in overstromingsgebied woont, bewaar belangrijke papieren hoog en weet waar je gas en elektriciteit afsluit.','Vérifiez si vous habitez en zone inondable, rangez les papiers importants en hauteur et sachez où couper le gaz et l’électricité.'],'flood'],
  a:[['For water damage, reach the fire service via 1722.be or 1722, and keep 112 free for people in danger.','Voor waterschade bereik je de brandweer via 1722.be of 1722; hou 112 vrij voor mensen in gevaar.','Pour des dégâts des eaux, contactez les pompiers via 1722.be ou le 1722, et gardez le 112 pour les personnes en danger.'],'flood']},
 official:{r:[['Register for BE-Alert so the authorities can warn you; registration and messages are free.','Schrijf je in op BE-Alert zodat de overheid je kan waarschuwen; inschrijven en berichten zijn gratis.','Inscrivez-vous à BE-Alert pour que les autorités puissent vous alerter ; l’inscription et les messages sont gratuits.'],'bealert'],
  a:[['Read the official notice in full and follow the authorities’ recommendations.','Lees het officiële bericht volledig en volg de aanbevelingen van de overheid.','Lisez l’avis officiel en entier et suivez les recommandations des autorités.'],'elec']},
 news:{r:[['Be critical of what you hear and read; a fact check shows whether a claim or image is real.','Wees kritisch over wat je hoort en leest; een factcheck toont of een bewering of beeld echt is.','Soyez critique envers ce que vous entendez et lisez ; une vérification montre si une affirmation ou une image est réelle.'],'disinfo'],
  a:[['Before acting on a news report, check it against an official source.','Controleer een nieuwsbericht bij een officiële bron voor je ernaar handelt.','Avant d’agir sur un article, vérifiez-le auprès d’une source officielle.'],'disinfo']},
 social:{r:[['Be critical of what you hear and read; a fact check shows whether a claim or image is real.','Wees kritisch over wat je hoort en leest; een factcheck toont of een bewering of beeld echt is.','Soyez critique envers ce que vous entendez et lisez ; une vérification montre si une affirmation ou une image est réelle.'],'disinfo'],
  a:[['Before you share or act on a post, check it with a fact check.','Controleer een bericht met een factcheck voor je het deelt of ernaar handelt.','Avant de partager ou d’agir sur une publication, vérifiez-la.'],'disinfo']}
};

/* ---------- helpers ---------- */
/* Three colours (the owner, 24 Nov): green calm, orange act soon, red act now. Level 2 and 3 are both red. */
const C3=l=>UC[Math.max(0,Math.min(2,l|0))];
const HOSTS=[[/(^|\.)who\.int$/,'WHO'],[/(^|\.)ecdc\.europa\.eu$/,'ECDC'],[/(^|\.)fred\.stlouisfed\.org$/,'FRED (St. Louis Fed)'],[/(^|\.)elia\.be$/,'Elia'],
 [/(^|\.)ccb\.belgium\.be$/,'CCB'],[/(^|\.)gdacs\.org$/,'GDACS'],[/(^|\.)meteoalarm\.org$/,'Meteoalarm'],[/(^|\.)crisiscent(er|rum|re)\.be$/,'Crisis Centre'],
 [/(^|\.)ec\.europa\.eu$/,'European Commission'],[/(^|\.)(ocam|cuta|ocad)\.belgium\.be$/,'OCAM'],[/(^|\.)fanc\.fgov\.be$/,'FANC'],[/(^|\.)cert\.europa\.eu$/,'CERT-EU'],
 [/(^|\.)ioda\.inetintel\.cc\.gatech\.edu$/,'IODA'],[/(^|\.)radar\.cloudflare\.com$/,'Cloudflare Radar'],[/(^|\.)entsoe\.eu$/,'ENTSO-E']];
function whoOf(u){let h='';try{h=new URL(u).hostname.toLowerCase()}catch(e){return ''}for(const [re,n] of HOSTS)if(re.test(h))return n;return h.replace(/^www\./,'')}
/* A link that opens a feed query (a count of headlines) is not a source page: shown as text with that said. */
const isCount=u=>/^https:\/\/news\.google\.com\/rss\/search\b/.test(u||'');
const okUrl=u=>/^https?:\/\/[^\s"'<>]+$/.test(u||'')&&!isCount(u);
/* Honest note when the link is not the outlet's own page (the monitor could not find the outlet's address). */
const linkNote=u=>isCount(u)?t('cntOnly'):/^https:\/\/news\.google\.com\//.test(u||'')?t('viaG'):/^https:\/\/www\.msn\.com\//.test(u||'')?t('viaM'):okUrl(u)?'':t('noLink');
/* A brief introduction: who says it, about where, how sure, and what it means for the household. */
function introOf(s){const w=whoOf(s.u)||t('in_X',{w:'?'}).replace(/ \?$/,''),ty=String(s.type||s.g||'').toUpperCase(),k=['OFFICIAL','MEASURED','MEDIA'].includes(ty)?'in_'+ty:'in_X';
 let x=t(k,{w})+(s.pl&&T['pl_'+s.pl]?t('pl_'+s.pl):'')+'. ';
 if(ty==='OFFICIAL'||ty==='MEASURED')x+=t('sure_off')+' ';
 else if(ty==='MEDIA'){const n=s.or|0;x+=(s.co&&n?t('sure_conf',{n}):n>1?t('sure_many',{n}):n===1?t('sure_one'):t('sure_unk'))+' ';if(s.cp)x+=t('sure_copy')+' '}
 return x+(isOld(s)?t('meanOld'):t('mean'+Math.max(0,Math.min(3,shownLv(s)))))}
/* Every item says when: published with time, published day only, first seen by Sentinel, or no date at all. */
const whenText=s=>sigWhen(s)||t('noDate');
const linkOr=(u,txt,attr='')=>okUrl(u)?`<a href="${esc(u)}" target="_blank" rel="noopener" style="overflow-wrap:anywhere"${attr}>${txt}</a>`:`<span style="overflow-wrap:anywhere">${txt}</span>`;
/* One intel row: dot in the three colours, headline linked to its own source, introduction, when, and the source host. */
function intelRow(s,extra){const lv=shownLv(s),fl=foreign(s),ti=pricePlain(s)||plainTitle(s,sigT,d=>fmtWhen(d));
 return `<div class="sig"><span class="dot" style="background:${C3(lv)}" aria-hidden="true"></span><div class="stack" style="gap:4px;min-width:0">
  ${linkOr(s.u,esc(ti),fl?` lang="${fl}"`:'')}
  <p class="intro">${esc(introOf(s))}</p>
  <span class="muted" style="font-size:14px">${esc(whenText(s))}${linkNote(s.u)?' · '+esc(linkNote(s.u)):''}</span>${extra||''}</div></div>`}

/* Live rows and calm rows, by area. */
function areaRows(sigs,past){const now={},chk={};
 for(const s of ovrinLists(sigs||cur().sigs).now){const k=areaOf(s);(now[k]||(now[k]=[])).push(s)}
 for(const s of past?[]:(LIVE&&LIVE.checked)||[]){const k=areaOf(s);(chk[k]||(chk[k]=[])).push(s)}
 for(const k in chk)chk[k].sort((a,b)=>whenOf(b)>whenOf(a)?1:-1);
 return {now,chk}}
/* An area counts as known calm when Sentinel scans it or read calm items for it. */
const known=k=>WATCHED.includes(k)||!!(LIVE&&LIVE.checked&&LIVE.checked.some(s=>areaOf(s)===k));
const AREAS=()=>AR.groups.flatMap(g=>g.a);
function placeLine(ss){const n={};for(const s of ss){const k=s.pl||'none';n[k]=(n[k]||0)+1}
 return ['home','neighbour','europe','world','none'].filter(k=>n[k]).map(k=>t('wh_'+k,{n:n[k]})).join(' · ')}
/* Key highlights of one area, built only from what Sentinel reported and the area's recorded events. */
function areaBrief(k,live,chk){const out=[],watched=WATCHED.includes(k),fails=failN();
 if(live.length){const lvl=tr(T.lvl)[shownLv(live[0])],nw=[...live].sort((a,b)=>whenOf(b)>whenOf(a)?1:-1)[0];
  out.push(live.length===1?t('abLive1',{lvl}):t('abLive',{n:live.length,lvl}));
  out.push(t('abNew',{d:whenOf(nw)?fmtWhen(whenOf(nw),true):t('noDate'),x:cutWords(pricePlain(nw)||plainTitle(nw,sigT,d=>fmtWhen(d)),90)}));
  out.push(t('abWhere',{x:placeLine(live)}));
  out.push(t('abSure',{a:live.filter(isStrong).length,n:live.length}));
  if(chk.length)out.push(t('abChk',{m:chk.length,d:whenOf(chk[0])?fmtWhen(whenOf(chk[0]),true):t('noDate')}))}
 else if(chk.length)out.push(t('abCalm',{m:chk.length,d:whenOf(chk[0])?fmtWhen(whenOf(chk[0]),true):t('noDate')})+(fails?' '+t('calmFail',{n:fails}):''));
 else out.push(watched?t('abCalm0')+(fails?' '+t('calmFail',{n:fails}):''):t('abNotW'));
 /* 1 Dec 2026, the owner: "these are old news that have no direct relevance to todays and tomorrows ... situations":
    the highlights no longer quote a past event; past events sit folded at the end of the area. */
 return out}
/* 'During' advice only when the area is at Warning or higher, or a report above calm is about Belgium; otherwise 'be ready'. */
/* What a report above calm means for daily life, outside its area panel (where the advice box already says it):
   the area's official advice, its 'when it moves' line when the report is acute, with the page it comes from. */
function lifeLine(s){const R=AREC[areaOf(s)];if(!R||shownLv(s)<1)return '';const x=acute([s])?R.a:R.r,src=ARSRC[x[1]];
 return `<p class="intro"><strong>${t('lifeT')}</strong> ${esc(tr(x[0]))}${src?` <a class="rsrc" href="${esc(src[1])}" target="_blank" rel="noopener">${esc(tr(src[0]))}</a>`:''}</p>`}
const acute=ss=>ss.some(s=>shownLv(s)>=2||(shownLv(s)>=1&&s.pl==='home'));
/* The area's advice in the three-colour box; the 'when it moves' line first when the area is above calm. */
function recBox(k,u,ac){const R=AREC[k];if(!R)return '';const line=(x,now)=>{const s=ARSRC[x[1]];
  return `<li>${now?`<strong>${t('recNow')}:</strong> `:''}${esc(tr(x[0]))} <a class="rsrc" href="${esc(s[1])}" target="_blank" rel="noopener">${esc(t('recSrc',{p:tr(s[0]),d:fmtWhen(RCHK)}))}</a></li>`};
 return `<div class="todo" style="--tc:${C3(u)};--bs:${US[u]}"><span class="blink" aria-hidden="true"></span><div class="stack" style="gap:4px;min-width:0"><span class="tl">${t('doNowT')} · ${tr(T.urg)[u]}</span><ul class="recs">${u>0&&ac?line(R.a,true)+line(R.r,false):line(R.r,u>0)}</ul></div></div>
  <p class="legend">${tr(T.legend).map((x,i)=>`<span><i style="background:${UC[i]}"></i>${esc(x)}</span>`).join('')}</p>`}
/* The whole area panel body: highlights, advice, top 3 with introductions, the full list paged, calm checks folded. */
function areaBody(k){const V=view(),{now,chk}=areaRows(V.sigs,!!V.day),live=now[k]||[],cc=chk[k]||[],u=live.length?Math.min(2,shownLv(live[0])):0;
 const n=live.length,pages=Math.max(1,Math.ceil(n/PG));SPG=Math.max(0,Math.min(SPG,pages-1));const a=SPG*PG,b=Math.min(n,a+PG);
 const sorted=SSORT==='new'?[...live].sort((x,y)=>whenOf(y)>whenOf(x)?1:whenOf(y)<whenOf(x)?-1:y.lv-x.lv):live;
 return `<div class="sec"><span class="lbl">${t('keyHl')}</span><ul class="hl">${areaBrief(k,live,cc).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
  ${recBox(k,u,acute(live))}
  ${n?`<div class="sec"><span class="lbl">${t('top3')}</span><div>${live.slice(0,3).map(s=>intelRow(s,isCyberNews(s)?`<span style="font-size:14px">${t('cyberDo')}</span>`:'')).join('')}</div>
   ${n>3?`<div><button class="btn" id="sAll" aria-expanded="${SALL}" aria-controls="sList">${SALL?t('hideAll'):t('showAll',{n})}</button></div>
   ${SALL?`<div id="sList"><div class="field"><label for="sSort">${t('sortBy')}</label><select id="sSort"><option value="lv" ${SSORT==='lv'?'selected':''}>${t('sortLv')}</option><option value="new" ${SSORT==='new'?'selected':''}>${t('sortNew')}</option></select></div>${sorted.slice(a,b).map(s=>intelRow(s)).join('')}${pages>1?`<div class="pager"><button class="btn" id="sPrev" data-spg="-1" ${SPG?'':'disabled'}>${t('prev')}</button><span class="num" aria-live="polite">${t('range',{a:a+1,b,n})}</span><button class="btn" id="sNext" data-spg="1" ${SPG<pages-1?'':'disabled'}>${t('next')}</button></div>`:''}</div>`:''}`:''}</div>`:''}
  ${cc.length?`<details class="more"><summary>${t('chkT',{n:cc.length})}</summary><p class="muted" style="font-size:14px">${t('chkNote')}</p><div>${cc.map(s=>intelRow(s)).join('')}</div></details>`:''}`}

/* ---------- Why this level? ---------- */
const WHY_N={pandemic:['pandemic','pandemie','pandémie'],shortage:['shortage','schaarste','pénurie'],blackout:['power cut','stroompanne','panne de courant'],cyber:['cyber','cyber','cyber'],war:['war','oorlog','guerre'],money:['money','geld','argent'],general:['general','algemeen','général']};
const themeName=k=>{const x=WHY_N[k];return x?x[S.lang==='nl'?1:S.lang==='fr'?2:0]:k};
function whyCard(){if(!LIVE)return '';
 if(!LIVE.basis||!LIVE.basis.length)return `<details class="more" id="why"><summary>${t('whyT')}</summary><p class="muted" style="font-size:14px">${t('whyNone')}</p></details>`;
 const rows=LIVE.basis.map(b=>{const hits=LIVE.sigs.filter(s=>b.ids.includes(s.id));const doms=Object.keys(b.domains||{});
  return `<li><strong>${esc(themeName(b.theme))}</strong>${doms.length?' · '+doms.map(esc).join(', '):''}${hits.length?`<ul>${hits.slice(0,4).map(s=>`<li>${linkOr(s.u,esc(s.t))} <span class="muted" style="font-size:14px">${esc(whenText(s))}</span></li>`).join('')}</ul>`:''}</li>`}).join('');
 return `<details class="more" id="why"><summary>${t('whyT')}</summary><ul class="why">${rows}</ul><p class="muted" style="font-size:14px">${t('whyP')}</p></details>`}

/* ---------- Today: the situation report over all areas ---------- */
let BRSHOW=false;
function briefCard(w){const c=cur(),lv=c.level,{now,chk}=areaRows(),ks=AREAS(),fails=failN();
 /* No verified feed: never dress the built-in example as the current level. */
 if(!LIVE){const last=lastFeed();
  return `<div class="card brief"><span class="lbl" style="color:var(--flare)">${t('report')}</span>
  <h2>${t('noFeedH')}</h2><p>${liveErr==='refused'?t('feedRefused'):t('noFeedP')}</p>
  ${last?`<p class="muted" style="font-size:14px">${t('lastVerified',{d:fmtWhen(last.updated,true)})}</p>`:''}
  <div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn primary" data-retry="1">${t('retry')}</button><button class="btn" data-repair="1">${t('repair')}</button><a class="btn" href="https://www.be-alert.be/" target="_blank" rel="noopener">BE-Alert</a><button class="btn" data-go="check">${t('srchBtn')}</button></div>
  <details class="more"><summary>${t('whatWrong')}</summary><p class="muted" style="font-size:14px">${t('reasonLbl')}: ${esc(feedReason||'unknown')}. ${t('repairP')}</p><p class="muted" style="font-size:14px">${t('exampleP')}</p></details></div>`}
 const att=ks.filter(k=>now[k]&&now[k].some(s=>shownLv(s)>0)),lvA=k=>Math.max(...now[k].map(s=>shownLv(s)));
 att.sort((a,b)=>lvA(b)-lvA(a));
 const nRead=ovrinLists(c.sigs).now.length+Object.values(chk).reduce((n,a)=>n+a.length,0);
 const one=att.length&&att.every(k=>lvA(k)===lvA(att[0])),attTxt=one?att.map(catName).join(', ')+' ('+tr(T.lvl)[lvA(att[0])]+')':att.map(k=>catName(k)+' ('+tr(T.lvl)[lvA(k)]+')').join(', ');
 const calmN=ks.filter(k=>!att.includes(k)&&known(k)).length,unmon=ks.length-att.length-calmN;
 const sum=[LIVE?t('brSum',{n:nRead,a:ks.length}):'',att.length?t(att.length===1?'brAtt1':'brAtt',{x:attTxt}):t('brAll0'),calmN?t('brCalm',{n:calmN}):'',unmon?t('brUnmon',{n:unmon}):'',fails?t(fails===1?'brFail':'brFailN',{n:fails}):'',LIVE&&att.length?'':''].filter(Boolean).join(' ');
 const top=ovrinLists(c.sigs).now.filter(s=>shownLv(s)>0).sort((a,b)=>shownLv(b)-shownLv(a)||placeRank(a)-placeRank(b)||(whenOf(b)>whenOf(a)?1:-1)).slice(0,3);
 const u=Math.min(2,Math.max(lv,...att.map(lvA),0)),wk=weakest(),left=wLeft(w);
 const acts=[...(stale()?[esc(t('staleDo'))]:[]),...(lv>0?tr(DO[lv]):[])];
 const recs=att.slice(0,3).map(k=>{const R=AREC[k];if(!R)return '';const x=acute(now[k])?R.a:R.r,s=ARSRC[x[1]];return `<li><strong>${esc(catName(k))}:</strong> ${esc(tr(x[0]))} <a class="rsrc" href="${esc(s[1])}" target="_blank" rel="noopener">${esc(tr(s[0]))}</a></li>`}).join('');
 const grp=AR.groups.map(g=>{const l=Math.max(-1,...g.a.map(k=>now[k]?Math.max(...now[k].map(s=>shownLv(s))):known(k)?0:-1)),na=g.a.filter(k=>att.includes(k)).length;
  return `<button class="gtile" data-brgrp="${g.k}"><span class="dot" style="background:${l<0?'var(--line)':C3(l)}" aria-hidden="true"></span><span class="stack" style="gap:0;min-width:0"><strong>${esc(tr(g.n))}</strong><span class="muted">${na?t('grpAtt',{a:na,b:g.a.length}):t('grpCalm')}</span></span></button>`}).join('');
 return `<div class="card brief"><span class="lbl" style="color:var(--ovrin)">${t('report')}</span>
  ${LIVE.unverified?`<p style="font-size:14px;border-left:2px solid var(--ignite);padding-left:10px">${t('unverifiedP')}</p>`:''}
  ${LIVE.rolledBack?`<p style="font-size:14px;border-left:2px solid var(--ignite);padding-left:10px">${t('rolledBackP')}</p>`:''}
  <h2>${stale()?t('lastKnown')+': ':''}${tr(T.lvl)[lv]}. ${tr(T.lvlhint)[lv]}</h2>${liveNote()}
  <p>${esc(sum)}</p>
  ${whyCard()}
  <div class="gtiles" role="group" aria-label="${t('brGrp')}">${grp}</div>
  <div class="todo" style="--tc:${C3(u)};--bs:${US[u]}"><span class="blink" aria-hidden="true"></span><div class="stack" style="gap:4px;min-width:0"><span class="tl">${t('doNowT')} · ${tr(T.urg)[u]}</span>
   <ul class="recs">${acts.map(a=>`<li>${a}</li>`).join('')}${recs}</ul></div></div>
  <p class="legend">${tr(T.legend).map((x,i)=>`<span><i style="background:${UC[i]}"></i>${esc(x)}</span>`).join('')}</p>
  <details class="more"${BRSHOW?' open':''} id="brTop"><summary>${t('brTop')}${top.length?` (${top.length})`:''}</summary>${top.length?`<div>${top.map(s=>intelRow(s,`<span class="pill" style="align-self:flex-start">${esc(catName(areaOf(s)))}</span>${lifeLine(s)}`)).join('')}</div>`:`<p class="muted">${t('brTopNone')}</p>`}</details>
  <div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn" data-go="sentinel">${t('allSignals')}</button><button class="btn" data-go="search">${t('srchBtn')}</button>${(()=>{const n=vintList().filter(v=>v.dc||v.fc.length).length;return n?`<button class="btn" data-vgo="1">${t('vidBtn',{n})}</button>`:''})()}<button class="linkbtn" data-week="${w}">${t('openWeek')}</button></div></div>`}

/* ---------- advanced search over all intel ---------- */
const QS={q:'',area:'',lv:0,kind:'',src:'',per:'',pg:0};const QPP=20;
const fold=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const ETH_AREA={blackout:'grid',cyber:'cyber',war:'conflict',shortage:'food',money:'money',pandemic:'health',general:'official'};
function intelIndex(){const out=[],seen=new Set(),add=e=>{const key=e.k+'|'+(e.u||'')+'|'+e.t;if(seen.has(key))return;seen.add(key);out.push(e)};
 const sigE=(s,k,extraW)=>({k,a:s.b==='macro'?'economy':areaOf(s),lv:shownLv(s),t:pricePlain(s)||plainTitle(s,sigT,d=>fmtWhen(d)),alt:[s.t,s.nl,s.fr].join(' '),i:introOf(s),w:extraW||whenOf(s),wt:whenText(s),u:s.u,ty:String(s.type||s.g||'').toUpperCase(),s:whoOf(s.u)});
 const live=cur().sigs,liveKeys=new Set(live.map(s=>(s.u||'')+'|'+s.t));
 for(const s of live)add(sigE(s,'sig'));
 for(const s of (LIVE&&LIVE.checked)||[])add(sigE(s,'chk'));
 for(const d of dayList())for(const s of [...d.sigs,...(d.calm||[])])if(!liveKeys.has((s.u||'')+'|'+s.t))add(Object.assign(sigE(s,'past',whenOf(s)||d.d),{wt:whenOf(s)?whenText(s):fmtWhen(d.d)}));
 for(const i of (LIVE&&LIVE.early&&LIVE.early.items)||[])add({k:'early',a:ETH_AREA[i.th]||'official',lv:0,t:i.t,alt:'',i:(i.src?i.src+'. ':'')+t(i.cr?'eCreator':'eDoc'),w:i.p,wt:i.p?t(i.p.length>10?'pubAt':'pubOn',{d:fmtWhen(i.p,true)}):t('noDate'),u:i.u,ty:'OFFICIAL',s:i.src});
 for(const k of Object.keys(AR.ev||{}))for(const e of AR.ev[k])add({k:'ev',a:k,lv:0,t:tr(e.t),alt:e.t.join(' '),i:e.m?tr(e.m):'',w:e.d,wt:t('dayOnly',{d:fmtWhen(e.d)}),u:e.u,ty:'',s:e.p});
 for(const c of (LIVE&&LIVE.checks&&LIVE.checks.claims)||[])add({k:'fc',a:'news',lv:0,t:c.q,alt:c.match.join(' '),i:c.v+': '+cutWords(c.a,220),w:'',wt:LIVE.checks.checked?t('pubAt',{d:fmtWhen(LIVE.checks.checked,true)}):t('noDate'),u:(c.ev[0]||{}).u||'',ty:'',s:(c.ev[0]||{}).p||''});
 for(const i of (LIVE&&LIVE.be&&LIVE.be.items)||[])add({k:'be',a:'news',lv:0,t:i.t,alt:'',i:i.src+'. '+i.d,w:i.p,wt:t('pubAt',{d:fmtWhen(i.p,true)}),u:i.u,ty:'MEDIA',s:i.src});
 for(const v of vintList())add({k:'vid',a:'',lv:0,t:v.t||t('vNoTitle',{c:v.ch||'YouTube'}),alt:[...v.m.map(c=>c.c.join(' ')),...v.fc.map(f=>f.q),v.dc?v.dc.m.join(' '):''].join(' '),i:(v.ch?v.ch+'. ':'')+(v.dc?tr(v.dc.m):''),w:v.pub||'',wt:v.pub?t('vidPub',{d:fmtWhen(v.pub)}):t('vidNoPub'),u:v.u,ty:'',s:'YouTube'});
 return out}
/* Query: plain words must all appear; "a phrase" must appear as written; -word must not appear. Accents and case are ignored. */
function parseQ(q){const out={inc:[],exc:[]};String(q||'').replace(/(-?)"([^"]+)"|(-?)(\S+)/g,(m,n1,ph,n2,w)=>{const v=fold(ph||w).trim();if(!v||v==='-')return '';((n1||n2)?out.exc:out.inc).push(v);return ''});return out}
function searchHits(){const q=parseQ(QS.q),now=Date.now(),days={1:1,7:7,30:30}[QS.per]||0;
 return intelIndex().filter(e=>{if(QS.area&&e.a!==QS.area)return false;if(QS.lv&&e.lv<QS.lv)return false;if(QS.kind&&e.k!==QS.kind)return false;if(QS.src&&e.ty!==QS.src)return false;
  if(days){const d=new Date(e.w&&e.w.length===10?e.w+'T12:00Z':e.w);if(!e.w||isNaN(d)||now-d>days*864e5)return false}
  const h=fold([e.t,e.alt,e.i,e.s,e.a?catName(e.a):'',t('k_'+e.k)].join(' '));return q.inc.every(x=>h.includes(x))&&!q.exc.some(x=>h.includes(x))})
  .sort((x,y)=>(y.lv-x.lv)||((y.w||'')>(x.w||'')?1:(y.w||'')<(x.w||'')?-1:0))}
function hitRow(e){return `<div class="sig"><span class="dot" style="background:${C3(e.lv)}" aria-hidden="true"></span><div class="stack" style="gap:4px;min-width:0">
 ${linkOr(e.u,esc(e.t))}<div class="row" style="gap:6px;flex-wrap:wrap"><span class="pill">${t('k_'+e.k)}</span>${e.a?`<span class="pill">${esc(catName(e.a))}</span>`:''}</div>
 ${e.i?`<p class="intro">${esc(cutWords(e.i,240))}</p>`:''}<span class="muted" style="font-size:14px">${esc(e.wt||t('noDate'))}${linkNote(e.u)?' · '+esc(linkNote(e.u)):''}</span></div></div>`}
function searchResults(){const filtered=!!(QS.area||QS.lv||QS.kind||QS.src||QS.per);
 if(!QS.q&&!filtered)return `<div class="qempty"><p><strong>${t('srchEmptyT')}</strong></p><p class="muted" style="font-size:14px">${t('srchEmptyP')}</p><div class="chips">${['srchEx1','srchEx2','srchEx3'].map(k=>`<button class="btn" data-qset="${esc(t(k))}">${esc(t(k))}</button>`).join('')}</div></div>`;
 const hits=searchHits(),n=hits.length,pages=Math.max(1,Math.ceil(n/QPP));QS.pg=Math.max(0,Math.min(QS.pg,pages-1));const a=QS.pg*QPP,b=Math.min(n,a+QPP);
 return `<p class="num" aria-live="polite" id="qn">${n?(n===1?t('srchN1'):t('srchN',{n})):t('srch0')}</p><div>${hits.slice(a,b).map(hitRow).join('')}</div>
  ${pages>1?`<div class="pager"><button class="btn" id="qPrev" data-qpg="-1" ${QS.pg?'':'disabled'}>${t('prev')}</button><span class="num">${t('range',{a:a+1,b,n})}</span><button class="btn" id="qNext" data-qpg="1" ${QS.pg<pages-1?'':'disabled'}>${t('next')}</button></div>`:''}`}
const qSel=(k,lbl,opts)=>`<div class="field"><label for="qf-${k}">${t(lbl)}</label><select id="qf-${k}" data-qf="${k}">${opts.map(([v,l])=>`<option value="${v}" ${String(QS[k])===String(v)?'selected':''}>${esc(l)}</option>`).join('')}</select></div>`;
function pageSearch(){const on=[QS.area,QS.lv,QS.kind,QS.src,QS.per].filter(Boolean).length;
 return header()+`<button class="linkbtn kback" data-go="ovrin" id="toToday">${t('toToday')}</button>
 <div class="stack"><h1>${t('srchBtn')}</h1><p class="muted" style="font-size:14px">${t('srchIntro')}</p></div>
 <div class="card"><div class="field"><label for="q">${t('srchLbl')}</label><div class="row" style="gap:8px;flex-wrap:nowrap"><input type="search" id="q" value="${esc(QS.q)}" placeholder="${esc(t('srchPh'))}" autocomplete="off" enterkeyhint="search" style="flex:1;min-width:0">${QS.q?`<button class="btn" id="qClear" aria-label="${t('srchClear')}">×</button>`:''}</div></div>
  <details class="more"${on?' open':''}><summary>${t('srchFilters')}${on?` (${on})`:''}</summary><div class="qgrid">
   ${qSel('area','fArea',[['',t('fAnyArea')],...AREAS().map(k=>[k,catName(k)])])}
   ${qSel('lv','fLv',[[0,t('lvAny')],[1,t('lvW')],[2,t('lvA')]])}
   ${qSel('kind','fKind',[['',t('kAll')],...['sig','chk','past','be','early','ev','fc','vid'].map(k=>[k,t('k_'+k)])])}
   ${qSel('src','fSrc',[['',t('sAny')],['OFFICIAL',t('s_OFFICIAL')],['MEASURED',t('s_MEASURED')],['MEDIA',t('s_MEDIA')]])}
   ${qSel('per','fPer',[['',t('perAll')],['1',t('per1')],['7',t('per7')],['30',t('per30')]])}</div></details></div>
 <div class="card" id="qres">${searchResults()}</div>`}
function qUpdate(focusId){const r=$('qres');if(r)r.innerHTML=searchResults();if(focusId){const b=$(focusId);if(b&&!b.disabled)b.focus();else{const o=$(focusId==='qNext'?'qPrev':'qNext');if(o)o.focus()}}}

/* ---------- saved YouTube videos, as they are ---------- */
function vidList(){const V=window.OVRIN_VIDEOS;if(!V||!Array.isArray(V.items))return [];
 return V.items.filter(v=>v&&/^[\w-]{11}$/.test(v.id)&&typeof v.t==='string').slice(0,200).map(v=>({id:v.id,t:v.t.slice(0,200),ch:typeof v.ch==='string'?v.ch.slice(0,80):'',pub:okWhen(v.pub)?v.pub:'',nw:v.new===1,u:'https://www.youtube.com/watch?v='+v.id}))}
/* Every saved video with what it claims (app/video-intel.js, built by app/build_video_intel.py): the 27 Nov deep checks,
   the fact-checker's verdicts, and each video's main claims at their moment. Validated here; anything else is dropped. */
const VCNT=['ok','pt','f','nc','op','x'],VERD4=['TRUE','PARTLY','FALSE','NOT CONFIRMED'];
function vintList(){const V=window.OVRIN_VINTEL;
 const s=(x,n)=>typeof x==='string'?x.slice(0,n):'',hu=x=>typeof x==='string'&&/^https:\/\/[^\s"'<>]+$/.test(x)?x.slice(0,500):'',
  yt=x=>/^https:\/\/(www\.youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{11}([?&]t=\d+s?)?$/.test(x||'')?x:'',tri=a=>Array.isArray(a)&&typeof a[0]==='string'?[0,1,2].map(i=>s(typeof a[i]==='string'&&a[i]?a[i]:a[0],600)):null;
 const W=new Map(vidList().map(v=>[v.id,v])),items=V&&Array.isArray(V.items)?V.items.filter(v=>v&&/^[\w-]{11}$/.test(v.id)).slice(0,300):[],have=new Set(items.map(v=>v.id));
 for(const w of W.values())if(!have.has(w.id))items.push({id:w.id});   // read in Watch Later after video-intel.js was built: listed as it is
 return items.map(v=>{const w=W.get(v.id)||{},dc=v.dc&&typeof v.dc==='object'?v.dc:null,dm=dc&&tri(dc.m);
  return {id:v.id,t:w.t||s(v.t,200),ch:s(v.ch,80)||w.ch||'',pub:okWhen(v.pub)?v.pub:(w.pub||''),nw:!!w.nw,u:'https://www.youtube.com/watch?v='+v.id,n:Math.max(0,v.n|0),
   m:(Array.isArray(v.m)?v.m:[]).slice(0,5).map(c=>({tm:/^\d{1,2}(:\d\d){1,2}$/.test(c&&c.tm)?c.tm:'',c:tri(c&&c.c),u:yt(c&&c.u),src:(Array.isArray(c&&c.src)?c.src:[]).map(hu).filter(Boolean).slice(0,2)})).filter(c=>c.c),
   fc:(Array.isArray(v.fc)?v.fc:[]).filter(f=>f&&VERD4.includes(f.v)).slice(0,30).map(f=>({q:s(f.q,300),v:f.v,p:s(f.p,100),u:hu(f.u)})),
   dc:dm?{d:okWhen(dc.d)?dc.d:'',c:Object.fromEntries(VCNT.map(k=>[k,Math.max(0,((dc.c||{})[k])|0)])),xn:dc.xn==='split'||dc.xn==='mixed'?dc.xn:'',m:dm,h:tri(dc.h)||['','','']}:null}})
  .sort((a,b)=>(!!b.dc-!!a.dc)||(b.fc.length-a.fc.length)||((b.pub||'')>(a.pub||'')?1:(b.pub||'')<(a.pub||'')?-1:0))}
let VPG=0,VALL=false;
/* Red: a false title or claim. Green: mostly confirmed (confirmed at least as many as partly true and not confirmed
   together, or every verdict true). Amber: checked, but mostly partly true or not confirmed. Grey: not checked. */
function vTone(v){const D=v.dc,f=(D&&D.c.f)||v.fc.some(x=>x.v==='FALSE');if(f)return 2;
 if(D)return D.c.ok>=D.c.pt+D.c.nc?0:1;if(v.fc.length)return v.fc.every(x=>x.v==='TRUE')?0:1;return -1}
const VCLEG=[['Mostly confirmed','Mostly partly true or unconfirmed','False title or claim','Not checked'],['Grotendeels bevestigd','Grotendeels deels waar of onbevestigd','Valse titel of bewering','Niet gecontroleerd'],['Surtout confirmé','Surtout en partie vrai ou non confirmé','Titre ou affirmation faux','Non vérifié']];
const vColor=v=>{const k=vTone(v);return k<0?'var(--slate)':C3(k)};
function vRow(v){const D=v.dc,fcn=k=>v.fc.filter(f=>f.v===k).length;
 const cnt=D?VCNT.filter(k=>D.c[k]||k==='f').map(k=>k==='x'?t('vc_x_'+(D.xn||'split'),{n:D.c.x}):t('vc_'+k,{n:D.c[k]})).join(' · '):'';
 const fcl=v.fc.length?VERD4.filter(fcn).map(k=>t('vl_'+k.replace(' ','_'))+' '+fcn(k)).join(' · '):'';
 return `<div class="sig"><span class="dot" style="background:${vColor(v)}" aria-hidden="true"></span><div class="stack" style="gap:4px;min-width:0">
 <a href="${esc(v.u)}" target="_blank" rel="noopener" style="overflow-wrap:anywhere">${esc(v.t||t('vNoTitle',{c:v.ch||'YouTube'}))}</a>
 <span class="muted" style="font-size:14px">${esc(v.ch)}${v.ch?' · ':''}${v.pub?esc(t('vidPub',{d:fmtWhen(v.pub)})):t('vidNoPub')}${v.nw?` · <strong>${t('vidNew')}</strong>`:''}</span>
 ${D?`<span style="font-size:14px"><strong>${esc(t('vcChecked',{d:fmtWhen(D.d)}))}</strong> ${esc(cnt)}</span><p class="intro">${esc(tr(D.m))}</p>${tr(D.h)?`<p class="intro"><strong>${t('vcHouse')}</strong> ${esc(tr(D.h))}</p>`:''}`:''}
 ${v.fc.length?`<details class="more"><summary>${esc(t('vcFc',{x:fcl}))}</summary><ul class="hl">${v.fc.map(f=>`<li><strong>${t('vl_'+f.v.replace(' ','_'))}:</strong> ${esc(f.q)} ${f.u?`<a class="rsrc" href="${esc(f.u)}" target="_blank" rel="noopener">${esc(f.p||whoOf(f.u))}</a>`:''}</li>`).join('')}</ul></details>`:''}
 ${v.m.length?`<details class="more"><summary>${esc(t('vcClaims',{n:v.n||v.m.length}))}</summary><p class="muted" style="font-size:14px">${t('vcClaimsNote')}</p><ul class="hl">${v.m.map(c=>`<li>${esc(tr(c.c))} ${c.u?`<a class="rsrc" href="${esc(c.u)}" target="_blank" rel="noopener">${esc(t('vcAt',{x:c.tm||'0:00'}))}</a>`:''}${c.src.map(u=>` <a class="rsrc" href="${esc(u)}" target="_blank" rel="noopener">${esc(whoOf(u))}</a>`).join('')}</li>`).join('')}</ul></details>`:''}
 </div></div>`}
function videosCard(){const V=window.OVRIN_VIDEOS,vs=vintList();if(!V&&!vs.length)return '';
 const read=V&&okWhen(V.read)?V.read:'',age=read?Math.floor((Date.now()-new Date(read))/864e5):0,ck=vs.filter(v=>v.dc||v.fc.length),fl=ck.filter(v=>(v.dc&&v.dc.c.f)||v.fc.some(f=>f.v==='FALSE')).length;
 const list=VALL||!ck.length?vs:ck,pages=Math.max(1,Math.ceil(list.length/QPP));VPG=Math.max(0,Math.min(VPG,pages-1));const a=VPG*QPP,b=Math.min(list.length,a+QPP);
 return `<div class="card" id="vids"><span class="lbl">${t('vidT')}</span>
  <p style="font-size:15px">${esc(t('vcSum',{n:vs.length,k:ck.length,f:fl}))}</p>
  <p class="muted" style="font-size:14px">${t('vidIntro')} ${read?esc(t('vidRead',{d:fmtWhen(read,true)})):''}</p>
  <p class="legend">${tr(VCLEG).map((x,i)=>`<span><i style="background:${i<3?UC[i]:'var(--slate)'}"></i>${esc(x)}</span>`).join('')}</p>${read&&age>2?`<p class="shwarn">${t('vidStale',{n:age})}</p>`:''}
  <div class="seg" role="group" aria-label="${t('vcShow')}"><button id="vSel0" data-vall="0" aria-pressed="${!VALL}" ${ck.length?'':'disabled'}>${t('vcCk',{n:ck.length})}</button><button id="vSel1" data-vall="1" aria-pressed="${VALL}">${t('vcAll',{n:vs.length})}</button></div>
  ${list.length?`<div id="vList">${list.slice(a,b).map(vRow).join('')}</div>
  ${pages>1?`<div class="pager"><button class="btn" id="vPrev" data-vpg="-1" ${VPG?'':'disabled'}>${t('prev')}</button><span class="num" aria-live="polite">${t('range',{a:a+1,b,n:list.length})}</span><button class="btn" id="vNext" data-vpg="1" ${VPG<pages-1?'':'disabled'}>${t('next')}</button></div>`:''}`:`<p class="muted">${t('vidNone')}</p>`}</div>`}

/* ---------- Belgium now: newest headlines from two Belgian newsrooms (app/belgium_now.py), display only ---------- */
/* Newsroom allow-list, the same as SOURCES in app/belgium_now.py: name -> [language, the only host its links may use, tab]. */
const BE_SRC={'The Bulletin':['en','www.thebulletin.be','BE'],'VRT NWS':['nl','www.vrt.be','BE'],'La Libre Belgique':['fr','www.lalibre.be','BE'],
 'DutchNews.nl':['en','www.dutchnews.nl','NL'],'NOS':['nl','nos.nl','NL'],
 'Le Monde in English':['en','www.lemonde.fr','FR'],'The Local France':['en','www.thelocal.fr','FR'],'franceinfo':['fr','www.franceinfo.fr','FR'],
 'Politico Europe':['en','www.politico.eu','EU'],'Euronews':['en','www.euronews.com','EU'],'DW':['en','www.dw.com','EU'],'France 24':['en','www.france24.com','EU'],
 'The Guardian':['en','www.theguardian.com','EU'],'BBC News':['en','www.bbc.co.uk','EU'],'NL Times':['en','nltimes.nl','NL'],
 'Bloomberg':['en','www.bloomberg.com','*'],'Financial Times':['en','www.ft.com','*'],'Der Spiegel International':['en','www.spiegel.de','*'],
 'The New York Times':['en','www.nytimes.com','*'],'Al Jazeera':['en','www.aljazeera.com','*'],'RFI':['en','www.rfi.fr','*'],'Luxembourg Times':['en','www.luxtimes.lu','*']};
const BE_TABS=['BE','NL','FR','EU'];
/* Validate the headlines from the feed: known newsrooms only, links on that newsroom's own host, bounded text.
   Language comes from the allow-list, never from the feed. A BE, NL or FR newsroom keeps its own tab; a Europe desk
   ('EU') or world desk ('*') may use the tab of the country the item names (BE, NL or FR), otherwise EU. */
function okBe(b){if(!b||typeof b!=='object'||!Array.isArray(b.items))return null;
 const own=i=>{const s=i&&BE_SRC[i.src];if(!s||typeof i.t!=='string'||typeof i.u!=='string')return false;try{const x=new URL(i.u);return x.protocol==='https:'&&x.hostname===s[1]&&/^[^\s"'<>]+$/.test(i.u)}catch(e){return false}};
 const c=new Date(typeof b.checked==='string'?b.checked:'');
 return {c:isNaN(c)?'':c.toISOString().slice(0,16)+'Z',fail:(Array.isArray(b.fail)?b.fail:[]).filter(x=>BE_SRC[x]),
  items:b.items.filter(i=>own(i)&&okWhen(i.p)).slice(0,160).map(i=>({t:i.t.slice(0,200),u:i.u.slice(0,500),p:i.p,src:i.src,lg:BE_SRC[i.src][0],c:['BE','NL','FR'].includes(BE_SRC[i.src][2])?BE_SRC[i.src][2]:['BE','NL','FR'].includes(i.c)?i.c:'EU',d:typeof i.d==='string'?i.d.slice(0,300):''}))}}
let BEALL=false,BEPG=0,BETAB='BE';
function beRow(i){return `<div class="sig"><span class="dot" style="background:var(--slate)" aria-hidden="true"></span><div class="stack" style="gap:4px;min-width:0">
 <a href="${esc(i.u)}" target="_blank" rel="noopener" lang="${i.lg}" style="overflow-wrap:anywhere">${esc(i.t)}</a>
 ${i.d?`<p class="intro" lang="${i.lg}">${esc(cutWords(i.d,120))}</p>`:''}
 <span class="muted" style="font-size:14px">${esc(i.src)} · ${esc(t('pubAt',{d:fmtWhen(i.p,true)}))}${i.lg!==S.lang?' · '+esc(t('inLang',{x:t('lang_'+i.lg)})):''}</span></div></div>`}
function beCard(){if(!LIVE)return '';const B=LIVE.be,head=`<span class="lbl">${t('beT')}</span>`;
 if(!B||!B.items.length)return `<div class="card" id="beNow">${head}<p class="muted" style="font-size:14px">${t(B?'beEmpty':'beNone')}</p></div>`;
 const cnt=k=>B.items.filter(i=>i.c===k).length;if(!cnt(BETAB))BETAB=BE_TABS.find(cnt)||'BE';
 const its=B.items.filter(i=>i.c===BETAB).sort((x,y)=>((x.lg===S.lang?0:1)-(y.lg===S.lang?0:1))||(y.p>x.p?1:y.p<x.p?-1:0)),n=its.length,pages=Math.max(1,Math.ceil(n/QPP));BEPG=Math.max(0,Math.min(BEPG,pages-1));const a=BEPG*QPP,b=Math.min(n,a+QPP),list=BEALL?its.slice(a,b):its.slice(0,2);
 const srcs=[...new Set(its.map(i=>i.src))].join(', ');
 return `<div class="card" id="beNow">${head}<p class="muted" style="font-size:14px">${esc(t('beIntro',{n:Object.keys(BE_SRC).length}))} ${B.c?esc(t('beRead',{d:fmtWhen(B.c,true)})):''}${B.fail.length?' '+esc(t('beFail',{x:B.fail.join(', ')})):''}</p>
  <div class="seg" role="group" aria-label="${t('beTabs')}">${BE_TABS.map(k=>`<button id="betab-${k}" data-betab="${k}" aria-pressed="${BETAB===k}" ${cnt(k)?'':'disabled'}>${t('c_'+k)} (${cnt(k)})</button>`).join('')}</div>
  <p class="muted" style="font-size:14px">${esc(t('beFrom',{x:srcs}))}</p>
  <div id="beList">${list.map(beRow).join('')}</div>
  ${BEALL&&pages>1?`<div class="pager"><button class="btn" id="bePrev" data-bepg="-1" ${BEPG?'':'disabled'}>${t('prev')}</button><span class="num" aria-live="polite">${t('range',{a:a+1,b,n})}</span><button class="btn" id="beNext" data-bepg="1" ${BEPG<pages-1?'':'disabled'}>${t('next')}</button></div>`:''}
  ${n>2?`<div><button class="btn" id="beAll" aria-expanded="${BEALL}" aria-controls="beList">${BEALL?t('beHide'):t('beShow',{n})}</button></div>`:''}</div>`}

/* ---------- events ---------- */
function intelClick(b,d){
 if(d.brgrp){PICKED=true;SGRP=d.brgrp;SCAT='';SPG=0;SALL=false;go('sentinel');const g=$('grp-'+d.brgrp);if(g)g.focus();return true}
 if(d.qset){QS.q=d.qset;QS.pg=0;render();if($('q'))$('q').focus();return true}
 if(d.qpg){QS.pg+=+d.qpg;qUpdate(d.qpg==='1'?'qNext':'qPrev');return true}
 if(b.id==='qClear'){QS.q='';QS.pg=0;render();if($('q'))$('q').focus();return true}
 if(d.vpg){VPG+=+d.vpg;render();const nb=$(d.vpg==='1'?'vNext':'vPrev');if(nb&&!nb.disabled)nb.focus();else{const o=$(d.vpg==='1'?'vPrev':'vNext');if(o)o.focus()}return true}
 if(d.vall){VALL=d.vall==='1';VPG=0;render();const x=$('vSel'+d.vall);if(x)x.focus();return true}
 if(d.vgo){go('check');const v=$('vids');if(v){v.scrollIntoView({block:'start'});const x=v.querySelector('a,button');if(x)x.focus({preventScroll:true})}return true}
 if(b.id==='beAll'){BEALL=!BEALL;BEPG=0;render();const x=$('beAll');if(x)x.focus();return true}
 if(d.betab){BETAB=d.betab;BEPG=0;BEALL=false;render();const x=$('betab-'+d.betab);if(x)x.focus();return true}
 if(d.bepg){BEPG+=+d.bepg;render();const nb=$(d.bepg==='1'?'beNext':'bePrev');if(nb&&!nb.disabled)nb.focus();else{const o=$(d.bepg==='1'?'bePrev':'beNext');if(o)o.focus()}return true}
 return false}
document.addEventListener('input',e=>{if(e.target.id!=='q')return;QS.q=e.target.value.slice(0,200);QS.pg=0;qUpdate()});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.qf;if(!k)return;QS[k]=k==='lv'?+e.target.value:e.target.value;QS.pg=0;qUpdate()});
document.addEventListener('toggle',e=>{if(e.target.id==='brTop')BRSHOW=e.target.open},true);
