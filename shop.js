/* Shop: Ledger's Shop screen (incubator/ledger app/src/screens/shop.ts) merged into the Kit tab.
   Requested by the owner 2026-11-30: "i previously asked to have the shopping items tool merged with this app",
   then "Ledger's Shop screen". Ported as plain JS on Ovrin's own data; Ledger itself is not changed.
   Two modes, as in Ledger:
   - the list: kit items still missing up to this week plus anything you add, priced per store. A price comes from
     what you entered at this store, else at another store (named), else Ovrin's kit estimate (named). Lines with no
     price are counted and named, never silently left out of the total or the limit check.
   - in the shop: a running total, tap a list line to log it, type anything else with its price, undo a removal.
     "Done shopping" marks the logged kit items bought (synced to the family like any tick) and keeps the prices.
   Not merged from Ledger: receipt scan and import, promotions, budgets, the dashboard, voice parsing.
   1 Dec 2026 (buy.js, the Checklist merge): a shop price Ovrin checked is a fourth price source, after yours and
   before the kit estimate; winter kit and warmth items added from their pages are kept in S.shop.bk (offer ids).
   Stored in S.shop on this device only: payload() never reads it, so stores and prices are never shared.
   Loaded after kit.js and before app.js; uses the app's T, t(), tr(), esc(), S, save(), render(), $(), ITEMS helpers. */

const SHOP_T={
 shBtn:['Shop: your list, priced per store','Winkelen: je lijst, met prijzen per winkel','Courses : votre liste, avec les prix par magasin'],
 shTitle:['Shop','Winkelen','Courses'],
 shIntro:['What your kit still misses up to this week, plus anything you add. Prices are kept per store, on this phone only.','Wat je pakket tot deze week nog mist, plus wat je zelf toevoegt. Prijzen worden per winkel bewaard, alleen op deze telefoon.','Ce qui manque encore à votre kit jusqu’à cette semaine, plus ce que vous ajoutez. Les prix sont gardés par magasin, sur ce téléphone uniquement.'],
 shStore:['Store:','Winkel:','Magasin\u00a0:'],
 shChoose:['Choose a store','Kies een winkel','Choisir un magasin'],
 shStoreName:['Store name','Naam van de winkel','Nom du magasin'],
 shStorePh:['For example: corner shop','Bijvoorbeeld: buurtwinkel','Par exemple : épicerie du coin'],
 shAddBtn:['Add','Toevoegen','Ajouter'],
 shEst:['List estimate','Schatting van de lijst','Estimation de la liste'],
 shLine1:['1 line','1 regel','1 ligne'],shLineN:['{n} lines','{n} regels','{n} lignes'],
 shItem1:['1 item','1 artikel','1 article'],shItemN:['{n} items','{n} artikels','{n} articles'],
 shFromHere:['your price at {s}: {n}','jouw prijs bij {s}: {n}','votre prix chez {s} : {n}'],
 shFromOther:['another store: {n}','andere winkel: {n}','autre magasin : {n}'],
shFromChk:['shop price checked by Ovrin: {n}','winkelprijs nagekeken door Ovrin: {n}','prix en magasin vérifié par Ovrin : {n}'],
 shChkL:['checked at {s}','nagekeken bij {s}','vérifié chez {s}'],
 shFromEst:['estimated by Ovrin: {n}','geschat door Ovrin: {n}','estimé par Ovrin : {n}'],
 shNone:['{n} without a price, not in this total','{n} zonder prijs, niet in dit totaal','{n} sans prix, hors de ce total'],
 shAdd:['Add to the list','Op de lijst zetten','Ajouter à la liste'],
 shAddPh:['For example 2 candles','Bijvoorbeeld 2 kaarsen','Par exemple 2 bougies'],
 shAddPrice:['Add price','Prijs toevoegen','Ajouter un prix'],
 shPriceFor:['Price of {x} at {s}','Prijs van {x} bij {s}','Prix de {x} chez {s}'],
 shPriceOne:['Price for one','Prijs per stuk','Prix à l’unité'],
 shPriceLine:['Price for this line','Prijs voor deze regel','Prix pour cette ligne'],
 shSave:['Save','Bewaren','Enregistrer'],
 shCancelEdit:['Cancel','Annuleren','Annuler'],
 shRemove:['Remove {x}','{x} verwijderen','Retirer {x}'],
 shOtherL:['{s} price','prijs bij {s}','prix chez {s}'],
 shLimit:['Spend at most','Maximaal uitgeven','Dépenser au plus'],
 shLimitBtn:['Limit {e}','Limiet {e}','Limite {e}'],
 shNoLimit:['Set a limit','Limiet instellen','Fixer une limite'],
 shLimitD:['Leave empty for no limit. Lines with no price are named, so the check never looks safer than it is.','Laat leeg voor geen limiet. Regels zonder prijs worden genoemd, zodat de controle nooit veiliger lijkt dan ze is.','Laissez vide pour aucune limite. Les lignes sans prix sont nommées : le contrôle ne paraît jamais plus sûr qu’il ne l’est.'],
 shLeft:['{a} left of {b}','{a} over van {b}','{a} restant sur {b}'],
 shOver:['{a} over your limit of {b}','{a} boven je limiet van {b}','{a} au-delà de votre limite de {b}'],
 shBefore:[', before the lines without a price',', vóór de regels zonder prijs',', avant les lignes sans prix'],
 shAtLeast:['At least','Minstens','Au moins'],
 shStart:['Start shopping','Begin met winkelen','Commencer les courses'],
 shEmpty:['Nothing left to buy up to this week. Add anything else you need above.','Tot deze week niets meer te kopen. Zet hierboven wat je nog nodig hebt.','Plus rien à acheter jusqu’à cette semaine. Ajoutez ci-dessus ce qu’il vous faut.'],
 shPickFirst:['Choose a store first.','Kies eerst een winkel.','Choisissez d’abord un magasin.'],
 shTotal:['Total so far','Totaal tot nu','Total jusqu’ici'],
 shModePlan:['Planning','Plannen','Préparation'],
 shModeShop:['In the shop','In de winkel','En magasin'],
 shPriced:['{a} of {b} lines priced','{a} van {b} regels met prijs','{a} lignes sur {b} avec prix'],
 shTapLog:['Tap a line when it goes in your basket.','Tik op een regel als hij in je mand gaat.','Touchez une ligne quand elle va dans votre panier.'],
 shLogAria:['Log {x}','{x} noteren','Noter {x}'],
 shName:['Name','Naam','Nom'],
 shPrice:['Price','Prijs','Prix'],
 shQty:['Quantity','Aantal','Quantité'],
 shListLeft:['Your list · {n} left','Je lijst · nog {n}','Votre liste · encore {n}'],
 shNoPrice:['no price yet','nog geen prijs','pas encore de prix'],
 shCheck:['check price','prijs nakijken','prix à vérifier'],
 shTapEdit:['Tap to change','Tik om te wijzigen','Touchez pour modifier'],
 shNothing:['Nothing logged yet. Tap a line of your list, or type a name and a price.','Nog niets genoteerd. Tik op een regel van je lijst, of typ een naam en een prijs.','Rien de noté. Touchez une ligne de votre liste, ou tapez un nom et un prix.'],
 shDone:['Done shopping','Klaar met winkelen','Courses terminées'],
 shDoneD:['Kit items you logged are marked bought and the prices you checked are kept for {s}.','Pakketartikelen die je noteerde worden als gekocht aangevinkt en de prijzen die je nakeek worden bewaard voor {s}.','Les articles du kit notés sont marqués achetés et les prix vérifiés sont gardés pour {s}.'],
 shStop:['Stop without saving','Stoppen zonder bewaren','Arrêter sans enregistrer'],
 shStopQ:['Tap again to throw this trip away','Tik nog eens om deze rit weg te gooien','Touchez encore pour abandonner ces courses'],
 shRemoved:['Removed {x}.','{x} verwijderd.','{x} retiré.'],
 shUndo:['Undo','Ongedaan maken','Annuler'],
 shBadPrice:['That price was not read. Try 1,49 or 1.49.','Die prijs werd niet gelezen. Probeer 1,49 of 1.49.','Ce prix n’a pas été lu. Essayez 1,49 ou 1.49.'],
 shLogged:['{x} logged at {e}. Tap it to change.','{x} genoteerd aan {e}. Tik erop om te wijzigen.','{x} noté à {e}. Touchez-le pour modifier.'],
 shLast:['Last trip: {e} at {s}, {d}.','Laatste rit: {e} bij {s}, {d}.','Dernières courses : {e} chez {s}, {d}.'],
 shSaved:['Trip saved: {e}. Marked bought in your kit: {n}.','Rit bewaard: {e}. Als gekocht aangevinkt in je pakket: {n}.','Courses enregistrées : {e}. Marqués achetés dans votre kit : {n}.'],
 shLocal:['Stores and prices stay on this phone and are never shared with your family. Kit items you buy are ticked for everyone, as usual.','Winkels en prijzen blijven op deze telefoon en worden nooit met je familie gedeeld. Pakketartikelen die je koopt worden zoals altijd voor iedereen aangevinkt.','Magasins et prix restent sur ce téléphone et ne sont jamais partagés avec votre famille. Les articles du kit achetés sont cochés pour tous, comme d’habitude.']
};
function shopText(){Object.assign(T,SHOP_T)}

/* ---------- state (S.shop, checked on every read: it may come from an old or edited copy) ---------- */
const SH_MAX={st:20,ex:60,ln:150,h:5,c:10000000};        // c: at most €100,000 for one price, in cents
const shId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const shInt=(x,a,b)=>{x=Math.round(+x);return isFinite(x)&&x>=a&&x<=b?x:null};
const shStr=(x,n)=>String(x==null?'':x).replace(/\s+/g,' ').trim().slice(0,n);
function shopState(){const o=S.shop&&typeof S.shop==='object'?S.shop:{},ok=x=>x&&typeof x==='object';
 const st=(Array.isArray(o.st)?o.st:[]).filter(x=>ok(x)&&shStr(x.id,24)&&shStr(x.n,40)).slice(0,SH_MAX.st).map(x=>({id:shStr(x.id,24),n:shStr(x.n,40)}));
 const ids=new Set(st.map(x=>x.id)),px={};
 if(ok(o.px))for(const k of Object.keys(o.px).slice(0,500)){if(!/^[kxb]:[a-z0-9]{1,24}$/i.test(k)||!ok(o.px[k]))continue;
  for(const s in o.px[k]){const v=o.px[k][s];if(ids.has(s)&&Array.isArray(v)&&shInt(v[0],0,SH_MAX.c)!=null){(px[k]=px[k]||{})[s]=[shInt(v[0],0,SH_MAX.c),+v[1]||0]}}}
 const ex=(Array.isArray(o.ex)?o.ex:[]).filter(x=>ok(x)&&shStr(x.n,60)).slice(0,SH_MAX.ex).map(x=>({id:shStr(x.id,24)||shId(),n:shStr(x.n,60),q:shInt(x.q,1,99)||1}));
 let tr=null;if(ok(o.tr)&&ids.has(o.tr.sid))tr={sid:o.tr.sid,at:+o.tr.at||Date.now(),ln:(Array.isArray(o.tr.ln)?o.tr.ln:[]).filter(ok).slice(0,SH_MAX.ln).map(l=>({id:shStr(l.id,24)||shId(),k:/^[kxb]:[a-z0-9]{1,24}$/i.test(l.k||'')?l.k:'',n:shStr(l.n,60)||'?',q:shInt(l.q,1,99)||1,c:l.c==null?null:shInt(l.c,0,SH_MAX.c),dr:!!l.dr}))};
 const h=(Array.isArray(o.h)?o.h:[]).filter(ok).slice(0,SH_MAX.h).map(x=>({d:+x.d||0,s:shStr(x.s,40),c:shInt(x.c,0,SH_MAX.c*SH_MAX.ln)||0,n:shInt(x.n,0,SH_MAX.ln)||0}));
 const bk=(Array.isArray(o.bk)?o.bk:[]).filter((x,i,a)=>typeof x==='string'&&typeof OFFERS!=='undefined'&&OFFERS[x]&&a.indexOf(x)===i).slice(0,40);
 S.shop={st,cur:ids.has(o.cur)?o.cur:(st[0]?st[0].id:''),px,ex,lim:shInt(o.lim,0,SH_MAX.c)||0,tr,h,bk};return S.shop}

/* ---------- money: cents in, text out; text in, cents or null out ---------- */
const SH_LOC={en:'en-IE',nl:'nl-BE',fr:'fr-BE'};
function shEur(c){try{return new Intl.NumberFormat(SH_LOC[S.lang]||'en-IE',{style:'currency',currency:'EUR'}).format((c||0)/100)}catch(e){return '€'+((c||0)/100).toFixed(2)}}
function shCents(s){s=String(s==null?'':s).replace(/€|eur(o|os)?/gi,'').replace(/\s/g,'');if(!s)return null;
 if(!/^\d{1,6}([.,]\d{1,2})?$/.test(s))return null;const v=Math.round(parseFloat(s.replace(',','.'))*100);return v>=0&&v<=SH_MAX.c?v:null}
const shPl=(n,k)=>n===1?t(k+'1'):t(k+'N',{n});

/* ---------- the list: kit lines still open up to this week (bought or owned ones drop off), then your own ---------- */
function shLines(){const sh=S.shop,cw=curWeek(),out=[];
 for(const i of allItems())if(i.w<=cw&&!S.ticks[i.id]&&cost(i)>0)out.push({k:'k:'+i.id,n:tr(i.n),q:1,it:i});
 for(const b of sh.bk||[])if(OFFERS[b])out.push({k:'b:'+b,n:tr(OFFERS[b].n),q:1,bo:b});
 for(const x of sh.ex)out.push({k:'x:'+x.id,n:x.n,q:x.q,ex:x});
 return out}
/* A line's price at store sid: yours there, else the newest at another store, else Ovrin's kit estimate, else none.
   For your own lines the price is for one and the line costs price × quantity. */
function shPrice(l,sid){const p=S.shop.px[l.k]||{},m=l.ex?l.q:1;
 if(sid&&p[sid])return{c:p[sid][0]*m,kind:'own',at:p[sid][1]};
 const o=Object.keys(p).map(s=>[s,p[s]]).sort((a,b)=>b[1][1]-a[1][1])[0];
 if(o)return{c:o[1][0]*m,kind:'other',sid:o[0]};
 const ck=l.bo?{c:OFFERS[l.bo].c,s:OFFERS[l.bo].s}:l.it&&typeof bItemPrice==='function'?bItemPrice(l.it.id):null;
 if(ck)return{c:ck.c,kind:'chk',shop:ck.s};
 if(l.it)return{c:cost(l.it)*100,kind:'est'};
 return{c:null,kind:'none'}}
function shEstimate(lines,sid){const e={c:0,own:0,other:0,chk:0,est:0,none:0};
 for(const l of lines){const p=shPrice(l,sid);e[p.kind]++;if(p.c!=null)e.c+=p.c}return e}
const shStoreN=id=>{const s=S.shop.st.find(x=>x.id===id);return s?s.n:''};

/* ---------- views ---------- */
let SHPICK=false,SHPRICE='',SHLIM=false,SHEDIT='',SHMSG='',SHUNDO=null,SHSTOP=0;
function shLimitLine(total,none){const L=S.shop.lim;if(!L)return '';const over=total>L;
 return `<div class="shbar${over?' over':''}" aria-hidden="true"><i style="width:${Math.round(Math.min(1,total/L)*100)}%"></i></div>
  <p class="shsub">${over?`${none?t('shAtLeast')+' ':''}${t('shOver',{a:shEur(total-L),b:shEur(L)})}`:`${t('shLeft',{a:shEur(L-total),b:shEur(L)})}${none?t('shBefore'):''}`}</p>`}
function shStorePicker(){const sh=S.shop;
 return `<div class="card shpick" id="shpick"><span class="lbl" id="shst-l">${t('shChoose')}</span>
  <div role="radiogroup" aria-labelledby="shst-l">${sh.st.map(s=>`<button class="shopt" role="radio" aria-checked="${s.id===sh.cur}" data-shst="${esc(s.id)}" id="shst-${esc(s.id)}">${esc(s.n)}</button>`).join('')}</div>
  ${sh.st.length<SH_MAX.st?`<form class="shform" data-shf="store"><label for="sh-sn">${t('shStoreName')}</label><div class="shrow"><input type="text" id="sh-sn" maxlength="40" autocomplete="off" placeholder="${esc(t('shStorePh'))}" required><button class="btn" type="submit">${t('shAddBtn')}</button></div></form>`:''}</div>`}
function shPriceForm(l,sid){const p=S.shop.px[l.k]||{},v=p[sid]?(p[sid][0]/100).toFixed(2).replace('.',S.lang==='en'?'.':','):'';
 return `<form class="shform" data-shf="price" data-k="${esc(l.k)}"><label for="sh-pv">${t('shPriceFor',{x:esc(l.n),s:esc(shStoreN(sid))})} · ${t(l.ex?'shPriceOne':'shPriceLine')}</label>
  <div class="shrow"><input type="text" id="sh-pv" inputmode="decimal" autocomplete="off" placeholder="1,29" value="${esc(v)}" required><button class="btn primary" type="submit">${t('shSave')}</button><button class="btn" type="button" data-shpx="">${t('shCancelEdit')}</button></div></form>`}
function shPlanRow(l,sid){const p=shPrice(l,sid);
 const tag=p.kind==='other'?t('shOtherL',{s:esc(shStoreN(p.sid))}):p.kind==='chk'?t('shChkL',{s:esc(p.shop)}):'';
 const right=p.c!=null?`<button class="linkbtn shpr" data-shpx="${esc(l.k)}" aria-label="${esc(t('shPriceFor',{x:l.n,s:shStoreN(sid)||'?'}))}">${shEur(p.c)}</button>`
  :`<button class="btn shaddp" data-shpx="${esc(l.k)}" aria-label="${esc(t('shPriceFor',{x:l.n,s:shStoreN(sid)||'?'}))}">${t('shAddPrice')}</button>`;
 return `<div class="item shline"><div class="row between" style="align-items:flex-start;flex-wrap:nowrap;gap:8px"><span class="nm">${esc(l.n)}${l.q>1?` <span class="price">${l.q}×</span>`:''}</span>${right}</div>
  ${l.it?deName(l.it):l.bo&&S.de?`<span class="de" lang="de">DE · ${esc(OFFERS[l.bo].de)}</span>`:''}${tag?`<span><span class="shtag">${tag}</span></span>`:''}
  ${SHPRICE===l.k&&sid?shPriceForm(l,sid):''}
  ${l.bo?`<div><button class="linkbtn" data-shrb="${esc(l.bo)}" aria-label="${esc(t('shRemove',{x:l.n}))}">${esc(t('shRemove',{x:''}).trim())}</button></div>`:''}
  ${l.ex?`<div><button class="linkbtn" data-shrm="${esc(l.ex.id)}" aria-label="${esc(t('shRemove',{x:l.n}))}">${esc(t('shRemove',{x:''}).trim())}</button></div>`:''}</div>`}
function shPlan(){const sh=S.shop,sid=sh.cur,lines=shLines(),e=shEstimate(lines,sid),sn=shStoreN(sid);
 const parts=[e.own?t('shFromHere',{n:e.own,s:esc(sn)}):'',e.other?t('shFromOther',{n:e.other}):'',e.chk?t('shFromChk',{n:e.chk}):'',e.est?t('shFromEst',{n:e.est}):''].filter(Boolean).join(' · ');
 const last=sh.h[0];
 return `<div class="shhero"><div class="row between"><button class="kchip shchip" data-shpick="1" id="sh-store" aria-expanded="${SHPICK}">${t('shStore')} ${sn?esc(sn):t('shChoose')}</button><span class="price">${shPl(lines.length,'shLine')}</span></div>
   <span class="lbl">${t('shModePlan')} · ${t('shEst')}</span><b class="shtotal">${shEur(e.c)}</b><p class="shsub"><b>${t('shPriced',{a:lines.length-e.none,b:lines.length})}</b></p>
   ${e.none?`<p class="shwarn">${t('shNone',{n:e.none})}</p>`:''}${parts?`<p class="shsub">${parts}</p>`:''}
   ${shLimitLine(e.c,e.none)}<button class="btn primary kwide" data-shstart="1" id="sh-start">${t('shStart')}</button></div>
  ${SHPICK||!sid?shStorePicker():''}
  <form class="shform" data-shf="add"><label for="sh-add">${t('shAdd')}</label><div class="shrow"><input type="text" id="sh-add" maxlength="60" autocomplete="off" placeholder="${esc(t('shAddPh'))}" enterkeyhint="done"><button class="btn" type="submit">${t('shAddBtn')}</button></div></form>
  <div class="card">${lines.length?[...lines].sort((a,b)=>(shPrice(b,sid).c==null)-(shPrice(a,sid).c==null)).map(l=>shPlanRow(l,sid)).join(''):`<p class="muted">${t('shEmpty')}</p>`}</div>
  <div class="stack" style="gap:8px">
   ${SHLIM?`<form class="shform" data-shf="limit"><label for="sh-lim">${t('shLimit')}</label><p class="muted" style="font-size:14px;margin:0">${t('shLimitD')}</p><div class="shrow"><input type="text" id="sh-lim" inputmode="decimal" autocomplete="off" placeholder="25,00" value="${sh.lim?esc((sh.lim/100).toFixed(2).replace('.',S.lang==='en'?'.':',')):''}"><button class="btn primary" type="submit">${t('shSave')}</button></div></form>`
    :`<button class="btn kwide" data-shlim="1" id="sh-limbtn">${sh.lim?t('shLimitBtn',{e:shEur(sh.lim)}):t('shNoLimit')}</button>`}</div>
  ${SHMSG?`<p class="shmsg" role="status">${SHMSG}</p>`:'<p class="shmsg" role="status"></p>'}
  ${last?`<p class="muted" style="font-size:14px">${t('shLast',{e:shEur(last.c),s:esc(last.s),d:new Date(last.d).toLocaleDateString(S.lang,{day:'numeric',month:'short'})})}</p>`:''}
  <p class="muted" style="font-size:14px">${t('shLocal')}</p>`}

function shTrip(){const sh=S.shop,tp=sh.tr,sn=shStoreN(tp.sid),total=tp.ln.reduce((s,l)=>s+(l.c||0),0);
 const logged=new Set(tp.ln.map(l=>l.k).filter(Boolean)),open=shLines().filter(l=>!logged.has(l.k));
 const row=l=>SHEDIT===l.id?`<form class="shform" data-shf="edit" data-id="${esc(l.id)}"><div class="shrow"><input type="text" id="sh-en" aria-label="${t('shName')}" maxlength="60" value="${esc(l.n)}"><input type="text" id="sh-ep" class="shnum" inputmode="decimal" aria-label="${t('shPrice')}" value="${l.c!=null?esc((l.c/100).toFixed(2).replace('.',S.lang==='en'?'.':',')):''}"></div>
   <div class="shrow"><label for="sh-eq">${t('shQty')}</label><input type="text" id="sh-eq" class="shnum" inputmode="numeric" value="${l.q}"></div>
   <div class="row"><button class="btn" type="button" data-shdel="${esc(l.id)}">${esc(t('shRemove',{x:''}).trim())}</button><button class="btn primary" type="submit">${t('shSave')}</button></div></form>`
  :`<button class="shlog${l.dr?' draft':''}" data-shed="${esc(l.id)}" id="shl-${esc(l.id)}" aria-label="${esc(l.n)}, ${l.c!=null?shEur(l.c):'?'}. ${t('shTapEdit')}"><span>${esc(l.n)}${l.q>1?` <span class="price">${l.q}×</span>`:''}${l.dr?` <span class="shtag">${t('shCheck')}</span>`:''}</span><span class="price">${l.c!=null?shEur(l.c):'?'}</span></button>`;
 return `<div class="shhero"><div class="row between"><span class="shsub">${t('shStore')} <b>${esc(sn)}</b></span><span class="price">${shPl(tp.ln.length,'shItem')}</span></div>
   <span class="lbl">${t('shModeShop')} · ${t('shTotal')}</span><b class="shtotal" aria-live="polite">${shEur(total)}</b>${shLimitLine(total,0)}</div>
  <form class="shform" data-shf="log"><div class="shrow"><input type="text" id="sh-ln" maxlength="60" autocomplete="off" aria-label="${t('shName')}" placeholder="${esc(t('shName'))}"><input type="text" id="sh-lp" class="shnum" inputmode="decimal" autocomplete="off" aria-label="${t('shPrice')}" placeholder="${esc(t('shPrice'))} €"><button class="btn primary" type="submit">${t('shAddBtn')}</button></div></form>
  ${SHMSG?`<p class="shmsg" role="status">${SHMSG}${SHUNDO?` <button class="linkbtn" data-shundo="1" id="sh-undo">${t('shUndo')}</button>`:''}</p>`:'<p class="shmsg" role="status"></p>'}
  ${open.length?`<div class="card"><span class="lbl">${t('shListLeft',{n:open.length})}</span><p class="shsub">${t('shTapLog')}</p>${open.map(l=>{const p=shPrice(l,tp.sid);return `<button class="shlog" data-shtap="${esc(l.k)}" aria-label="${esc(t('shLogAria',{x:l.n}))}"><span><span class="shplus" aria-hidden="true">+</span> ${esc(l.n)}${l.q>1?` <span class="price">${l.q}×</span>`:''}</span><span class="price">${p.c!=null?shEur(p.c):t('shNoPrice')}</span></button>`}).join('')}</div>`:''}
  <div class="card">${tp.ln.length?tp.ln.map(row).join(''):`<p class="muted">${t('shNothing')}</p>`}</div>
  <div class="stack" style="gap:8px"><p class="muted" style="font-size:14px">${t('shDoneD',{s:esc(sn)})}</p><button class="btn primary kwide" data-shdone="1" id="sh-done">${t('shDone')}</button>
   <button class="linkbtn" data-shstop="1" id="sh-stop">${Date.now()-SHSTOP<4000?t('shStopQ'):t('shStop')}</button></div>`}

function shopView(){shopState();
 return `<button class="linkbtn kback" data-kv="home" id="kback">${t('kBack')}</button><h2>${t('shTitle')}</h2>
  ${S.shop.tr?'':`<p class="muted">${t('shIntro')}</p>`}${S.shop.tr?shTrip():shPlan()}`}

/* ---------- actions (pure where possible, so the tests can call them) ---------- */
function shAddStore(name){const sh=shopState(),n=shStr(name,40);if(!n||sh.st.length>=SH_MAX.st)return null;
 const ex=sh.st.find(s=>s.n.toLowerCase()===n.toLowerCase());const s=ex||{id:shId(),n};if(!ex)sh.st.push(s);sh.cur=s.id;return s}
function shAddExtra(text){const sh=shopState();let s=shStr(text,60),q=1;const m=s.match(/^(\d{1,2})\s*[x×]?\s+(.+)$/i);if(m){q=Math.max(1,+m[1]);s=m[2]}
 if(!s||sh.ex.length>=SH_MAX.ex)return null;const x={id:shId(),n:s,q};sh.ex.push(x);return x}
function shSetPrice(k,sid,cents){const sh=shopState();if(!sh.st.some(s=>s.id===sid)||cents==null)return false;(sh.px[k]=sh.px[k]||{})[sid]=[cents,Date.now()];return true}
function shStartTrip(){const sh=shopState();if(!sh.cur)return false;sh.tr={sid:sh.cur,at:Date.now(),ln:[]};return true}
function shTap(k){const sh=shopState(),tp=sh.tr;if(!tp)return null;const l=shLines().find(x=>x.k===k);if(!l||tp.ln.some(x=>x.k===k))return null;
 const p=shPrice(l,tp.sid);const r={id:shId(),k,n:l.n,q:l.q,c:p.c,dr:p.kind!=='own'};tp.ln.unshift(r);return r}
function shLog(name,priceText){const sh=shopState(),tp=sh.tr;if(!tp)return {err:'trip'};const c=shCents(priceText),n=shStr(name,60);
 if(!n&&c==null)return {err:'empty'};if(String(priceText||'').trim()&&c==null)return {err:'price'};
 const l=shLines().find(x=>n&&x.n.toLowerCase()===n.toLowerCase()&&!tp.ln.some(y=>y.k===x.k));
 const r={id:shId(),k:l?l.k:'',n:n||'?',q:l?l.q:1,c,dr:c==null};tp.ln.unshift(r);return r}
function shEditLine(id,name,priceText,qty){const tp=shopState().tr;const l=tp&&tp.ln.find(x=>x.id===id);if(!l)return false;
 const c=shCents(priceText);if(String(priceText||'').trim()&&c==null)return false;l.n=shStr(name,60)||l.n;l.c=c;l.q=shInt(qty,1,99)||l.q;l.dr=c==null;return true}
function shRemoveLine(id){const tp=shopState().tr;if(!tp)return null;const i=tp.ln.findIndex(x=>x.id===id);if(i<0)return null;const[l]=tp.ln.splice(i,1);return{l,i}}
function shRestore(u){const tp=shopState().tr;if(!tp||!u)return false;tp.ln.splice(Math.min(u.i,tp.ln.length),0,u.l);return true}
/* Done: logged kit items become "bought" (with a fresh tick time, so family devices take it), checked prices are kept
   for this store, your own lines that were bought leave the list, and the trip joins the last-five history. */
function shFinish(){const sh=shopState(),tp=sh.tr;if(!tp)return null;let kit=0;const now=Date.now();
 for(const l of tp.ln){if(l.k.startsWith('k:')){const id=l.k.slice(2);if(ITEMS.some(i=>i.id===id)&&S.ticks[id]!=='b'){S.ticks[id]='b';S.tt[id]=now;kit++}}
  if(l.k&&l.c!=null&&!l.dr){const one=l.k.startsWith('x:')?Math.round(l.c/l.q):l.c;(sh.px[l.k]=sh.px[l.k]||{})[tp.sid]=[one,now]}
  if(l.k.startsWith('x:'))sh.ex=sh.ex.filter(x=>'x:'+x.id!==l.k);
  if(l.k.startsWith('b:'))sh.bk=sh.bk.filter(b=>'b:'+b!==l.k)}
 const total=tp.ln.reduce((s,l)=>s+(l.c||0),0);sh.h.unshift({d:now,s:shStoreN(tp.sid),c:total,n:tp.ln.length});sh.h=sh.h.slice(0,SH_MAX.h);sh.tr=null;
 return{total,kit}}

/* ---------- events (called from the app's click and submit handlers; return true when handled) ---------- */
const shFocus=id=>{const f=$(id);if(f)f.focus()};
/* A refused price keeps what was typed: only the status line changes, the form is not redrawn. */
const shSay=id=>{const m=document.querySelector('.shmsg');if(m)m.textContent=t('shBadPrice');const f=$(id);if(f){f.setAttribute('aria-invalid','true');f.focus();if(f.select)f.select()}};
function shopClick(b,d){if(KV!=='shop')return false;shopState();const sh=S.shop;
 if(d.shpick){SHPICK=!SHPICK;render(true);shFocus(SHPICK?'sh-sn':'sh-store');return true}
 if(d.shst!==undefined){sh.cur=d.shst;SHPICK=false;save();render();shFocus('sh-store');return true}
 if(d.shpx!==undefined){if(d.shpx&&!sh.cur){SHMSG=t('shPickFirst');SHPICK=true;render();shFocus('sh-sn');return true}SHPRICE=SHPRICE===d.shpx?'':d.shpx;render(true);shFocus(SHPRICE?'sh-pv':'sh-add');return true}
 if(d.shrm){sh.ex=sh.ex.filter(x=>x.id!==d.shrm);save();render();shFocus('sh-add');return true}
 if(d.shrb){sh.bk=sh.bk.filter(x=>x!==d.shrb);save();render();shFocus('sh-add');return true}
 if(d.shlim){SHLIM=true;render();shFocus('sh-lim');return true}
 if(d.shstart){if(!shStartTrip()){SHMSG=t('shPickFirst');SHPICK=true;render();shFocus('sh-sn');return true}SHMSG='';SHUNDO=null;save();render();window.scrollTo(0,0);shFocus('sh-ln');return true}
 if(d.shtap){const r=shTap(d.shtap);if(r){if(r.c==null){SHEDIT=r.id}SHMSG=r.c!=null?esc(t('shLogged',{x:r.n,e:shEur(r.c)})):'';SHUNDO=null;save();render();shFocus(r.c==null?'sh-ep':'sh-ln')}return true}
 if(d.shed){SHEDIT=d.shed;render();shFocus('sh-ep');return true}
 if(d.shdel){const u=shRemoveLine(d.shdel);SHEDIT='';if(u){SHUNDO=u;SHMSG=esc(t('shRemoved',{x:u.l.n}))}save();render();shFocus(u?'sh-undo':'sh-ln');return true}
 if(d.shundo){shRestore(SHUNDO);SHUNDO=null;SHMSG='';save();render();shFocus('sh-ln');return true}
 if(d.shdone){const r=shFinish();SHMSG=r?esc(t('shSaved',{e:shEur(r.total),n:r.kit})):'';SHUNDO=null;SHEDIT='';save();render();window.scrollTo(0,0);shFocus('sh-start');return true}
 if(d.shstop){if(Date.now()-SHSTOP<4000){sh.tr=null;SHSTOP=0;SHMSG='';SHUNDO=null;SHEDIT='';save();render();shFocus('sh-start')}else{SHSTOP=Date.now();b.textContent=t('shStopQ')}return true}
 return false}
document.addEventListener('submit',e=>{const f=e.target;if(!f||!f.dataset||!f.dataset.shf)return;e.preventDefault();shopState();const sh=S.shop,v=id=>{const x=$(id);return x?x.value:''};
 const k=f.dataset.shf;
 if(k==='store'){if(shAddStore(v('sh-sn'))){SHPICK=false;SHMSG='';save();render();shFocus('sh-store')}return}
 if(k==='add'){if(shAddExtra(v('sh-add'))){SHMSG='';save();render();shFocus('sh-add')}return}
 if(k==='price'){const c=shCents(v('sh-pv'));if(c==null){shSay('sh-pv');return}shSetPrice(f.dataset.k,sh.cur,c);SHPRICE='';SHMSG='';save();render();shFocus('sh-add');return}
 if(k==='limit'){const raw=v('sh-lim').trim(),c=raw?shCents(raw):0;if(c==null){shSay('sh-lim');return}sh.lim=c;SHLIM=false;SHMSG='';save();render();shFocus('sh-limbtn');return}
 if(k==='log'){const r=shLog(v('sh-ln'),v('sh-lp'));if(r.err==='price'){shSay('sh-lp');return}if(r.err)return;
  SHUNDO=null;SHMSG=r.c!=null?esc(t('shLogged',{x:r.n,e:shEur(r.c)})):'';if(r.c==null)SHEDIT=r.id;save();render();shFocus(r.c==null?'sh-ep':'sh-ln');return}
 if(k==='edit'){if(!shEditLine(f.dataset.id,v('sh-en'),v('sh-ep'),v('sh-eq'))){shSay('sh-ep');return}SHEDIT='';SHMSG='';save();render();shFocus('sh-ln');return}
});
