/* Ovrin's answers. One place that turns Sentinel's data into plain sentences, for the brief on screen and for
   the spoken conversation. No model and no network: every answer is built by fixed rules from the data the app
   already holds (window.SENTINEL_LIVE), so it works offline and never invents a fact. A question it cannot
   answer from that data gets "I have not checked that", never a guess.
   Used by the app's Check tab ("Ask Ovrin", four.js), by outline.html and by tests/talk.test.mjs in Node.
   English, Dutch and French (30 Nov 2026): brief(live, now, lang) and answer(question, live, now, lang); lang
   defaults to 'en' and the English text is unchanged. Questions are understood in all three languages.
   Headlines, claim texts and fact-check verdict notes are data and stay in the language they came in. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OvrinTalk = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const LEVELS = { en: ['Calm', 'Watch', 'Warning', 'Critical'], nl: ['Rustig', 'Let op', 'Waarschuwing', 'Kritiek'], fr: ['Calme', 'Vigilance', 'Alerte', 'Critique'] };
  const LEVEL = LEVELS.en;
  const AREAS = {
    en: { economy: 'Prices', news: 'News', cyber: 'Cyber attacks', disaster: 'Disasters', weather: 'Weather', health: 'Health',
      grid: 'Power grid', internet: 'Internet', security: 'Security', radiation: 'Radiation', official: 'Official notices', social: 'Media patterns' },
    nl: { economy: 'Prijzen', news: 'Nieuws', cyber: 'Cyberaanvallen', disaster: 'Rampen', weather: 'Weer', health: 'Gezondheid',
      grid: 'Stroomnet', internet: 'Internet', security: 'Veiligheid', radiation: 'Straling', official: 'Officiële berichten', social: 'Mediapatronen' },
    fr: { economy: 'Prix', news: 'Actualité', cyber: 'Cyberattaques', disaster: 'Catastrophes', weather: 'Météo', health: 'Santé',
      grid: 'Réseau électrique', internet: 'Internet', security: 'Sécurité', radiation: 'Radioactivité', official: 'Avis officiels', social: 'Tendances médias' } };
  const AREA = AREAS.en;
  // Areas Sentinel measures or reads for Belgium itself. When none of them is raised, that is worth saying.
  const HOME_AREAS = ['grid', 'weather', 'radiation', 'security', 'official'];
  const BELGIUM = /\b(belgi(um|an|ë|e|que)|brussels?|bruxelles|antwerp(en)?|vlaanderen|flanders|wallon\w*|ocam|ocad|elia)\b| in BE\b/i;
  const SOURCE = [[/fred\.stlouisfed/, ['US Federal Reserve price data', 'prijsgegevens van de Amerikaanse centrale bank', 'les données de prix de la Réserve fédérale américaine']],
    [/gdacs\.org/, ['the UN and EU disaster alert system', 'het rampenalarmsysteem van de VN en de EU', 'le système d’alerte aux catastrophes de l’ONU et de l’UE']],
    [/who\.int/, ['the World Health Organization', 'de Wereldgezondheidsorganisatie', 'l’Organisation mondiale de la santé']],
    [/ecdc\.europa/, ['the EU disease agency', 'het Europese agentschap voor ziektepreventie', 'l’agence européenne des maladies']],
    [/ioda\./, ['a university internet-outage monitor', 'een universitaire monitor voor internetstoringen', 'un observatoire universitaire des pannes d’internet']],
    [/elia\.be/, ['the Belgian grid operator Elia', 'de Belgische netbeheerder Elia', 'le gestionnaire du réseau belge Elia']],
    [/meteoalarm/, ['European weather services', 'Europese weerdiensten', 'les services météo européens']],
    [/crisiscent|centredecrise|crisiscentrum/, ['the National Crisis Centre', 'het Nationaal Crisiscentrum', 'le Centre de crise national']],
    [/ccb\.belgium/, ['the Belgian cyber security centre', 'het Belgische centrum voor cybersecurity', 'le centre belge de cybersécurité']],
    [/ocam|ocad/, ['the Belgian threat analysis centre', 'het Belgische coördinatieorgaan voor de dreigingsanalyse', 'l’organe belge d’analyse de la menace']],
    [/bfs\.de|odlinfo/, ['German radiation probes', 'Duitse stralingsmeters', 'les sondes de radioactivité allemandes']],
    [/news\.google|bing\.com/, ['news reports', 'nieuwsberichten', 'des articles de presse']]];
  const LI = { en: 0, nl: 1, fr: 2 };
  const okLang = l => (l in LI ? l : 'en');
  const sourceName = (u, lang) => { const m = SOURCE.find(s => s[0].test(u || '')); return (m ? m[1] : SOURCE[SOURCE.length - 1][1])[LI[okLang(lang)]]; };
  const LOCALE = { en: 'en-GB', nl: 'nl-BE', fr: 'fr-BE' };
  const pl = (n, one, many) => (n > 1 ? many : one);

  const norm = s => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9% ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const STOP = new Set('the and for that this with from have has was were are not you your about there will would could is it true heard they say said says did does really what when where which who how can any some into over more than been being'.split(' '));
  // Dutch and French words mapped to the English words the fact-check claims are matched on.
  const SYN = { wereld: 'world', wereldwijd: 'worldwide', wereldwijde: 'worldwide', monde: 'world', mondial: 'worldwide', mondiale: 'worldwide', mondiaal: 'worldwide',
    stroom: 'power', elektriciteit: 'electricity', courant: 'power', electricite: 'electricity', stroomuitval: 'blackout', stroompanne: 'blackout', panne: 'blackout',
    uur: 'hours', uren: 'hours', heures: 'hours', donker: 'dark', noir: 'dark', obscurite: 'dark', november: 'november', novembre: 'november',
    kapitein: 'captain', capitaine: 'captain', kabel: 'cable', rechtbank: 'court', tribunal: 'court', helsinki: 'helsinki' };
  const terms = s => new Set((norm(s).match(/[a-z0-9]{3,}/g) || []).map(w => SYN[w] || w).filter(w => !STOP.has(w)));
  const ageDays = (title, now) => { const m = /\((\d{4}-\d\d-\d\d)\)/.exec(title || ''); return m ? Math.floor((now - new Date(m[1] + 'T00:00:00Z')) / 864e5) : null; };
  const monthName = (iso, lang) => new Date(iso + 'T00:00:00Z').toLocaleDateString(LOCALE[okLang(lang)], { month: 'long', timeZone: 'UTC' });
  const dayName = (iso, lang) => new Date(iso + 'T00:00:00Z').toLocaleDateString(LOCALE[okLang(lang)], { day: 'numeric', month: 'short', timeZone: 'UTC' });

  const COMMOD = { Wheat: ['wheat', 'tarwe', 'le blé'], Maize: ['maize', 'maïs', 'le maïs'], Brent: ['brent', 'ruwe olie', 'le pétrole brut'] };
  const ABROAD = { DE: ['Germany', 'Duitsland', 'en Allemagne'], NL: ['the Netherlands', 'Nederland', 'aux Pays-Bas'], FR: ['France', 'Frankrijk', 'en France'],
    LU: ['Luxembourg', 'Luxemburg', 'au Luxembourg'], GB: ['the UK', 'het Verenigd Koninkrijk', 'au Royaume-Uni'] };
  const COLOUR = { green: ['green', 'groen', 'verte'], orange: ['orange', 'oranje', 'orange'], red: ['red', 'rood', 'rouge'] };

  /* One plain sentence per area, from Sentinel's fixed-format titles. Free-text headlines are quoted, not rewritten. */
  function takeaway(dom, sigs, now, lang) {
    lang = okLang(lang); const i = LI[lang];
    const top = sigs[0], t = top.t, local = sigs.some(s => BELGIUM.test(s.t)) || HOME_AREAS.includes(dom), n = sigs.length;
    let text, m;
    if (dom === 'economy' && (m = /^EU natural gas price [\d.]+ \((\d{4}-\d\d-\d\d)\): ([+-]\d+)% over 3 months/.exec(t))) {
      const others = sigs.slice(1).map(s => (/^(Wheat|Maize|Brent)/.exec(s.t) || [])[1]).filter(Boolean), down = m[2].startsWith('-'), pct = m[2].slice(1), mon = monthName(m[1], lang);
      const names = others.map(o => COMMOD[o][i]);
      text = [
        `The EU gas price is ${down ? 'down' : 'up'} ${pct}% in three months. That is the ${mon} figure, published late` + (others.length ? `; ${others.join(' and ').toLowerCase()} prices are also higher.` : '.') + ' No rush: buy this week’s kit items at normal prices.',
        `De Europese gasprijs is in drie maanden ${down ? 'gedaald' : 'gestegen'} met ${pct}%. Dat is het cijfer van ${mon}, laat gepubliceerd` + (names.length ? `; ook ${names.join(' en ')} ${pl(names.length, 'is', 'zijn')} duurder.` : '.') + ' Geen haast: koop de spullen van deze week aan normale prijzen.',
        `Le prix européen du gaz a ${down ? 'baissé' : 'augmenté'} de ${pct} % en trois mois. C’est le chiffre de ${mon}, publié en retard` + (names.length ? ` ; ${names.join(' et ')} ${pl(names.length, 'est aussi plus cher', 'sont aussi plus chers')}.` : '.') + ' Pas d’urgence : achetez les articles de la semaine à prix normal.'][i];
    } else if (dom === 'health') {
      const who = sigs.find(s => /^WHO outbreak news/.test(s.t)), e = who && /^WHO outbreak news \((\d{4}-\d\d-\d\d)\): (.*)$/.exec(who.t), be = sigs.some(s => BELGIUM.test(s.t));
      const what = e ? e[2].replace(/\s*[-–]\s*/, [' in ', ' in ', ' – '][i]) : '';
      text = [
        (e ? `Newest outbreak report (${dayName(e[1], lang)}): ${what}.` : `${n} outbreak reports from health agencies.`) + (be ? ' Belgium is named: follow the health authorities.' : ' No case is reported in Belgium. Nothing to do.'),
        (e ? `Nieuwste uitbraakbericht (${dayName(e[1], lang)}): ${what}.` : `${n} uitbraakberichten van gezondheidsdiensten.`) + (be ? ' België wordt genoemd: volg de gezondheidsdiensten.' : ' Er is geen geval in België gemeld. Niets te doen.'),
        (e ? `Dernier rapport d’épidémie (${dayName(e[1], lang)}) : ${what}.` : `${n} rapports d’épidémie des agences de santé.`) + (be ? ' La Belgique est citée : suivez les autorités sanitaires.' : ' Aucun cas signalé en Belgique. Rien à faire.')][i];
    } else if (dom === 'disaster') {
      const here = sigs.find(s => BELGIUM.test(s.t)), d = here && /GDACS (\w+): (Drought)/.exec(here.t), c = d && (COLOUR[d[1].toLowerCase()] || [d[1].toLowerCase(), d[1].toLowerCase(), d[1].toLowerCase()])[i];
      text = d ? [`${/^[aeiou]/i.test(d[1]) ? 'An' : 'A'} ${d[1].toLowerCase()}-level drought alert covers Belgium and much of Europe. It is slow-moving; no action today.`,
        `Een droogtealarm van niveau ${c} geldt voor België en een groot deel van Europa. Het verloopt traag; vandaag niets te doen.`,
        `Une alerte sécheresse de niveau ${c} couvre la Belgique et une grande partie de l’Europe. Elle évolue lentement ; rien à faire aujourd’hui.`][i]
        : [`${n} disaster alert${pl(n, '', 's')} in the wider region, none in Belgium.`, `${n} ${pl(n, 'rampmelding', 'rampmeldingen')} in de ruimere regio, geen in België.`,
          `${n} ${pl(n, 'alerte', 'alertes')} de catastrophe dans la région élargie, aucune en Belgique.`][i];
    } else if (dom === 'internet' && (m = /^Internet outage signal in (\w\w)/.exec(t))) {
      const where = (ABROAD[m[1]] || [m[1], m[1], 'en ' + m[1]])[i];
      text = m[1] === 'BE' ? ['Outage signals on Belgian networks. Keep the radio within reach.', 'Storingssignalen op Belgische netwerken. Houd de radio bij de hand.', 'Signaux de panne sur les réseaux belges. Gardez la radio à portée de main.'][i]
        : [`Outage signals on networks in ${where}, none in Belgium.`, `Storingssignalen op netwerken in ${where}, geen in België.`, `Signaux de panne sur les réseaux ${where}, aucun en Belgique.`][i];
    } else if (dom === 'news') {
      const h = ((/^News \(([\w -]+)\): (.*)$/.exec(t) || [])[2] || t).replace(/\s+-\s+[^-]+$/, '').slice(0, 110);
      text = [`${n} news stor${pl(n, 'y', 'ies')} Sentinel is following, none confirmed by an official source. Top: “${h}”.`,
        `${n} ${pl(n, 'nieuwsbericht', 'nieuwsberichten')} die Sentinel volgt, geen bevestigd door een officiële bron. Bovenaan: “${h}”.`,
        `${n} ${pl(n, 'article', 'articles')} que Sentinel suit, aucun confirmé par une source officielle. En tête : « ${h} ».`][i];
    } else if (dom === 'grid') text = ['The Belgian grid shows stress. Charge phones and power banks and fill water bottles.', 'Het Belgische stroomnet staat onder druk. Laad telefoons en powerbanks op en vul waterflessen.', 'Le réseau électrique belge est sous tension. Chargez téléphones et batteries externes et remplissez des bouteilles d’eau.'][i];
    else if (dom === 'weather') text = [`Official weather warning: ${t}. Follow it.`, `Officiële weerwaarschuwing: ${t}. Volg ze.`, `Avertissement météo officiel : ${t}. Suivez-le.`][i];
    else if (dom === 'radiation') text = ['Radiation probes show a raised reading. Wait for the Crisis Centre: stay in, close windows, radio on.', 'Stralingsmeters tonen een verhoogde waarde. Wacht op het Crisiscentrum: blijf binnen, sluit de ramen, radio aan.', 'Les sondes de radioactivité montrent une valeur élevée. Attendez le Centre de crise : restez à l’intérieur, fermez les fenêtres, radio allumée.'][i];
    else if (dom === 'security') text = [`Threat level notice: ${t}.`, `Bericht over het dreigingsniveau: ${t}.`, `Avis sur le niveau de menace : ${t}.`][i];
    else if (dom === 'official') text = [`The Crisis Centre published a notice: ${t}. Read it in full.`, `Het Crisiscentrum publiceerde een bericht: ${t}. Lees het volledig.`, `Le Centre de crise a publié un avis : ${t}. Lisez-le en entier.`][i];
    else if (dom === 'cyber') text = [`${n} cyber warning${pl(n, '', 's')}. Keep some cash at home in case card payments fail.`, `${n} ${pl(n, 'cyberwaarschuwing', 'cyberwaarschuwingen')}. Houd wat cash in huis voor als kaartbetalingen uitvallen.`, `${n} ${pl(n, 'alerte', 'alertes')} cyber. Gardez un peu d’argent liquide à la maison au cas où les paiements par carte tombent en panne.`][i];
    else text = [`${n} signal${pl(n, '', 's')}: ${t}.`, `${n} ${pl(n, 'signaal', 'signalen')}: ${t}.`, `${n} ${pl(n, 'signal', 'signaux')} : ${t}.`][i];
    const age = ageDays(t, now);
    return { dom, area: AREAS[lang][dom] || dom, lv: Math.max(...sigs.map(s => s.lv)), n, text, local, old: age !== null && age > 7, src: sourceName(top.u, lang), url: /^https?:\/\//.test(top.u || '') ? top.u : '' };
  }

  function changes(live, lang) {
    lang = okLang(lang); const i = LI[lang], L = LEVELS[lang];
    const h = (live.history || []).slice(), out = { day: '', week: '', month: '' };
    if (h.length < 2) { out.day = ['Sentinel has no earlier day to compare with yet.', 'Sentinel heeft nog geen eerdere dag om mee te vergelijken.', 'Sentinel n’a pas encore de jour précédent pour comparer.'][i]; return out; }
    const today = h[h.length - 1], yest = h[h.length - 2], up = today.last > yest.last;
    out.day = today.last === yest.last ? [`Same level as yesterday: ${L[today.last]}.`, `Zelfde niveau als gisteren: ${L[today.last]}.`, `Même niveau qu’hier : ${L[today.last]}.`][i]
      : [`${up ? 'Up' : 'Down'} since yesterday: ${L[yest.last]} to ${L[today.last]}.`, `${up ? 'Hoger' : 'Lager'} dan gisteren: van ${L[yest.last]} naar ${L[today.last]}.`, `${up ? 'En hausse' : 'En baisse'} depuis hier : de ${L[yest.last]} à ${L[today.last]}.`][i];
    const span = (rows, label) => { const hi = Math.max(...rows.map(r => r.max)), n = rows.filter(r => r.max >= 2).length;
      return n ? [`${label}: ${n} of ${rows.length} days reached ${L[hi]}.`, `${label}: ${n} van ${rows.length} dagen bereikten ${L[hi]}.`, `${label} : ${n} jours sur ${rows.length} ont atteint ${L[hi]}.`][i]
        : [`${label}: ${L[hi]} every day, never higher.`, `${label}: elke dag ${L[hi]}, nooit hoger.`, `${label} : ${L[hi]} chaque jour, jamais plus haut.`][i]; };
    out.week = span(h.slice(-7), ['Last 7 days', 'Laatste 7 dagen', '7 derniers jours'][i]);
    out.month = span(h, [`Since ${dayName(h[0].d, lang)} (${h.length} days)`, `Sinds ${dayName(h[0].d, lang)} (${h.length} dagen)`, `Depuis le ${dayName(h[0].d, lang)} (${h.length} jours)`][i]);
    return out;
  }

  const TODO = {
    act: [['Follow BE-Alert and the radio.', 'Charge phones. Fill water bottles.', 'Check on the people in your circle.'], ['Volg BE-Alert en de radio.', 'Laad telefoons op. Vul waterflessen.', 'Kijk hoe het met je kring gaat.'], ['Suivez BE-Alert et la radio.', 'Chargez les téléphones. Remplissez des bouteilles d’eau.', 'Prenez des nouvelles de votre cercle.']],
    prep: [['Charge phones and power banks.', 'Top up water, medicines and cash.', 'Keep the radio within reach.'], ['Laad telefoons en powerbanks op.', 'Vul water, medicijnen en cash aan.', 'Houd de radio bij de hand.'], ['Chargez téléphones et batteries externes.', 'Complétez eau, médicaments et argent liquide.', 'Gardez la radio à portée de main.']],
    calm: [['Nothing urgent.', 'Carry on with this week’s kit list.'], ['Niets dringends.', 'Ga verder met de lijst van deze week.'], ['Rien d’urgent.', 'Continuez la liste de la semaine.']] };

  /* The brief: bottom line first, then what matters, what changed, what to do, how sure. */
  function brief(live, now, lang) {
    now = now || new Date(); lang = okLang(lang); const i = LI[lang], L = LEVELS[lang];
    const by = {};
    for (const s of live.sigs || []) (by[s.dom || 'other'] = by[s.dom || 'other'] || []).push(s);
    const take = Object.keys(by).map(k => takeaway(k, by[k].slice().sort((a, b) => b.lv - a.lv), now, lang)).sort((a, b) => (b.local - a.local) || (b.lv - a.lv) || (b.n - a.n));
    const lv = live.level, urgent = take.filter(t => t.local && t.lv >= 2 && !t.old);
    const ageMin = Math.round((now - new Date(live.updated)) / 6e4), stale = ageMin > 45;
    let line;
    if (lv >= 3) line = ['Act now. Follow official instructions: BE-Alert, radio, 112 only for emergencies.', 'Handel nu. Volg de officiële instructies: BE-Alert, radio, 112 alleen voor noodgevallen.', 'Agissez maintenant. Suivez les consignes officielles : BE-Alert, radio, 112 uniquement pour les urgences.'][i];
    else if (urgent.length) line = [`${L[lv]}. ${urgent[0].area} needs attention in Belgium today.`, `${L[lv]}. ${urgent[0].area} vraagt vandaag aandacht in België.`, `${L[lv]}. ${urgent[0].area} : à surveiller en Belgique aujourd’hui.`][i];
    else if (lv === 0) line = ['Calm. Nothing needs you today.', 'Rustig. Vandaag hoef je niets te doen.', 'Calme. Rien ne demande votre attention aujourd’hui.'][i];
    else line = [`${L[lv]}. Nothing in Belgium needs action today.`, `${L[lv]}. In België hoeft vandaag niets te gebeuren.`, `${L[lv]}. Rien à faire en Belgique aujourd’hui.`][i];
    const quiet = HOME_AREAS.filter(k => !by[k]).map(k => AREAS[lang][k].toLowerCase());
    const todo = (lv >= 3 ? TODO.act : urgent.length ? TODO.prep : TODO.calm)[i];
    const failing = live.failing || [], traced = ((live.checks || {}).claims || []).filter(c => c.rumour), f = failing.length, names = failing.map(x => x.name).join(', ');
    return { level: lv, levelName: L[lv], line, stale, ageMin, takeaways: take, quiet, changes: changes(live, lang), todo,
      sure: f ? [`${f} source${f > 1 ? 's are' : ' is'} not answering (${names}). The rest answered.`, `${f} ${pl(f, 'bron antwoordt', 'bronnen antwoorden')} niet (${names}). De rest antwoordde.`, `${f} ${pl(f, 'source ne répond', 'sources ne répondent')} pas (${names}). Les autres ont répondu.`][i]
        : ['Every source answered in the last scan.', 'Elke bron antwoordde bij de laatste scan.', 'Toutes les sources ont répondu au dernier relevé.'][i],
      traced, count: live.count || (live.sigs || []).length, updated: live.updated };
  }

  function matchClaim(text, claims) {
    const q = terms(text), words = new Set(norm(text).split(' ').map(w => SYN[w] || w));
    let best = null, score = 0;
    for (const c of claims || []) {
      if ((c.must || []).some(w => !words.has(norm(w)))) continue;
      const keys = terms((c.match || []).join(' ')), body = terms(c.q);
      let s = 0; q.forEach(w => { s += keys.has(w) ? 2 : body.has(w) ? 1 : 0; });
      if (s > score) { best = c; score = s; }
    }
    return score >= 4 ? best : null;
  }

  /* Evidence grades, not true/false stamps (the owner 2026-11-30: "rectify this ... like a true investigator and analyst would do").
     Each claim is traced to the sources it rests on; the grade says how far that trail goes. The register's codes stay as they are. */
  const VERDICTS = { en: { TRUE: 'Confirmed by the sources', FALSE: 'The sources say otherwise', PARTLY: 'Partly confirmed', 'NOT CONFIRMED': 'Still being traced: no primary source in hand yet' },
    nl: { TRUE: 'Bevestigd door de bronnen', FALSE: 'De bronnen zeggen iets anders', PARTLY: 'Deels bevestigd', 'NOT CONFIRMED': 'Nog in onderzoek: nog geen primaire bron in handen' },
    fr: { TRUE: 'Confirmé par les sources', FALSE: 'Les sources disent autre chose', PARTLY: 'Partiellement confirmé', 'NOT CONFIRMED': 'En cours de vérification : pas encore de source primaire' } };
  const VERDICT = VERDICTS.en;
  /* The register's notes may open with its own one-word verdict ("False.", "True, and ..."): the grade above replaces it. */
  const note = a => { const x = String(a || '').replace(/^(True|False|Partly true|Partly confirmed|Not confirmed)[.:,]?\s*(and\s+)?/i, ''); return x.charAt(0).toUpperCase() + x.slice(1); };
  function claimAnswer(c, lang) {
    lang = okLang(lang); const V = VERDICTS[lang];
    const who = (c.ev || []).map(e => e.p.replace(/\s*\(.*\)$/, '')).filter((p, i, a) => a.indexOf(p) === i);
    return { intent: 'check', verdict: c.v, text: `${V[c.v] || V['NOT CONFIRMED']}. ${note(c.a)}` + (who.length ? ` ${['Sources traced', 'Nagetrokken bronnen', 'Sources retracées'][LI[lang]]}: ${who.slice(0, 3).join(', ')}.` : ''),
      links: (c.ev || []).map(e => ({ t: e.p, u: e.u })) };
  }

  // Questions in English, Dutch or French (accents removed by norm()).
  const INTENTS = [
    // Order matters: danger first, then the claim check, then everything else.
    ['emergency', /\b(emergency|fire|burning|bleeding|unconscious|not breathing|can t breathe|heart attack|stroke|overdose|drowning|gas smell|smell gas|someone (is )?(hurt|dying|attacking)|i m in danger|call (an )?ambulance|noodgeval|brand|het brandt|bloedt|bewusteloos|ademt niet|hartaanval|beroerte|verdrinkt|gasgeur|ruik gas|ziekenwagen|ambulance|in gevaar|urgence|incendie|au feu|saigne|inconscient|ne respire plus|crise cardiaque|avc|noyade|odeur de gaz|sens le gaz|en danger)\b/],
    ['stop', /^(stop|quiet|thanks|thank you|that s all|bye|goodbye|enough|bedankt|dank je|dank u|dat is alles|tot ziens|genoeg|merci|c est tout|au revoir|assez|arrete)\b/],
    ['check', /\b(is it true|true that|i heard|they say|someone said|people say|rumou?r|hoax|fake|is there (really )?(a|an|going)|will there be|did .* really|fact check|check (this|a claim)|is het waar|klopt het|klopt dat|ik hoorde|ik heb gehoord|ze zeggen|men zegt|gerucht|nepnieuws|komt er|gaat er .* komen|est ce vrai|c est vrai|est il vrai|j ai entendu|on dit|rumeur|intox|fausse nouvelle|va t il y avoir|y aura t il)\b/],
    ['changed', /\b(what (has )?changed|what s new|anything new|since yesterday|this week|this month|last week|trend|getting worse|getting better|wat is er veranderd|wat veranderde|wat is er nieuw|iets nieuws|sinds gisteren|deze week|deze maand|vorige week|erger|qu est ce qui a change|quoi de neuf|du nouveau|depuis hier|cette semaine|ce mois|la semaine derniere|tendance|pire)\b/],
    ['do', /\b(what (should|must|do) (i|we)|do i need|should i|what to do|what now|need to (do|buy)|action|wat moet ik|wat moeten we|moet ik|wat doen|wat nu|wat te doen|que dois je|que faire|quoi faire|qu est ce que je dois|dois je|que devons nous)\b/],
    ['alarm', /\b(alarm|siren|sound|ring|beep|notification|why did (my|the) phone|wake me|silent|night|sirene|geluid|rinkelt|piep|melding|waarom ging mijn telefoon|stil|nacht|alarme|sonne|sonner|sonnerie|bip|pourquoi mon telephone|silencieux|nuit)\b/],
    ['sources', /\b(source|sources|where does (this|it) come from|who says|can i trust|how do you know|reliable|bron|bronnen|waar komt dit vandaan|wie zegt|kan ik vertrouwen|betrouwbaar|d ou vient|qui dit|puis je faire confiance|fiable)\b/],
    ['how', /\b(how does (this|it|sentinel|ovrin) work|what can you do|who are you|what are you|where do i start|get started|help|explain|hoe werkt|wat kan je|wie ben je|wat ben je|waar begin ik|uitleg|leg uit|comment ca marche|comment fonctionne|que peux tu|qui es tu|par ou commencer|explique|aide)\b/],
    ['kit', /\b(kit|water|food|supplies|how many days|stock|grab bag|pakket|eten|voorraad|hoeveel dagen|noodtas|vluchttas|eau|nourriture|provisions|reserves|combien de jours|sac d urgence)\b/],
    ['situation', /\b(situation|status|brief|briefing|what s happening|what is happening|what s going on|how are things|level|update|today|news|anything i should know|all clear|situatie|toestand|stand van zaken|overzicht|wat gebeurt er|wat is er aan de hand|hoe staat het|niveau|vandaag|nieuws|alles rustig|etat|bulletin|que se passe t il|qu est ce qui se passe|ou en est on|mise a jour|aujourd hui|nouvelles|actualite|tout est calme)\b/],
  ];
  const AREA_WORDS = { grid: /\b(power|electricity|grid|blackout|power cut|outage|stroom|elektriciteit|stroomnet|stroompanne|stroomuitval|courant|electricite|reseau electrique|coupure)\b/,
    weather: /\b(weather|storm|flood|rain|wind|snow|heat|weer|overstroming|regen|sneeuw|hitte|meteo|tempete|inondation|pluie|vent|neige|canicule)\b/,
    health: /\b(health|virus|ebola|outbreak|pandemic|disease|flu|covid|gezondheid|uitbraak|pandemie|ziekte|griep|sante|epidemie|maladie|grippe)\b/,
    economy: /\b(price|prices|gas price|inflation|food price|fuel|petrol|wheat|prijs|prijzen|gasprijs|inflatie|brandstof|benzine|tarwe|prix|carburant|essence|ble)\b/,
    internet: /\b(internet|wifi|network|mobile data|4g|5g|netwerk|mobiele data|reseau|donnees mobiles)\b/,
    cyber: /\b(cyber|hack|hacked|ransomware|bank cards?|payments?|gehackt|bankkaart|betaling|betalingen|pirate|piratage|carte bancaire|paiements?)\b/,
    radiation: /\b(radiation|nuclear|doel|tihange|iodine|straling|nucleair|kerncentrale|jodium|radioactivite|nucleaire|iode)\b/,
    security: /\b(terror|attack|threat level|war|military|drones?|terreur|aanslag|dreigingsniveau|oorlog|leger|terrorisme|attentat|niveau de menace|guerre|militaire)\b/,
    disaster: /\b(earthquake|drought|disaster|wildfire|aardbeving|droogte|ramp|bosbrand|seisme|tremblement de terre|secheresse|catastrophe|feu de foret)\b/ };

  const SAY = {
    empty: ['I did not catch that. Ask me what is happening, what to do, or whether something you heard is true.', 'Dat heb ik niet begrepen. Vraag me wat er gebeurt, wat je moet doen, of iets wat je hoorde klopt.', 'Je n’ai pas compris. Demandez-moi ce qui se passe, quoi faire, ou si ce que vous avez entendu est vrai.'],
    emergency: ['Call 1 1 2 now. I cannot call for you. Say where you are and what is happening, and stay on the line.', 'Bel nu 1 1 2. Ik kan niet voor je bellen. Zeg waar je bent en wat er gebeurt, en blijf aan de lijn.', 'Appelez le 1 1 2 maintenant. Je ne peux pas appeler pour vous. Dites où vous êtes et ce qui se passe, et restez en ligne.'],
    stop: ['Okay. I am here when you need me.', 'Oké. Ik ben er als je me nodig hebt.', 'D’accord. Je suis là quand vous avez besoin de moi.'],
    unchecked: ['I have not checked that, so I will not guess. Look for it on an official site or with a public broadcaster before you act. If it is about an emergency in Belgium, the official word comes by BE-Alert and on crisiscenter.be.',
      'Dat heb ik niet gecontroleerd, dus ik ga niet gokken. Zoek het op een officiële site of bij een openbare omroep voor je handelt. Gaat het over een noodsituatie in België, dan komt het officiële bericht via BE-Alert en op crisiscentrum.be.',
      'Je n’ai pas vérifié cela, je ne vais donc pas deviner. Cherchez sur un site officiel ou auprès d’un média public avant d’agir. S’il s’agit d’une urgence en Belgique, l’information officielle arrive par BE-Alert et sur centredecrise.be.'],
    alarm: ['Your phone only makes the alarm sound for four things in your province: an official red warning, terror threat level four, confirmed radiation, or an instruction from the Crisis Centre. The daily brief and Watch are silent. Prepare is one normal tone, never between ten at night and seven in the morning.',
      'Je telefoon laat het alarm alleen klinken voor vier dingen in je provincie: een officiële rode waarschuwing, dreigingsniveau vier, bevestigde straling, of een instructie van het Crisiscentrum. Het dagelijkse overzicht en Let op zijn stil. Voorbereiden is één gewone toon, nooit tussen tien uur ’s avonds en zeven uur ’s ochtends.',
      'Votre téléphone ne sonne l’alarme que pour quatre choses dans votre province : une alerte rouge officielle, le niveau de menace quatre, une radioactivité confirmée, ou une consigne du Centre de crise. Le bulletin quotidien et Vigilance sont silencieux. Se préparer, c’est un ton normal, jamais entre dix heures du soir et sept heures du matin.'],
    how: ['I am Ovrin. I read Sentinel’s signals to you in plain words. Ask me what is happening, what changed, what to do, or whether something you heard is true. I only answer from checked data. Start with the brief, then set up your household and your kit.',
      'Ik ben Ovrin. Ik lees de signalen van Sentinel voor in gewone woorden. Vraag me wat er gebeurt, wat er veranderde, wat je moet doen, of iets wat je hoorde klopt. Ik antwoord alleen uit gecontroleerde gegevens. Begin met het overzicht en stel daarna je huishouden en je pakket in.',
      'Je suis Ovrin. Je vous lis les signaux de Sentinel en mots simples. Demandez-moi ce qui se passe, ce qui a changé, quoi faire, ou si ce que vous avez entendu est vrai. Je ne réponds qu’à partir de données vérifiées. Commencez par le bulletin, puis configurez votre foyer et votre kit.'],
    kit: ['Your kit is on the Kit page: three litres of water per person per day, food you already eat, a radio, a torch, medicines and cash. Open this week’s list to see what is left.',
      'Je pakket staat bij Klaar: drie liter water per persoon per dag, eten dat je al eet, een radio, een zaklamp, medicijnen en cash. Open de lijst van deze week om te zien wat er nog ontbreekt.',
      'Votre kit est dans Prêt : trois litres d’eau par personne et par jour, des aliments que vous mangez déjà, une radio, une lampe de poche, des médicaments et de l’argent liquide. Ouvrez la liste de la semaine pour voir ce qui manque.'],
    unknown: ['I can tell you what is happening, what changed, what to do, when the alarm sounds, and whether something you heard is true. Which one?', 'Ik kan je zeggen wat er gebeurt, wat er veranderde, wat je moet doen, wanneer het alarm klinkt, en of iets wat je hoorde klopt. Wat wil je weten?', 'Je peux vous dire ce qui se passe, ce qui a changé, quoi faire, quand l’alarme sonne, et si ce que vous avez entendu est vrai. Que voulez-vous savoir ?'] };

  /* answer(question, live, now, lang) -> { intent, text, links?, end? }. Deterministic. */
  function answer(question, live, now, lang) {
    lang = okLang(lang); const i = LI[lang], L = LEVELS[lang];
    const q = norm(question), b = brief(live, now, lang), claims = (live.checks || {}).claims || [];
    if (!q) return { intent: 'empty', text: SAY.empty[i] };
    const hit = name => INTENTS.find(x => x[0] === name)[1].test(q);
    if (hit('emergency')) return { intent: 'emergency', text: SAY.emergency[i] };
    if (hit('stop')) return { intent: 'stop', end: true, text: SAY.stop[i] };
    const claim = matchClaim(question, claims);
    if (claim) return claimAnswer(claim, lang);
    if (hit('check')) return { intent: 'unchecked', text: SAY.unchecked[i] };
    for (const dom in AREA_WORDS) if (AREA_WORDS[dom].test(q)) {
      const t = b.takeaways.find(x => x.dom === dom);
      if (t) return { intent: 'area', text: `${t.area}${i === 2 ? ' :' : ':'} ${L[t.lv]}. ${t.text} ${['Source:', 'Bron:', 'Source :'][i]} ${t.src}.`, links: t.url ? [{ t: t.src, u: t.url }] : [] };
      return { intent: 'area', text: [`${AREA[dom]}: calm. Sentinel has no raised signal for it right now.`, `${AREAS.nl[dom]}: rustig. Sentinel heeft er nu geen verhoogd signaal voor.`, `${AREAS.fr[dom]} : calme. Sentinel n’a aucun signal élevé pour cela en ce moment.`][i] };
    }
    if (hit('changed')) return { intent: 'changed', text: [b.changes.day, b.changes.week, b.changes.month].filter(Boolean).join(' ') };
    if (hit('do')) return { intent: 'do', text: `${b.line} ${b.todo.join(' ')}` };
    if (hit('alarm')) return { intent: 'alarm', text: SAY.alarm[i] };
    if (hit('sources')) { const nf = ((live.checks || {}).feeds || []).length;
      return { intent: 'sources', text: [`Sentinel reads official agencies, sensors, public broadcasters and news feeds every fifteen minutes, and ${nf} fact-check feeds. One report never raises the level: it takes two independent sources of different kinds, or one official warning. ${b.sure}`,
        `Sentinel leest elk kwartier officiële diensten, meetstations, openbare omroepen en nieuwsfeeds, en ${nf} factcheckfeeds. Eén bericht verhoogt het niveau nooit: daarvoor zijn twee onafhankelijke bronnen van verschillende soort nodig, of één officiële waarschuwing. ${b.sure}`,
        `Sentinel lit toutes les quinze minutes les agences officielles, des capteurs, les médias publics et des fils d’actualité, ainsi que ${nf} fils de vérification des faits. Un seul rapport ne relève jamais le niveau : il faut deux sources indépendantes de types différents, ou un avertissement officiel. ${b.sure}`][i] }; }
    if (hit('how')) return { intent: 'how', text: SAY.how[i] };
    if (hit('kit')) return { intent: 'kit', text: SAY.kit[i] };
    if (hit('situation')) {
      const top = b.takeaways.slice(0, 3).map(t => `${t.area}${i === 2 ? ' :' : ':'} ${t.text}`).join(' ');
      return { intent: 'situation', text: `${b.line} ${b.stale ? ['Careful: this is the last known picture, the feed stopped updating. ', 'Let op: dit is het laatst bekende beeld, de gegevens worden niet meer bijgewerkt. ', 'Attention : c’est la dernière situation connue, les données ne sont plus mises à jour. '][i] : ''}${top} ${b.quiet.length ? ['Quiet in Belgium: ', 'Rustig in België: ', 'Calme en Belgique : '][i] + b.quiet.join(', ') + '.' : ''}`.trim() };
    }
    return { intent: 'unknown', text: SAY.unknown[i] };
  }

  return { brief, answer, matchClaim, LEVEL, AREA, VERDICT, LEVELS, AREAS, norm };
});
