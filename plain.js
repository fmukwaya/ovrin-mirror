/* Plain-language layer for signals (user review of 27 Nov, docs/audit/2026-11-27-user-review.md, sections 3 and 6).
   Display only: it never changes Sentinel's level (LIVE.level) or the feed. Rules decided earlier:
   - Stale-data guard (outline C, 26 Nov): a measured value older than its source's rhythm is "old data" and is
     never coloured as a warning on a card.
   - Analyst codes (B2, MEASURED) live in each signal's details, not on the card (outline C).
   - Local cyber incidents carry the household action (change passwords, expect phishing) (outline C).
   - Headlines are not machine-translated (a local model invented words on 10 Nov); a headline in another
     language says which language it is in.
   Loaded after sharefile.js and before app.js; uses the app's T, t(), tr(), esc(), S. */

const PLAIN_T={
 oldData:['Old data, last value {d}','Oude gegevens, laatste waarde {d}','Données anciennes, dernière valeur {d}'],
 elsewhere:['Elsewhere','Elders','Ailleurs'],
 oldPill:['Old data','Oude gegevens','Données anciennes'],
 inLang:['In {x}','In het {x}','En {x}'],
 lang_nl:['Dutch','Nederlands','néerlandais'], lang_fr:['French','Frans','français'], lang_de:['German','Duits','allemand'], lang_en:['English','Engels','anglais'],
 cyberDo:['If you might be affected: change the passwords of that service and any account that uses the same one, and expect fake e-mails, texts and calls that use your stolen details.',
  'Mogelijk getroffen? Verander het wachtwoord van die dienst en van elk account met hetzelfde wachtwoord, en verwacht valse mails, sms’en en telefoontjes die je gestolen gegevens gebruiken.',
  'Peut-être concerné ? Changez le mot de passe de ce service et de tout compte qui utilise le même, et attendez-vous à de faux e-mails, SMS et appels qui utilisent vos données volées.'],
 drBe:['Drought alert (GDACS {c}) covers Belgium. Follow your water company’s notices.','Droogtewaarschuwing (GDACS {c}) geldt ook voor België. Volg de berichten van je waterbedrijf.','Alerte sécheresse (GDACS {c}) : la Belgique est concernée. Suivez les avis de votre compagnie des eaux.'],
 drElse:['Drought alert (GDACS {c}) in {n} countries; Belgium is not in the part shown. Full list on the source page.','Droogtewaarschuwing (GDACS {c}) in {n} landen; België staat niet in het getoonde deel. Volledige lijst op de bronpagina.','Alerte sécheresse (GDACS {c}) dans {n} pays ; la Belgique ne figure pas dans la partie affichée. Liste complète sur la page source.'],
 col_orange:['orange','oranje','orange'], col_red:['red','rood','rouge'], col_green:['green','groen','vert'],
 details:['Details','Details','Détails'],
 grade:['Source grade {c}: {m}','Bronbeoordeling {c}: {m}','Note de la source {c} : {m}'],
 gradeA:['always reliable','altijd betrouwbaar','toujours fiable'], gradeB:['usually reliable','meestal betrouwbaar','généralement fiable'], gradeC:['fairly reliable','vrij betrouwbaar','assez fiable'],
 gradeD:['not usually reliable','meestal niet betrouwbaar','peu fiable en général'], gradeE:['unreliable','onbetrouwbaar','non fiable'], gradeF:['reliability unknown','betrouwbaarheid onbekend','fiabilité inconnue'],
 type_MEASURED:['a measured value','een gemeten waarde','une valeur mesurée'], type_OFFICIAL:['an official source','een officiële bron','une source officielle'], type_MEDIA:['a news report','een nieuwsbericht','un article de presse'],
 olPlain:['{lvl}. When world prices looked like this before, Belgian energy or food prices jumped within 3 months {a}. In normal times: {b}.',
  '{lvl}. Toen de wereldprijzen er eerder zo uitzagen, stegen de Belgische energie- of voedselprijzen binnen 3 maanden {a}. In normale tijden: {b}.',
  '{lvl}. Quand les prix mondiaux étaient à ce niveau, les prix belges de l’énergie ou de l’alimentation ont bondi dans les 3 mois {a}. En temps normal : {b}.'],
 olHalf:['about half the time','ongeveer de helft van de keren','environ une fois sur deux'],
 olN:['about {n} times in 10','ongeveer {n} keer op 10','environ {n} fois sur 10'], olOne:['about 1 time in 10','ongeveer 1 keer op 10','environ 1 fois sur 10'],
 olRare:['less than 1 time in 10','minder dan 1 keer op 10','moins d’une fois sur 10'],
 olRAISED:['Prices: raised','Prijzen: verhoogd','Prix : en hausse'], olNORMAL:['Prices: normal','Prijzen: normaal','Prix : normaux'], olHIGH:['Prices: high','Prijzen: hoog','Prix : élevés'],
 olRaw:['The measurement','De meting','La mesure'],
 kitAsk:['Answer 3 questions (people, animals, home) to see how many days you can last.','Beantwoord 3 vragen (mensen, dieren, woning) om te zien hoeveel dagen je het uithoudt.','Répondez à 3 questions (personnes, animaux, logement) pour voir combien de jours vous tenez.'],
 kitAskBtn:['Answer 3 questions','Beantwoord 3 vragen','Répondre à 3 questions'],
 kitAskTile:['Not set up yet','Nog niet ingesteld','Pas encore configuré'],
 whyName:['Only to greet you. It stays on this phone unless you share your plan.','Alleen om je te begroeten. Het blijft op deze telefoon, tenzij je je plan deelt.','Seulement pour vous saluer. Il reste sur ce téléphone, sauf si vous partagez votre plan.'],
 whyPeople:['Sets how much water and food the kit lists: about 3 litres of water per person per day.','Bepaalt hoeveel water en voedsel het pakket vermeldt: ongeveer 3 liter water per persoon per dag.','Détermine la quantité d’eau et de nourriture du kit : environ 3 litres d’eau par personne et par jour.'],
 whyNeeds:['Adds medicine, cold storage or backup power to the kit, only for what applies to you.','Voegt medicijnen, koeling of noodstroom toe aan het pakket, alleen wat voor jou geldt.','Ajoute médicaments, froid ou alimentation de secours au kit, seulement ce qui vous concerne.'],
 whyAnimals:['Adds water and food for each animal, by its weight.','Voegt water en voer toe voor elk dier, volgens zijn gewicht.','Ajoute eau et nourriture pour chaque animal, selon son poids.'],
 whyHouse:['Decides how you can cook and stay warm without power, and where the kit can be stored.','Bepaalt hoe je zonder stroom kunt koken en warm blijven, en waar het pakket kan staan.','Détermine comment cuisiner et rester au chaud sans électricité, et où ranger le kit.']
};
function plainText(){Object.assign(T,PLAIN_T)}

const DAY=864e5;
/* Rhythm of a measured series: monthly values arrive about a month after the month they describe. A value
   more than 62 days old has missed at least one update and is "old data". Other source types are not judged here. */
const OLD_AFTER_DAYS=62;
function isOld(s,now){if(s.old)return true;if(!/MEASURED/i.test(s.type||s.g||'')||!s.p)return false;
 const d=new Date(s.p.length===10?s.p+'T00:00Z':s.p);return !isNaN(d)&&((now||Date.now())-d)/DAY>OLD_AFTER_DAYS}
/* Level as a card shows it: old data never shows as Warning or Act now. Sentinel's own level is unchanged. */
const shownLv=(s,now)=>isOld(s,now)?0:s.lv;

/* Language of a free-text headline, from its link only (no model, no guess from words). '' = unknown. */
const NL_HOSTS=/(^|\.)(vrt\.be|hln\.be|nieuwsblad\.be|standaard\.be|demorgen\.be|gva\.be|hbvl\.be|tijd\.be|nos\.nl|ad\.nl|nu\.nl|telegraaf\.nl|volkskrant\.nl|nrc\.nl)$/;
const FR_HOSTS=/(^|\.)(lesoir\.be|rtbf\.be|lalibre\.be|dhnet\.be|lavenir\.net|7sur7\.be|sudinfo\.be|lecho\.be|lemonde\.fr|lefigaro\.fr|liberation\.fr|francetvinfo\.fr)$/;
function headLang(u){let h='',p='';try{const x=new URL(u);h=x.hostname.toLowerCase();p=x.pathname.toLowerCase()}catch(e){return ''}
 if(/^\/(nl|fr|de|en)\//.test(p))return p.slice(1,3);
 if(/\.(de|at)$/.test(h))return 'de';if(/\.nl$/.test(h)||NL_HOSTS.test(h))return 'nl';if(/\.fr$/.test(h)||FR_HOSTS.test(h))return 'fr';
 if(/\.(co\.uk|uk|com|org|int|eu)$/.test(h)&&!/msn\.com/.test(h))return '';return ''}
/* A free-text headline is one with no translation from the exporter (its nl/fr copy only swaps the prefix). */
const freeText=s=>/^News \(/.test(s.t||'');
function foreign(s){if(!freeText(s))return '';const l=headLang(s.u);return l&&l!==S.lang?l:''}

/* Cut a long title at the last whole word, never mid-word. */
function cutWords(x,n){x=String(x||'');if(x.length<=n)return x;const c=x.slice(0,n),i=c.lastIndexOf(' ');return (i>n*0.6?c.slice(0,i):c).replace(/[\s,;:–-]+$/,'')+'…'}

/* GDACS drought lines list up to 20 countries and arrive cut off: lead with whether Belgium is in it. */
function droughtLine(s){const m=/^GDACS (Green|Orange|Red)(?: \(incl\. Belgium\))?: Drought is on going in (.+?)(?: \(incl\. Belgium\))?$/.exec(s.t||'');if(!m)return '';
 const list=m[2].split(',').map(x=>x.trim()).filter(Boolean),c=t('col_'+m[1].toLowerCase());
 return /\bBelgium\b/.test(s.t)?t('drBe',{c}):t('drElse',{c,n:list.length+'+'})}

/* The headline as a card shows it. */
function plainTitle(s,sigT,fmt){const old=isOld(s);let x=droughtLine(s)||cutWords(sigT(s),150);
 if(old&&!/^(Old data|Oude gegevens|Données anciennes)/.test(x))x=(s.p?t('oldData',{d:fmt(s.p)}):t('oldPill'))+': '+x.replace(/\s*\(\d{4}-\d\d-\d\d\)/,'');return x}
/* Sentinel's place (27 Nov contract): home, neighbour, europe, world or ''. Within a level: home first, world last. */
const PLACES=['home','neighbour','europe','world'];
const okPlace=x=>PLACES.includes(x)?x:'';
const placeRank=s=>({home:0,neighbour:1,europe:2,'':2,world:3})[s.pl||'']
/* Local only (outline C): Sentinel's place home or neighbour, or, before that field arrives, a Belgian or Dutch news site. */
const isCyberNews=s=>/^(News|Nieuws|Actualité) \(cyber\)/.test(s.t||'')&&(s.pl?s.pl==='home'||s.pl==='neighbour':/\.(be|nl)$/.test((()=>{try{return new URL(s.u).hostname}catch(e){return ''}})()));

/* What a source grade means, for the details fold-out. */
function gradeText(s){const c=String(s.code||'').toUpperCase(),ty=String(s.type||'').toUpperCase(),out=[];
 if(/^[A-F][1-6]$/.test(c))out.push(t('grade',{c,m:t('grade'+c[0])}));if(T['type_'+ty])out.push(t('type_'+ty));return out.join(' · ')}

/* Sentinel's price outlook in plain words; the raw measurement stays in a fold-out. */
function ratioWords(a,b){if(!b)return '';const r=a/b,n=Math.round(r*10);return n<1?t('olRare'):n===1?t('olOne'):n===5?t('olHalf'):t('olN',{n})}
function outlookPlain(o){if(!o||!o.en)return null;const m=/^Prices: (RAISED|NORMAL|HIGH)\..*?in (\d+) of (\d+) months \(normal times: (\d+) of (\d+)\)/.exec(o.en);if(!m)return null;
 return t('olPlain',{lvl:t('ol'+m[1]),a:ratioWords(+m[2],+m[3]),b:ratioWords(+m[4],+m[5])})}

/* Before the household is set up, never show "0 days". S.ht is set by every Home answer; a tick also counts. */
const kitKnown=()=>!!(S.ht||Object.keys(S.ticks||{}).length);
