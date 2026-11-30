/* Ovrin's answers. One place that turns Sentinel's data into plain sentences, for the brief on screen and for
   the spoken conversation. No model and no network: every answer is built by fixed rules from the data the app
   already holds (window.SENTINEL_LIVE), so it works offline and never invents a fact. A question it cannot
   answer from that data gets "I have not checked that", never a guess.
   Used by outline.html in the browser and by tests/talk.test.mjs in Node. English first (Reader-first rule);
   Dutch and French follow once the English text is approved. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OvrinTalk = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const LEVEL = ['Calm', 'Watch', 'Warning', 'Critical'];
  const AREA = { economy: 'Prices', news: 'News', cyber: 'Cyber attacks', disaster: 'Disasters', weather: 'Weather', health: 'Health',
    grid: 'Power grid', internet: 'Internet', security: 'Security', radiation: 'Radiation', official: 'Official notices', social: 'Media patterns' };
  // Areas Sentinel measures or reads for Belgium itself. When none of them is raised, that is worth saying.
  const HOME_AREAS = ['grid', 'weather', 'radiation', 'security', 'official'];
  const BELGIUM = /\b(belgi(um|an|ë|e|que)|brussels?|bruxelles|antwerp(en)?|vlaanderen|flanders|wallon\w*|ocam|ocad|elia)\b| in BE\b/i;
  const SOURCE = [[/fred\.stlouisfed/, 'US Federal Reserve price data'], [/gdacs\.org/, 'the UN and EU disaster alert system'], [/who\.int/, 'the World Health Organization'],
    [/ecdc\.europa/, 'the EU disease agency'], [/ioda\./, 'a university internet-outage monitor'], [/elia\.be/, 'the Belgian grid operator Elia'],
    [/meteoalarm/, 'European weather services'], [/crisiscent|centredecrise|crisiscentrum/, 'the National Crisis Centre'], [/ccb\.belgium/, 'the Belgian cyber security centre'],
    [/ocam|ocad/, 'the Belgian threat analysis centre'], [/bfs\.de|odlinfo/, 'German radiation probes'], [/news\.google|bing\.com/, 'news reports']];
  const sourceName = u => { const m = SOURCE.find(s => s[0].test(u || '')); return m ? m[1] : 'news reports'; };

  const norm = s => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9% ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const STOP = new Set('the and for that this with from have has was were are not you your about there will would could is it true heard they say said says did does really what when where which who how can any some into over more than been being'.split(' '));
  const terms = s => new Set((norm(s).match(/[a-z0-9]{3,}/g) || []).filter(w => !STOP.has(w)));
  const ageDays = (title, now) => { const m = /\((\d{4}-\d\d-\d\d)\)/.exec(title || ''); return m ? Math.floor((now - new Date(m[1] + 'T00:00:00Z')) / 864e5) : null; };
  const monthName = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' });
  const dayName = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

  /* One plain sentence per area, from Sentinel's fixed-format titles. Free-text headlines are quoted, not rewritten. */
  function takeaway(dom, sigs, now) {
    const top = sigs[0], t = top.t, local = sigs.some(s => BELGIUM.test(s.t)) || HOME_AREAS.includes(dom);
    let text, m;
    if (dom === 'economy' && (m = /^EU natural gas price [\d.]+ \((\d{4}-\d\d-\d\d)\): ([+-]\d+)% over 3 months/.exec(t))) {
      const others = sigs.slice(1).map(s => (/^(Wheat|Maize|Brent)/.exec(s.t) || [])[1]).filter(Boolean);
      text = `The EU gas price is ${m[2].startsWith('-') ? 'down' : 'up'} ${m[2].slice(1)}% in three months. That is the ${monthName(m[1])} figure, published late`
        + (others.length ? `; ${others.join(' and ').toLowerCase()} prices are also higher.` : '.') + ' No rush: buy this week’s kit items at normal prices.';
    } else if (dom === 'health') {
      const who = sigs.find(s => /^WHO outbreak news/.test(s.t)), e = who && /^WHO outbreak news \((\d{4}-\d\d-\d\d)\): (.*)$/.exec(who.t);
      text = (e ? `Newest outbreak report (${dayName(e[1])}): ${e[2].replace(/\s*[-–]\s*/, ' in ')}.` : `${sigs.length} outbreak reports from health agencies.`)
        + (sigs.some(s => BELGIUM.test(s.t)) ? ' Belgium is named: follow the health authorities.' : ' No case is reported in Belgium. Nothing to do.');
    } else if (dom === 'disaster') {
      const here = sigs.find(s => BELGIUM.test(s.t)), d = here && /GDACS (\w+): (Drought)/.exec(here.t);
      text = d ? `${/^[aeiou]/i.test(d[1]) ? 'An' : 'A'} ${d[1].toLowerCase()}-level drought alert covers Belgium and much of Europe. It is slow-moving; no action today.`
        : `${sigs.length} disaster alert${sigs.length > 1 ? 's' : ''} in the wider region, none in Belgium.`;
    } else if (dom === 'internet' && (m = /^Internet outage signal in (\w\w)/.exec(t))) {
      text = m[1] === 'BE' ? 'Outage signals on Belgian networks. Keep the radio within reach.' : `Outage signals on networks in ${({ DE: 'Germany', NL: 'the Netherlands', FR: 'France', LU: 'Luxembourg', GB: 'the UK' })[m[1]] || m[1]}, none in Belgium.`;
    } else if (dom === 'news') {
      const h = (/^News \(([\w -]+)\): (.*)$/.exec(t) || [])[2] || t;
      text = `${sigs.length} news stor${sigs.length > 1 ? 'ies' : 'y'} Sentinel is following, none confirmed by an official source. Top: “${h.replace(/\s+-\s+[^-]+$/, '').slice(0, 110)}”.`;
    } else if (dom === 'grid') text = 'The Belgian grid shows stress. Charge phones and power banks and fill water bottles.';
    else if (dom === 'weather') text = `Official weather warning: ${t}. Follow it.`;
    else if (dom === 'radiation') text = 'Radiation probes show a raised reading. Wait for the Crisis Centre: stay in, close windows, radio on.';
    else if (dom === 'security') text = `Threat level notice: ${t}.`;
    else if (dom === 'official') text = `The Crisis Centre published a notice: ${t}. Read it in full.`;
    else if (dom === 'cyber') text = `${sigs.length} cyber warning${sigs.length > 1 ? 's' : ''}. Keep some cash at home in case card payments fail.`;
    else text = `${sigs.length} signal${sigs.length > 1 ? 's' : ''}: ${t}.`;
    const age = ageDays(t, now);
    return { dom, area: AREA[dom] || dom, lv: Math.max(...sigs.map(s => s.lv)), n: sigs.length, text, local, old: age !== null && age > 7, src: sourceName(top.u), url: /^https?:\/\//.test(top.u || '') ? top.u : '' };
  }

  function changes(live) {
    const h = (live.history || []).slice(), out = { day: '', week: '', month: '' };
    if (h.length < 2) { out.day = 'Sentinel has no earlier day to compare with yet.'; return out; }
    const today = h[h.length - 1], yest = h[h.length - 2];
    out.day = today.last === yest.last ? `Same level as yesterday: ${LEVEL[today.last]}.` : `${today.last > yest.last ? 'Up' : 'Down'} since yesterday: ${LEVEL[yest.last]} to ${LEVEL[today.last]}.`;
    const span = (rows, label) => { const hi = Math.max(...rows.map(r => r.max)), n = rows.filter(r => r.max >= 2).length;
      return n ? `${label}: ${n} of ${rows.length} days reached ${LEVEL[hi]}.` : `${label}: ${LEVEL[hi]} every day, never higher.`; };
    out.week = span(h.slice(-7), 'Last 7 days');
    out.month = span(h, `Since ${dayName(h[0].d)} (${h.length} days)`);
    return out;
  }

  /* The brief: bottom line first, then what matters, what changed, what to do, how sure. */
  function brief(live, now) {
    now = now || new Date();
    const by = {};
    for (const s of live.sigs || []) (by[s.dom || 'other'] = by[s.dom || 'other'] || []).push(s);
    const take = Object.keys(by).map(k => takeaway(k, by[k].slice().sort((a, b) => b.lv - a.lv), now)).sort((a, b) => (b.local - a.local) || (b.lv - a.lv) || (b.n - a.n));
    const lv = live.level, urgent = take.filter(t => t.local && t.lv >= 2 && !t.old);
    const ageMin = Math.round((now - new Date(live.updated)) / 6e4), stale = ageMin > 45;
    let line;
    if (lv >= 3) line = 'Act now. Follow official instructions: BE-Alert, radio, 112 only for emergencies.';
    else if (urgent.length) line = `${LEVEL[lv]}. ${urgent[0].area} needs attention in Belgium today.`;
    else if (lv === 0) line = 'Calm. Nothing needs you today.';
    else line = `${LEVEL[lv]}. Nothing in Belgium needs action today.`;
    const quiet = HOME_AREAS.filter(k => !by[k]).map(k => AREA[k].toLowerCase());
    const todo = lv >= 3 ? ['Follow BE-Alert and the radio.', 'Charge phones. Fill water bottles.', 'Check on the people in your circle.']
      : urgent.length ? ['Charge phones and power banks.', 'Top up water, medicines and cash.', 'Keep the radio within reach.']
      : ['Nothing urgent.', 'Carry on with this week’s kit list.'];
    const failing = live.failing || [], rumours = ((live.checks || {}).claims || []).filter(c => c.rumour);
    return { level: lv, levelName: LEVEL[lv], line, stale, ageMin, takeaways: take, quiet, changes: changes(live), todo,
      sure: failing.length ? `${failing.length} source${failing.length > 1 ? 's are' : ' is'} not answering (${failing.map(f => f.name).join(', ')}). The rest answered.` : 'Every source answered in the last scan.',
      rumours, count: live.count || (live.sigs || []).length, updated: live.updated };
  }

  function matchClaim(text, claims) {
    const q = terms(text), words = new Set(norm(text).split(' '));
    let best = null, score = 0;
    for (const c of claims || []) {
      if ((c.must || []).some(w => !words.has(norm(w)))) continue;
      const keys = terms((c.match || []).join(' ')), body = terms(c.q);
      let s = 0; q.forEach(w => { s += keys.has(w) ? 2 : body.has(w) ? 1 : 0; });
      if (s > score) { best = c; score = s; }
    }
    return score >= 4 ? best : null;
  }

  const VERDICT = { TRUE: 'True', FALSE: 'False', PARTLY: 'Partly true', 'NOT CONFIRMED': 'Not confirmed' };
  function claimAnswer(c) {
    const who = (c.ev || []).map(e => e.p.replace(/\s*\(.*\)$/, '')).filter((p, i, a) => a.indexOf(p) === i);
    return { intent: 'check', verdict: c.v, text: `${VERDICT[c.v] || 'Not confirmed'}. ${c.a.replace(/^(True|False|Partly true|Partly confirmed)[.:,]\s*/i, '')}` + (who.length ? ` Checked against ${who.slice(0, 3).join(', ')}.` : ''),
      links: (c.ev || []).map(e => ({ t: e.p, u: e.u })) };
  }

  const INTENTS = [
    // Order matters: danger first, then the claim check, then everything else.
    ['emergency', /\b(emergency|fire|burning|bleeding|unconscious|not breathing|can t breathe|heart attack|stroke|overdose|drowning|gas smell|smell gas|someone (is )?(hurt|dying|attacking)|i m in danger|call (an )?ambulance)\b/],
    ['stop', /^(stop|quiet|thanks|thank you|that s all|bye|goodbye|enough)\b/],
    ['check', /\b(is it true|true that|i heard|they say|someone said|people say|rumou?r|hoax|fake|is there (really )?(a|an|going)|will there be|did .* really|fact check|check (this|a claim))\b/],
    ['changed', /\b(what (has )?changed|what s new|anything new|since yesterday|this week|this month|last week|trend|getting worse|getting better)\b/],
    ['do', /\b(what (should|must|do) (i|we)|do i need|should i|what to do|what now|need to (do|buy)|action)\b/],
    ['alarm', /\b(alarm|siren|sound|ring|beep|notification|why did (my|the) phone|wake me|silent|night)\b/],
    ['sources', /\b(source|sources|where does (this|it) come from|who says|can i trust|how do you know|reliable)\b/],
    ['how', /\b(how does (this|it|sentinel|ovrin) work|what can you do|who are you|what are you|where do i start|get started|help|explain)\b/],
    ['kit', /\b(kit|water|food|supplies|how many days|stock|grab bag)\b/],
    ['situation', /\b(situation|status|brief|briefing|what s happening|what is happening|what s going on|how are things|level|update|today|news|anything i should know|all clear)\b/],
  ];
  const AREA_WORDS = { grid: /\b(power|electricity|grid|blackout|power cut|outage)\b/, weather: /\b(weather|storm|flood|rain|wind|snow|heat)\b/, health: /\b(health|virus|ebola|outbreak|pandemic|disease|flu|covid)\b/,
    economy: /\b(price|prices|gas price|inflation|food price|fuel|petrol|wheat)\b/, internet: /\b(internet|wifi|network|mobile data|4g|5g)\b/, cyber: /\b(cyber|hack|hacked|ransomware|bank cards?|payments?)\b/,
    radiation: /\b(radiation|nuclear|doel|tihange|iodine)\b/, security: /\b(terror|attack|threat level|war|military|drones?)\b/, disaster: /\b(earthquake|drought|disaster|wildfire)\b/ };

  /* answer(question, live) -> { intent, text, links?, end? }. Deterministic. */
  function answer(question, live, now) {
    const q = norm(question), b = brief(live, now), claims = (live.checks || {}).claims || [];
    if (!q) return { intent: 'empty', text: 'I did not catch that. Ask me what is happening, what to do, or whether something you heard is true.' };
    const hit = name => INTENTS.find(i => i[0] === name)[1].test(q);
    if (hit('emergency')) return { intent: 'emergency', text: 'Call 1 1 2 now. I cannot call for you. Say where you are and what is happening, and stay on the line.' };
    if (hit('stop')) return { intent: 'stop', end: true, text: 'Okay. I am here when you need me.' };
    const claim = matchClaim(question, claims);
    if (claim) return claimAnswer(claim);
    if (hit('check')) return { intent: 'unchecked', text: 'I have not checked that, so I will not guess. Look for it on an official site or with a public broadcaster before you act. If it is about an emergency in Belgium, the official word comes by BE-Alert and on crisiscenter.be.' };
    for (const dom in AREA_WORDS) if (AREA_WORDS[dom].test(q)) {
      const t = b.takeaways.find(x => x.dom === dom);
      if (t) return { intent: 'area', text: `${t.area}: ${LEVEL[t.lv]}. ${t.text} Source: ${t.src}.`, links: t.url ? [{ t: t.src, u: t.url }] : [] };
      return { intent: 'area', text: `${AREA[dom]}: calm. Sentinel has no raised signal for it right now.` };
    }
    if (hit('changed')) return { intent: 'changed', text: [b.changes.day, b.changes.week, b.changes.month].filter(Boolean).join(' ') };
    if (hit('do')) return { intent: 'do', text: `${b.line} ${b.todo.join(' ')}` };
    if (hit('alarm')) return { intent: 'alarm', text: 'Your phone only makes the alarm sound for four things in your province: an official red warning, terror threat level four, confirmed radiation, or an instruction from the Crisis Centre. The daily brief and Watch are silent. Prepare is one normal tone, never between ten at night and seven in the morning.' };
    if (hit('sources')) return { intent: 'sources', text: `Sentinel reads official agencies, sensors, public broadcasters and news feeds every fifteen minutes, and ${((live.checks || {}).feeds || []).length} fact-check feeds. One report never raises the level: it takes two independent sources of different kinds, or one official warning. ${b.sure}` };
    if (hit('how')) return { intent: 'how', text: 'I am Ovrin. I read Sentinel’s signals to you in plain words. Ask me what is happening, what changed, what to do, or whether something you heard is true. I only answer from checked data. Start with the brief, then set up your household and your kit.' };
    if (hit('kit')) return { intent: 'kit', text: 'Your kit is on the Kit page: three litres of water per person per day, food you already eat, a radio, a torch, medicines and cash. Open this week’s list to see what is left.' };
    if (hit('situation')) {
      const top = b.takeaways.slice(0, 3).map(t => `${t.area}: ${t.text}`).join(' ');
      return { intent: 'situation', text: `${b.line} ${b.stale ? 'Careful: this is the last known picture, the feed stopped updating. ' : ''}${top} ${b.quiet.length ? 'Quiet in Belgium: ' + b.quiet.join(', ') + '.' : ''}`.trim() };
    }
    return { intent: 'unknown', text: 'I can tell you what is happening, what changed, what to do, when the alarm sounds, and whether something you heard is true. Which one?' };
  }

  return { brief, answer, matchClaim, LEVEL, AREA, VERDICT, norm };
});
