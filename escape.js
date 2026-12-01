/* Ovrin Sentinel: the escape map. Plans ways out from where you are, on this device.

   Why it is built this way
   - The map data (motorways, main roads, towns, outlines) ships with the app in escape-data.js, so the map and the
     routing work with no network at all. Nothing depends on a map vendor.
   - Routes are worked out here (Dijkstra over the bundled road graph). The position is never sent anywhere and the
     live position is never stored; only a position you set by hand is kept, in this browser.
   - Street detail from openstreetmap.org is an opt-in extra with a second tile host as fallback. If neither answers
     (the Claude artifact frame blocks them), the built-in map simply stays on.
   - If the browser refuses the location (the artifact frame does), you tap the map or pick your town instead.

   Public surface: OvrinEscape.html(lang) returns the page section, OvrinEscape.attach(lang) wires it after render. */
(function(){
'use strict';
const LANGS=['en','nl','fr'];
const TX={
 title:['Ways out','Vluchtroutes','Itinéraires de sortie'],
 intro:['Routes out of the area from where you are, worked out on this device. The map is built in and works without internet.','Routes weg uit het gebied vanaf waar je bent, berekend op dit toestel. De kaart zit in de app en werkt zonder internet.','Des itinéraires pour quitter la zone depuis votre position, calculés sur cet appareil. La carte est intégrée et fonctionne sans internet.'],
 locNone:['Where are you? Use your location, or tap the map.','Waar ben je? Gebruik je locatie of tik op de kaart.','Où êtes-vous ? Utilisez votre position ou touchez la carte.'],
 useLoc:['Use my location','Gebruik mijn locatie','Utiliser ma position'],
 stopLoc:['Stop following','Stop met volgen','Arrêter le suivi'],
 locWait:['Looking for your position…','Je positie wordt gezocht…','Recherche de votre position…'],
 locLive:['Live location, accurate to {m} m. Not stored, not sent.','Live locatie, nauwkeurig tot {m} m. Niet bewaard, niet verzonden.','Position en direct, précise à {m} m. Ni enregistrée, ni envoyée.'],
 locManual:['Position set by hand.','Positie met de hand ingesteld.','Position définie à la main.'],
 locDenied:['This view cannot read your location. Tap the map where you are, or choose your town.','Deze weergave kan je locatie niet lezen. Tik op de kaart waar je bent, of kies je gemeente.','Cette vue ne peut pas lire votre position. Touchez la carte là où vous êtes, ou choisissez votre commune.'],
 town:['My town','Mijn gemeente','Ma commune'], chooseTown:['Choose a town','Kies een gemeente','Choisir une commune'],
 tapHere:['I am here','Ik ben hier','Je suis ici'], tapGo:['Go here','Ga hierheen','Aller ici'], tapAvoid:['Avoid this area','Mijd dit gebied','Éviter cette zone'], close:['Close','Sluiten','Fermer'],
 tapInfo:['{km} km from you, bearing {b}° {c}','{km} km van jou, richting {b}° {c}','À {km} km de vous, cap {b}° {c}'],
 tapPoint:['Point on the map','Punt op de kaart','Point sur la carte'],
 exits:['Ways out from here','Wegen naar buiten vanaf hier','Sorties depuis ici'],
 exitsHint:['Driving time in normal traffic. In an evacuation, expect much longer.','Rijtijd bij normaal verkeer. Reken bij een evacuatie op veel langer.','Temps de trajet en circulation normale. En cas d’évacuation, comptez bien plus.'],
 noPos:['Set your position to see routes.','Stel je positie in om routes te zien.','Indiquez votre position pour voir les itinéraires.'],
 routeTo:['Route to {n}','Route naar {n}','Itinéraire vers {n}'],
 alt:[['Fastest','Second option','Third option'],['Snelste','Tweede optie','Derde optie'],['Le plus rapide','Deuxième option','Troisième option']],
 via:['via {r}','via {r}','via {r}'],
 leg:['The first {a} km and the last {b} km are on local roads that are not on this map: follow the signs.','De eerste {a} km en de laatste {b} km lopen over lokale wegen die niet op deze kaart staan: volg de borden.','Au départ ({a} km) et à l’arrivée ({b} km), le trajet passe par des routes locales absentes de cette carte : suivez les panneaux.'],
 straight:['Straight line: {km} km, bearing {b}° {c}. Use it with a compass if roads are closed.','Rechte lijn: {km} km, richting {b}° {c}. Gebruik dit met een kompas als wegen dicht zijn.','Ligne droite : {km} km, cap {b}° {c}. À utiliser avec une boussole si les routes sont fermées.'],
 avoidN:['Areas avoided: {n} (each {r} km wide)','Gemeden gebieden: {n} (elk {r} km breed)','Zones évitées : {n} ({r} km de large chacune)'],
 clearAvoid:['Remove avoided areas','Gemeden gebieden wissen','Supprimer les zones évitées'],
 noRoute:['No road route found on this map. Use the straight-line bearing.','Geen wegroute gevonden op deze kaart. Gebruik de richting in rechte lijn.','Aucun itinéraire routier trouvé sur cette carte. Utilisez le cap en ligne droite.'],
 outside:['You are outside the area this map covers: the Benelux and the nearby parts of France and Germany.','Je bent buiten het gebied van deze kaart: de Benelux en de aangrenzende delen van Frankrijk en Duitsland.','Vous êtes hors de la zone couverte par cette carte : le Benelux et les régions voisines de France et d’Allemagne.'],
 layers:['Map and privacy','Kaart en privacy','Carte et vie privée'],
 priv:['Your position stays on this device. Routes are worked out here and nothing is sent. The built-in map holds motorways and main roads, so it works in a blackout.','Je positie blijft op dit toestel. Routes worden hier berekend en er wordt niets verzonden. De ingebouwde kaart bevat snelwegen en hoofdwegen en werkt dus ook bij een stroompanne.','Votre position reste sur cet appareil. Les itinéraires sont calculés ici et rien n’est envoyé. La carte intégrée contient autoroutes et routes principales : elle fonctionne donc pendant une panne.'],
 tiles:['Show street detail (online)','Toon straatdetail (online)','Afficher le détail des rues (en ligne)'],
 tilesNote:['Loads map images from openstreetmap.org for the area on screen, so that server sees which area you look at. Off unless you turn it on.','Laadt kaartbeelden van openstreetmap.org voor het gebied op het scherm; die server ziet dus welk gebied je bekijkt. Uit tot je het aanzet.','Charge des images de carte depuis openstreetmap.org pour la zone affichée ; ce serveur voit donc la zone consultée. Désactivé tant que vous ne l’activez pas.'],
 tilesFail:['Street detail is not reachable here. The built-in map stays on.','Straatdetail is hier niet bereikbaar. De ingebouwde kaart blijft aan.','Le détail des rues est inaccessible ici. La carte intégrée reste active.'],
 tilesOff:['Street-level map images cannot load on this page, so that switch is not offered here. Routes use the built-in road map, which works offline.','Kaartbeelden op straatniveau kunnen op deze pagina niet laden; die schakelaar wordt hier dus niet aangeboden. Routes gebruiken de ingebouwde wegenkaart, die offline werkt.','Les images de carte au niveau des rues ne peuvent pas se charger sur cette page ; ce réglage n’y est donc pas proposé. Les itinéraires utilisent la carte routière intégrée, qui fonctionne hors ligne.'],
 nucIn:['You are {km} km from the {n} nuclear site: inside its {z} km planning zone.','Je bent {km} km van de nucleaire site {n}: binnen de planningszone van {z} km.','Vous êtes à {km} km du site nucléaire de {n} : dans sa zone de planification de {z} km.'],
 nucOut:['Nearest nuclear site: {n}, {km} km away. Its planning zone is {z} km.','Dichtste nucleaire site: {n}, op {km} km. De planningszone is {z} km.','Site nucléaire le plus proche : {n}, à {km} km. Sa zone de planification est de {z} km.'],
 zoomIn:['Zoom in','Inzoomen','Zoomer'], zoomOut:['Zoom out','Uitzoomen','Dézoomer'], centre:['Centre on me','Centreer op mij','Centrer sur moi'],
 mapLabel:['Map of main roads and ways out. Use the list below for the same routes as text.','Kaart van hoofdwegen en vluchtroutes. De lijst hieronder geeft dezelfde routes als tekst.','Carte des routes principales et des sorties. La liste ci-dessous donne les mêmes itinéraires en texte.'],
 hm:['{h} h {m} min','{h} u {m} min','{h} h {m} min'], min:['{m} min','{m} min','{m} min'],
 loading:['Loading the map…','De kaart wordt geladen…','Chargement de la carte…'],
 loadFail:['The map data did not load. The straight-line bearing still works.','De kaartdata is niet geladen. De richting in rechte lijn werkt nog.','Les données de la carte n’ont pas été chargées. Le cap en ligne droite fonctionne toujours.'],
 credit:['Roads and towns © OpenStreetMap contributors. Outlines: Natural Earth.','Wegen en gemeenten © OpenStreetMap-bijdragers. Contouren: Natural Earth.','Routes et communes © contributeurs OpenStreetMap. Contours : Natural Earth.'],
 me:['You','Jij','Vous'],
 places:['Your places','Jouw plekken','Vos lieux'],
 placesHint:['Tap a spot on the map, then choose what it is. Kept on this device only.','Tik op een plek op de kaart en kies wat het is. Alleen op dit toestel bewaard.','Touchez un endroit sur la carte, puis choisissez ce que c’est. Conservé sur cet appareil uniquement.'],
 pm1:['Meeting point 1','Verzamelpunt 1','Point de rendez-vous 1'], pm2:['Meeting point 2','Verzamelpunt 2','Point de rendez-vous 2'], phost:['Host','Opvang','Hébergement'],
 pm1d:['near home','dicht bij huis','près de chez vous'], pm2d:['outside the neighbourhood','buiten de buurt','hors du quartier'], phostd:['outside the area','buiten de buurt','hors de la zone'],
 notSet:['Not on the map yet.','Nog niet op de kaart.','Pas encore sur la carte.'],
 walk:['{km} km in a straight line, {c}. On foot about {t} (estimate).','{km} km in rechte lijn, {c}. Te voet ongeveer {t} (schatting).','{km} km à vol d’oiseau, {c}. À pied environ {t} (estimation).'],
 save:['Save as','Bewaar als','Enregistrer comme'],
 farWalk:['{km} km in a straight line, {c}: too far to walk.','{km} km in rechte lijn, {c}: te ver om te stappen.','{km} km à vol d’oiseau, {c} : trop loin à pied.'],
 byCar:['Car route','Route met de auto','Itinéraire en voiture'], clearPlace:['Remove','Wissen','Retirer'],
 services:['Help nearby (offline)','Hulp in de buurt (offline)','Aide à proximité (hors ligne)'],
 svch:['Hospital with emergency department','Ziekenhuis met spoeddienst','Hôpital avec urgences'], svcp:['Pharmacy','Apotheek','Pharmacie'],
 svcpo:['Police','Politie','Police'], svcf:['Fire station','Brandweer','Pompiers'],
 svcNear:['{km} km, {c}','{km} km, {c}','{km} km, {c}'],
 svcNone:['Set your position to see the nearest ones.','Stel je positie in om de dichtste te zien.','Indiquez votre position pour voir les plus proches.'],
 svcMissing:['The list of hospitals, pharmacies, police and fire stations is not in this copy of the app.','De lijst met ziekenhuizen, apotheken, politie en brandweer zit niet in deze versie van de app.','La liste des hôpitaux, pharmacies, police et pompiers n’est pas dans cette version de l’application.'],
 svcSrc:['From OpenStreetMap, {d}. Places can close or move: in an emergency call 112.','Uit OpenStreetMap, {d}. Plekken kunnen sluiten of verhuizen: bel in nood 112.','Depuis OpenStreetMap, {d}. Des lieux peuvent fermer ou déménager : en cas d’urgence, appelez le 112.'],
 svcZoom:['They appear when you zoom in close.','Ze verschijnen als je ver inzoomt.','Ils apparaissent quand vous zoomez de près.'],
 svcShow:['Show them on the map','Toon ze op de kaart','Les afficher sur la carte'],
};
const COMP=[['N','NE','E','SE','S','SW','W','NW'],['N','NO','O','ZO','Z','ZW','W','NW'],['N','NE','E','SE','S','SO','O','NO']];
/* Ways out: one city per direction and border. [name, country, lat, lon] */
const EXITS=[['Breda','NL',51.589,4.775],['Rotterdam','NL',51.9225,4.4792],['Eindhoven','NL',51.4416,5.4697],['Maastricht','NL',50.8514,5.691],
 ['Aachen','DE',50.7753,6.0839],['Köln','DE',50.9375,6.9603],['Luxembourg','LU',49.6116,6.1319],['Namur','BE',50.4669,4.8675],
 ['Lille','FR',50.6292,3.0573],['Oostende','BE',51.23,2.92],['Antwerpen','BE',51.2194,4.4025],['Bruxelles','BE',50.8467,4.3525]];
/* Nuclear sites with a Belgian emergency planning zone, and its radius in km. Source: the official zone map on
   nucleairrisico.be/nl/nucleaire-noodplanningszones (National Crisis Centre), read 2026-11-24. The page gives no figures
   in text; the radii are measured from that map against the Doel-Mol distance: 20 km, and 10 km for Fleurus. */
const NUC=[['Doel',51.3247,4.2586,20],['Mol-Dessel',51.2186,5.0911,20],['Tihange',50.5347,5.2725,20],['Chooz',50.09,4.7894,20],['Fleurus',50.4833,4.5333,10]];
const SPEED=[105,85,55,45];                 // km/h by road class: motorway, trunk, primary, link
const AVOID_KM=15;
const TILE_HOSTS=['https://tile.openstreetmap.org/{z}/{x}/{y}.png','https://tile.openstreetmap.de/{z}/{x}/{y}.png'];

let lang=0;
const t=(k,v)=>{let s=TX[k][lang];if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const RAD=Math.PI/180;
const my=lat=>Math.log(Math.tan(Math.PI/4+lat*RAD/2))/RAD;           // Mercator y, in degrees
const unmy=y=>(2*Math.atan(Math.exp(y*RAD))-Math.PI/2)/RAD;
function km(a,b){const dl=(b[0]-a[0])*RAD,dn=(b[1]-a[1])*RAD,x=Math.sin(dl/2)**2+Math.cos(a[0]*RAD)*Math.cos(b[0]*RAD)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(x))}
function bearing(a,b){const y=Math.sin((b[1]-a[1])*RAD)*Math.cos(b[0]*RAD),x=Math.cos(a[0]*RAD)*Math.sin(b[0]*RAD)-Math.sin(a[0]*RAD)*Math.cos(b[0]*RAD)*Math.cos((b[1]-a[1])*RAD);return (Math.atan2(y,x)/RAD+360)%360}
const comp=b=>COMP[lang][Math.round(b/45)%8];
const dur=h=>{const m=Math.round(h*60);return m<60?t('min',{m}):t('hm',{h:Math.floor(m/60),m:String(m%60).padStart(2,'0')})};
function decode(s){const o=[];let i=0,la=0,lo=0;while(i<s.length){for(let k=0;k<2;k++){let r=0,sh=0,b;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5}while(b>=32);const d=r&1?~(r>>1):r>>1;if(k)lo+=d;else la+=d}o.push(la/1e4,lo/1e4)}return o}

/* ---------- state ---------- */
/* Street-detail images are never offered where they cannot load: inside the claude.ai page (it blocks outside
   images), or after one failed try on this device. */
const framed=()=>typeof window!=='undefined'&&!!(window.claude&&window.claude.use);
const noTiles=()=>framed()||!!ST.noTiles;
let ST={me:null,dest:null,avoid:[],tiles:false,places:{},svc:true};          // me/dest: [lat,lon,label]; kept on this device only
try{const s=JSON.parse(localStorage.getItem('ovrin-map-v1')||'null');if(s&&typeof s==='object'){ST=Object.assign(ST,s);if(!Array.isArray(ST.avoid))ST.avoid=[];if(!ST.places||typeof ST.places!=='object')ST.places={}}}catch(e){}
const save=()=>{try{localStorage.setItem('ovrin-map-v1',JSON.stringify(ST))}catch(e){}};
let live=null,watchId=null,locMsg='',tap=null,G=null,loadState='',routes=[],exitList=[],pick=0,tilesBad=false;
const me=()=>live?[live.lat,live.lon]:ST.me;

/* ---------- data: decode once, build the road graph ---------- */
function prep(D){const n=D.nodes.length/2,adj=Array.from({length:n},()=>[]);
 const E=D.edges.map((e,i)=>{const ll=decode(e[5]),p=new Float32Array(ll.length);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
   for(let k=0;k<ll.length;k+=2){const x=ll[k+1],y=my(ll[k]);p[k]=x;p[k+1]=y;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
   adj[e[0]].push(i);adj[e[1]].push(i);return{a:e[0],b:e[1],c:e[2],ref:D.refs[e[3]],len:e[4]/1000,ll,p,bb:[x0,y0,x1,y1]}});
 const land=D.land.map(l=>{const ll=decode(l[1]),p=new Float32Array(ll.length);for(let k=0;k<ll.length;k+=2){p[k]=ll[k+1];p[k+1]=my(ll[k])}return{cc:l[0],p}});
 const towns=D.towns.map(w=>({n:w[0],lat:w[1]/1e4,lon:w[2]/1e4,pop:w[3]}));
 return{n,adj,E,land,towns,box:D.box,credit:D.credit}}
function load(cb){if(G||loadState==='loading')return;if(window.OVRIN_MAP){G=prep(window.OVRIN_MAP);loadState='ok';cb();return}
 loadState='loading';const s=document.createElement('script');s.charset='utf-8';s.src='escape-data.js';
 s.onload=()=>{if(window.OVRIN_MAP){G=prep(window.OVRIN_MAP);loadState='ok'}else loadState='fail';cb()};
 s.onerror=()=>{loadState='fail';cb()};document.head.appendChild(s)}

/* ---------- routing ---------- */
/* Nearest road point to p: returns the edge, the vertex on it, and the km along the edge to each end. */
function snap(p){let best=null,bd=1e9;const cl=Math.cos(p[0]*RAD);
 for(let i=0;i<G.E.length;i++){const e=G.E[i];if(e.c===3)continue;const ll=e.ll;
  for(let k=0;k<ll.length;k+=2){const dy=ll[k]-p[0],dx=(ll[k+1]-p[1])*cl,d=dx*dx+dy*dy;if(d<bd){bd=d;best=[i,k]}}}
 if(!best)return null;const e=G.E[best[0]],ll=e.ll;let da=0;
 for(let k=2;k<=best[1];k+=2)da+=km([ll[k-2],ll[k-1]],[ll[k],ll[k+1]]);
 let tot=da;for(let k=best[1]+2;k<ll.length;k+=2)tot+=km([ll[k-2],ll[k-1]],[ll[k],ll[k+1]]);
 const f=tot?e.len/tot:1;return{e:best[0],k:best[1],da:da*f,db:(tot-da)*f,off:km(p,[ll[best[1]],ll[best[1]+1]])}}
function blocked(){const r=AVOID_KM/2,bad=new Uint8Array(G.E.length);if(!ST.avoid.length)return bad;
 for(let i=0;i<G.E.length;i++){const ll=G.E[i].ll;out:for(const z of ST.avoid)for(let k=0;k<ll.length;k+=2)if(km(z,[ll[k],ll[k+1]])<r){bad[i]=1;break out}}return bad}
/* Dijkstra from a snapped start. w[i] multiplies the cost of edge i. Returns hours to every node and the edge used to reach it. */
function spread(s,w){const n=G.n,dist=new Float64Array(n).fill(Infinity),via=new Int32Array(n).fill(-1),heap=[];
 const push=(d,v)=>{heap.push([d,v]);let i=heap.length-1;while(i){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}};
 const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return top};
 const e0=G.E[s.e],c0=w[s.e]/SPEED[e0.c];dist[e0.a]=s.da*c0;dist[e0.b]=s.db*c0;push(dist[e0.a],e0.a);push(dist[e0.b],e0.b);
 while(heap.length){const [d,v]=pop();if(d>dist[v])continue;
  for(const i of G.adj[v]){const e=G.E[i],o=e.a===v?e.b:e.a,nd=d+e.len/SPEED[e.c]*w[i];if(nd<dist[o]){dist[o]=nd;via[o]=i;push(nd,o)}}}
 return{dist,via}}
/* One route from snapped start s to snapped end g, under weights w: {h, km, edges, line[[lat,lon]...]}. */
function trace(s,g,w,sp){const eg=G.E[g.e],cg=w[g.e]/SPEED[eg.c];
 if(s.e===g.e){const d=Math.abs(s.da-g.da),a=Math.min(s.k,g.k),b=Math.max(s.k,g.k),line=[];for(let k=a;k<=b;k+=2)line.push([eg.ll[k],eg.ll[k+1]]);if(s.k>g.k)line.reverse();return{h:d*cg,km:d,edges:[g.e],line,real:d/SPEED[eg.c]}}
 const ta=sp.dist[eg.a]+g.da*cg,tb=sp.dist[eg.b]+g.db*cg;if(!isFinite(Math.min(ta,tb)))return null;
 let v=ta<=tb?eg.a:eg.b;const edges=[],nodes=[v];
 while(sp.via[v]>=0){const i=sp.via[v],e=G.E[i];edges.push(i);v=e.a===v?e.b:e.a;nodes.push(v)}
 edges.reverse();nodes.reverse();const e0=G.E[s.e],line=[];
 const part=(e,k,toA)=>{const o=[];if(toA)for(let x=k;x>=0;x-=2)o.push([e.ll[x],e.ll[x+1]]);else for(let x=k;x<e.ll.length;x+=2)o.push([e.ll[x],e.ll[x+1]]);return o};
 line.push(...part(e0,s.k,nodes[0]===e0.a));
 let total=nodes[0]===e0.a?s.da:s.db,real=total/SPEED[e0.c];
 for(let j=0;j<edges.length;j++){const e=G.E[edges[j]],fwd=e.a===nodes[j];const seg=[];for(let x=0;x<e.ll.length;x+=2)seg.push([e.ll[x],e.ll[x+1]]);if(!fwd)seg.reverse();line.push(...seg);total+=e.len;real+=e.len/SPEED[e.c]}
 const endA=ta<=tb;line.push(...part(eg,g.k,endA).reverse());total+=endA?g.da:g.db;real+=(endA?g.da:g.db)/SPEED[eg.c];
 return{h:Math.min(ta,tb),km:total,edges:[s.e,...edges,g.e],line,real}}
function refsOf(r){const by={},order=[];for(const i of r.edges){const e=G.E[i];if(!e.ref)continue;if(!(e.ref in by)){by[e.ref]=0;order.push(e.ref)}by[e.ref]+=e.len}
 return order.filter(x=>by[x]>=Math.max(3,r.km*.08)).slice(0,4)}
/* Cells of about 400 m that a line passes through (with their neighbours), to tell whether two roads run side by side. */
function cellsOf(line){const set=new Set(),add=(la,lo)=>{const a=Math.round(la/.004),b=Math.round(lo/.006);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)set.add((a+i)+','+(b+j))};
 for(let k=0;k<line.length;k++){const p=line[k];add(p[0],p[1]);if(k){const q=line[k-1],n=Math.ceil(km(q,p)/.3);for(let x=1;x<n;x++)add(q[0]+(p[0]-q[0])*x/n,q[1]+(p[1]-q[1])*x/n)}}return set}
const inCells=(set,la,lo)=>set.has(Math.round(la/.004)+','+Math.round(lo/.006));
/* Up to three different routes. After each one, every road along it (the opposite carriageway included) costs more,
   so the next search goes another way; a result that still follows an earlier route for most of its length is dropped. */
function plan(from,to){const s=snap(from),g=snap(to);if(!s||!g)return[];const bad=blocked(),w=new Float32Array(G.E.length).fill(1);
 for(let i=0;i<w.length;i++)if(bad[i])w[i]=40;const out=[],seen=[];
 for(let n=0;n<4&&out.length<3;n++){const r=trace(s,g,w,spread(s,w));if(!r)break;
  let same=0;for(const c of seen){let hit=0;for(const p of r.line)if(inCells(c,p[0],p[1]))hit++;same=Math.max(same,hit/r.line.length)}
  if(same<.7){r.a=s.off;r.b=g.off;r.refs=refsOf(r);r.hits=r.edges.some(i=>bad[i]);r.time=r.real+(s.off+g.off)/40;out.push(r)}
  const c=cellsOf(r.line);seen.push(c);
  for(let i=0;i<G.E.length;i++){const ll=G.E[i].ll;let hit=0;for(let k=0;k<ll.length;k+=2)if(inCells(c,ll[k],ll[k+1]))hit++;if(hit*2>=ll.length/2)w[i]*=1.8}}
 return out.sort((a,b)=>a.hits-b.hits||a.time-b.time)}
function listExits(from){const s=snap(from);if(!s)return[];const bad=blocked(),w=new Float32Array(G.E.length).fill(1);for(let i=0;i<w.length;i++)if(bad[i])w[i]=40;
 const sp=spread(s,w),out=[];
 for(const x of EXITS){const p=[x[2],x[3]],d=km(from,p);if(d<25)continue;const g=snap(p),r=g&&trace(s,g,w,sp);
  out.push({n:x[0],cc:x[1],p,d,b:bearing(from,p),time:r?r.real+(s.off+g.off)/40:null,km:r?r.km+s.off+g.off:null,refs:r?refsOf(r):[]})}
 return out.sort((a,b)=>(a.time==null)-(b.time==null)||a.time-b.time).slice(0,6)}
function replan(){routes=[];exitList=[];pick=0;const m=me();if(!G||!m)return;exitList=listExits(m);if(ST.dest)routes=plan(m,ST.dest)}

/* ---------- the canvas ---------- */
let cv=null,cx=null,V={x:4.3517,y:my(50.8503),s:170},W=0  /* Brussels, not a Dutch city: the household sets its own town */,Hh=0,dpr=1,dirty=false,col={},tiles={},tileHost=0,ro=null;
const sx=lon=>(lon-V.x)*V.s+W/2, sy=lat=>(V.y-my(lat))*V.s+Hh/2;
const px=(x,y)=>[(x-V.x)*V.s+W/2,(V.y-y)*V.s+Hh/2];
const unpx=(X,Y)=>[unmy(V.y-(Y-Hh/2)/V.s),V.x+(X-W/2)/V.s];
function clampView(){V.s=Math.max(60,Math.min(60000,V.s));if(G){const b=G.box;V.x=Math.max(b[1]-1,Math.min(b[3]+1,V.x));V.y=Math.max(my(b[0]-.6),Math.min(my(b[2]+.6),V.y))}}
function ask(){if(dirty)return;dirty=true;requestAnimationFrame(()=>{dirty=false;draw()})}
function colours(){const cs=getComputedStyle(document.documentElement),g=k=>cs.getPropertyValue(k).trim();
 col={sea:g('--ground'),land:g('--surface'),line:g('--line'),slate:g('--slate'),text:g('--text'),text2:g('--text2'),text3:g('--text3'),flare:g('--flare'),ignite:g('--ignite'),sky:g('--sky'),mint:g('--mint')}}
function path(p){for(let k=0;k<p.length;k+=2){const X=(p[k]-V.x)*V.s+W/2,Y=(V.y-p[k+1])*V.s+Hh/2;k?cx.lineTo(X,Y):cx.moveTo(X,Y)}}
function drawTiles(){const z=Math.max(5,Math.min(17,Math.round(Math.log2(V.s*360/256)))),n=2**z,k=V.s*360/(256*n);
 const tx=lon=>(lon+180)/360*n,ty=y=>(1-y/180)/2*n,x0=Math.floor(tx(V.x-W/2/V.s)),x1=Math.floor(tx(V.x+W/2/V.s)),y0=Math.floor(ty(V.y+Hh/2/V.s)),y1=Math.floor(ty(V.y-Hh/2/V.s));
 if((x1-x0+1)*(y1-y0+1)>40)return;
 for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){if(y<0||y>=n)continue;const id=z+'/'+x+'/'+y;let im=tiles[id];
  if(!im){im=tiles[id]=new Image();im.crossOrigin='anonymous';im.onload=()=>{im.ok=true;ask()};
   im.onerror=()=>{if(!im.retry&&tileHost<TILE_HOSTS.length-1){tileHost++;tiles={};ask()}else if(!Object.values(tiles).some(q=>q.ok)){tilesBad=true;ST.tiles=false;ST.noTiles=true;save();status();ask()}};
   im.src=TILE_HOSTS[tileHost].replace('{z}',z).replace('{x}',((x%n)+n)%n).replace('{y}',y)}
  if(im.ok){const [X,Y]=px(x/n*360-180,(1-2*y/n)*180);cx.drawImage(im,X,Y,256*k+.5,256*k+.5)}}}
function draw(){if(!cv||!cx)return;cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle=col.sea;cx.fillRect(0,0,W,Hh);
 if(!G){cx.fillStyle=col.text2;cx.font='500 15px Geist,system-ui,sans-serif';cx.textAlign='center';cx.fillText(t(loadState==='fail'?'loadFail':'loading'),W/2,Hh/2);return}
 const vb=[V.x-W/2/V.s,V.y-Hh/2/V.s,V.x+W/2/V.s,V.y+Hh/2/V.s];
 cx.lineJoin=cx.lineCap='round';
 cx.fillStyle=col.land;cx.strokeStyle=col.text3;cx.lineWidth=1;
 for(const l of G.land){cx.beginPath();path(l.p);cx.closePath();cx.fill();cx.stroke()}
 const online=ST.tiles&&!tilesBad&&!noTiles();if(online){cx.globalAlpha=.9;drawTiles();cx.globalAlpha=1}
 /* roads: links and primary roads appear as you zoom in */
 const show=[true,true,V.s>900,V.s>2500],wd=[V.s>600?3:2,V.s>600?2:1.2,1.2,1],cl=[col.text2,col.text3,col.text3,col.slate];
 for(const c of [3,2,1,0]){if(!show[c])continue;cx.beginPath();for(const e of G.E){if(e.c!==c)continue;const b=e.bb;if(b[2]<vb[0]||b[0]>vb[2]||b[3]<vb[1]||b[1]>vb[3])continue;path(e.p)}
  cx.strokeStyle=cl[c];cx.lineWidth=wd[c];cx.globalAlpha=online?.55:1;cx.stroke();cx.globalAlpha=1}
 /* nuclear planning zones */
 for(const z of NUC){const X=sx(z[2]),Y=sy(z[1]),r=z[3]/(111.32*Math.cos(z[1]*RAD))*V.s;if(X<-r||X>W+r||Y<-r||Y>Hh+r)continue;
  cx.beginPath();cx.arc(X,Y,r,0,7);cx.setLineDash([4,5]);cx.strokeStyle=col.ignite;cx.lineWidth=1.5;cx.stroke();cx.setLineDash([]);
  cx.fillStyle=col.ignite;cx.fillRect(X-4,Y-4,8,8);if(V.s>300){cx.font='500 13px Geist,system-ui,sans-serif';cx.textAlign='left';halo(z[0]+' ☢',X+8,Y+4,col.ignite)}}
 /* avoided areas */
 for(const z of ST.avoid){const X=sx(z[1]),Y=sy(z[0]),r=AVOID_KM/2/(111.32*Math.cos(z[0]*RAD))*V.s;cx.beginPath();cx.arc(X,Y,r,0,7);cx.fillStyle=col.flare;cx.globalAlpha=.22;cx.fill();cx.globalAlpha=1;cx.strokeStyle=col.flare;cx.lineWidth=2;cx.stroke();
  cx.beginPath();cx.moveTo(X-7,Y-7);cx.lineTo(X+7,Y+7);cx.moveTo(X+7,Y-7);cx.lineTo(X-7,Y+7);cx.stroke()}
 /* routes: alternatives dashed underneath, the chosen one on top */
 const m=me();
 routes.forEach((r,i)=>{if(i!==pick)line(r,col.text,2.5,[6,6])});if(routes[pick])line(routes[pick],col.sky,5,[]);
 if(m&&ST.dest&&!routes.length){cx.beginPath();cx.moveTo(sx(m[1]),sy(m[0]));cx.lineTo(sx(ST.dest[1]),sy(ST.dest[0]));cx.setLineDash([3,7]);cx.strokeStyle=col.sky;cx.lineWidth=2.5;cx.stroke();cx.setLineDash([])}
 /* towns: bigger ones first, more as you zoom in; skip labels that would overlap */
 const minPop=V.s<110?400:V.s<200?150:V.s<400?80:V.s<900?40:0,used=[];cx.textAlign='left';
 for(const w of G.towns){if(w.pop<minPop&&!EXITS.some(x=>x[0]===w.n&&V.s>=110))continue;const X=sx(w.lon),Y=sy(w.lat);if(X<-40||X>W+10||Y<0||Y>Hh)continue;
  const big=w.pop>=150;cx.font=(big?'600 15px':'500 14px')+' Geist,system-ui,sans-serif';const tw=cx.measureText(w.n).width,box=[X+6,Y-9,X+8+tw,Y+9];
  if(used.some(u=>box[0]<u[2]&&box[2]>u[0]&&box[1]<u[3]&&box[3]>u[1]))continue;used.push(box);
  cx.fillStyle=col.text;cx.beginPath();cx.arc(X,Y,big?3.2:2.4,0,7);cx.fill();halo(w.n,X+7,Y+5,col.text)}
 /* destination, tapped point, you */
 if(ST.svc&&window.OVRIN_SERVICES&&V.s>2500){const D=window.OVRIN_SERVICES;cx.font='700 11px Geist,system-ui,sans-serif';cx.textAlign='center';cx.textBaseline='middle';
  for(const [k] of SVK)for(const x of D[k]||[]){const X=sx(x[1]),Y=sy(x[0]);if(X<-10||Y<-10||X>W+10||Y>Hh+10)continue;
   cx.fillStyle=col.text;cx.fillRect(X-7,Y-7,14,14);cx.lineWidth=1.5;cx.strokeStyle=col.sea;cx.strokeRect(X-7,Y-7,14,14);cx.fillStyle=col.sea;cx.fillText(SVG[k],X,Y+.5)}
  cx.textBaseline='alphabetic'}
 for(const k of PK){const p=ST.places[k];if(p&&p[0]!=null){pin(p,col.flare);cx.font='600 14px Geist,system-ui,sans-serif';cx.textAlign='left';halo(placeName(k),sx(p[1])+12,sy(p[0])-12,col.text)}}
 if(ST.dest)pin(ST.dest,col.sky);
 if(tap){const X=sx(tap[1]),Y=sy(tap[0]);cx.beginPath();cx.arc(X,Y,9,0,7);cx.strokeStyle=col.text;cx.lineWidth=2.5;cx.stroke();cx.beginPath();cx.arc(X,Y,2.5,0,7);cx.fillStyle=col.text;cx.fill()}
 if(m){const X=sx(m[1]),Y=sy(m[0]);if(live&&live.acc){const r=live.acc/1000/(111.32*Math.cos(m[0]*RAD))*V.s;if(r>10){cx.beginPath();cx.arc(X,Y,r,0,7);cx.fillStyle=col.mint;cx.globalAlpha=.18;cx.fill();cx.globalAlpha=1}}
  if(live&&live.head!=null){const a=(live.head-90)*RAD;cx.beginPath();cx.moveTo(X+Math.cos(a)*20,Y+Math.sin(a)*20);cx.lineTo(X+Math.cos(a+2.4)*9,Y+Math.sin(a+2.4)*9);cx.lineTo(X+Math.cos(a-2.4)*9,Y+Math.sin(a-2.4)*9);cx.closePath();cx.fillStyle=col.mint;cx.fill()}
  cx.beginPath();cx.arc(X,Y,8,0,7);cx.fillStyle=col.mint;cx.fill();cx.lineWidth=3;cx.strokeStyle=col.sea;cx.stroke();cx.font='600 14px Geist,system-ui,sans-serif';cx.textAlign='left';halo(t('me'),X+12,Y-10,col.mint)}
 /* scale bar and north */
 const kmPerPx=111.32*Math.cos(unmy(V.y)*RAD)/V.s,step=[1,2,5,10,20,50,100,200].find(k=>k/kmPerPx>=56)||200,bw=step/kmPerPx;
 cx.fillStyle=col.text;cx.fillRect(12,Hh-16,bw,3);cx.font='500 13px Geist,system-ui,sans-serif';cx.textAlign='left';halo(step+' km',12,Hh-22,col.text);
 cx.textAlign='center';cx.font='600 14px Geist,system-ui,sans-serif';halo('N ↑',W-26,Hh-14,col.text);
 function halo(s,X,Y,c){cx.lineWidth=4;cx.strokeStyle=col.sea;cx.strokeText(s,X,Y);cx.fillStyle=c;cx.fillText(s,X,Y)}
 function line(r,c,w,dash){const m0=me();cx.beginPath();if(m0)cx.moveTo(sx(m0[1]),sy(m0[0]));r.line.forEach((p,i)=>{const X=sx(p[1]),Y=sy(p[0]);(i||m0)?cx.lineTo(X,Y):cx.moveTo(X,Y)});if(ST.dest)cx.lineTo(sx(ST.dest[1]),sy(ST.dest[0]));
  cx.setLineDash(dash);cx.lineWidth=w+3;cx.strokeStyle=col.sea;cx.stroke();cx.lineWidth=w;cx.strokeStyle=c;cx.stroke();cx.setLineDash([])}
 function pin(p,c){const X=sx(p[1]),Y=sy(p[0]);cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X-8,Y-18);cx.arc(X,Y-20,8,Math.PI,0);cx.lineTo(X,Y);cx.closePath();cx.fillStyle=c;cx.fill();cx.lineWidth=2;cx.strokeStyle=col.sea;cx.stroke();
  if(p[2]){cx.font='600 14px Geist,system-ui,sans-serif';cx.textAlign='left';halo(p[2],X+12,Y-18,c)}}
}
function size(){if(!cv)return;const r=cv.getBoundingClientRect();dpr=Math.min(2.5,window.devicePixelRatio||1);W=r.width;Hh=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(Hh*dpr);ask()}
function fit(pts,pad){if(!pts.length||!W)return;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of pts){const y=my(p[0]);if(p[1]<x0)x0=p[1];if(p[1]>x1)x1=p[1];if(y<y0)y0=y;if(y>y1)y1=y}
 V.x=(x0+x1)/2;V.y=(y0+y1)/2;V.s=Math.min((W-pad)/Math.max(.02,x1-x0),(Hh-pad)/Math.max(.02,y1-y0));clampView();ask()}
function frame(){const m=me();if(routes[pick]){fit([...(m?[m]:[]),...routes[pick].line,...(ST.dest?[ST.dest]:[])],70)}else if(m&&ST.dest)fit([m,ST.dest],90);else if(m){V.x=m[1];V.y=my(m[0]);V.s=Math.max(V.s,420);clampView();ask()}}

/* ---------- pointer: drag to pan, pinch or wheel to zoom, tap to pick a point ---------- */
const P=new Map();let moved=0,downT=0,pinch=0;
function zoomAt(X,Y,f){const [la,lo]=unpx(X,Y);V.s*=f;clampView();const [la2,lo2]=unpx(X,Y);V.x+=lo-lo2;V.y+=my(la)-my(la2);clampView();ask()}
function wire(){
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.offsetX,e.offsetY]);if(P.size===1){moved=0;downT=Date.now()}pinch=0});
 cv.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;const n=[e.offsetX,e.offsetY];
  if(P.size===1){V.x-=(n[0]-o[0])/V.s;V.y+=(n[1]-o[1])/V.s;moved+=Math.abs(n[0]-o[0])+Math.abs(n[1]-o[1]);clampView();ask()}
  P.set(e.pointerId,n);
  if(P.size===2){const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,d/pinch);pinch=d;moved=99}});
 const up=e=>{const had=P.has(e.pointerId);P.delete(e.pointerId);pinch=0;if(had&&!P.size&&moved<10&&Date.now()-downT<600&&e.type==='pointerup'){tap=unpx(e.offsetX,e.offsetY);tapBar();ask()}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.offsetX,e.offsetY,e.deltaY<0?1.25:.8)},{passive:false});
 cv.addEventListener('keydown',e=>{const k=e.key,st=60/V.s;
  if(k==='ArrowLeft')V.x-=st;else if(k==='ArrowRight')V.x+=st;else if(k==='ArrowUp')V.y+=st;else if(k==='ArrowDown')V.y-=st;
  else if(k==='+'||k==='=')V.s*=1.4;else if(k==='-')V.s/=1.4;else if(k==='Enter'||k===' '){tap=unpx(W/2,Hh/2);tapBar()}else return;
  e.preventDefault();clampView();ask()})}

/* ---------- location ---------- */
function startLoc(){if(watchId!=null){stopLoc();return}
 if(!navigator.geolocation){locMsg='denied';status();return}
 locMsg='wait';status();let first=true;
 try{watchId=navigator.geolocation.watchPosition(p=>{const c=p.coords;live={lat:c.latitude,lon:c.longitude,acc:c.accuracy,head:(c.heading!=null&&!isNaN(c.heading)&&c.speed>0.5)?c.heading:null};locMsg='';
   const moved=!live.last||km(live.last,[live.lat,live.lon])>.3;if(first||moved){live.last=[live.lat,live.lon];replan();panels()}if(first){first=false;frame()}status();ask()},
  ()=>{stopLoc();locMsg='denied';status()},{enableHighAccuracy:true,maximumAge:10000,timeout:20000})}catch(x){locMsg='denied';status()}}
function stopLoc(){if(watchId!=null&&navigator.geolocation)navigator.geolocation.clearWatch(watchId);watchId=null;if(live){live=null;replan();panels()}locMsg='';status();ask()}
function setMe(p,label){if(watchId!=null){navigator.geolocation.clearWatch(watchId);watchId=null}live=null;locMsg='';ST.me=[+p[0].toFixed(4),+p[1].toFixed(4),label||''];save();replan();status();panels();frame()}
function setDest(p,label){ST.dest=[+p[0].toFixed(4),+p[1].toFixed(4),label||''];save();replan();panels();frame()}

/* ---------- the text side: status, tap bar, exits, route ---------- */
/* ---------- the household's own places (meeting points, host) and help nearby ---------- */
const PK=['m1','m2','host'],PL={m1:'pm1',m2:'pm2',host:'phost'};
const placeName=k=>{const p=ST.places[k];return p&&p[2]?p[2]:t(PL[k])};
function setPlace(k,p){const old=ST.places[k];ST.places[k]=[+p[0].toFixed(4),+p[1].toFixed(4),old&&old[2]?old[2]:''];ST.placesT=Date.now();save()}
function walkT(d){return dur(d*1.25/4.5)}            // straight line × 1.25 for streets, 4.5 km/h (estimate)
const SVK=[['h','svch'],['p','svcp'],['po','svcpo'],['f','svcf']],SVG={h:'H',p:'+',po:'P',f:'F'};
function nearest(k,m){const L=(window.OVRIN_SERVICES||{})[k];if(!L||!m)return null;let b=null,bd=1e9;for(const x of L){const d=km(m,x);if(d<bd){bd=d;b=x}}return b?{x:b,d:bd}:null}
function placesPanel(){const el=$('em-places');if(!el)return;const m=me();
 el.innerHTML=PK.map(k=>{const p=ST.places[k];const sub=t(PL[k]+'d');
  if(!p||p[0]==null)return `<div class="em-place"><strong>${esc(placeName(k))}</strong><span class="muted">${sub} · ${t('notSet')}</span></div>`;
  const d=m?km(m,p):null,b=m?bearing(m,p):0;
  return `<div class="em-place"><strong>${esc(placeName(k))}</strong><span class="muted">${sub}</span>${d!=null?`<span>${t(d>30?'farWalk':'walk',{km:Math.round(d*10)/10,c:comp(b),t:walkT(d)})}</span>`:''}
   <div class="row"><button class="btn" data-em-car="${k}">${t('byCar')}</button><button class="btn" data-em-rm="${k}">${t('clearPlace')}</button></div></div>`}).join('')}
function servicesPanel(){const el=$('em-svc');if(!el)return;const D=window.OVRIN_SERVICES,m=me();
 if(!D){el.innerHTML=`<p class="muted">${t('svcMissing')}</p>`;return}
 el.innerHTML=(m?SVK.map(([k,l])=>{const n=nearest(k,m);return n?`<div class="em-place"><strong>${t(l)}</strong><span>${esc(n.x[2]||'')}${n.x[2]?' · ':''}${t('svcNear',{km:Math.round(n.d*10)/10,c:comp(bearing(m,n.x))})}</span></div>`:''}).join(''):`<p class="muted">${t('svcNone')}</p>`)
  +`<label class="em-check"><input type="checkbox" id="em-svcon" ${ST.svc?'checked':''}> ${t('svcShow')}</label><p class="em-legend">${SVK.map(([k,l])=>`<span><b aria-hidden="true">${SVG[k]}</b> ${t(l)}</span>`).join('')}</p><p class="muted">${t('svcZoom')} ${t('svcSrc',{d:esc(D.date||'')})}</p>`}
function status(){const el=$('em-status');if(!el)return;const m=me();let s,c='var(--text2)';
 if(locMsg==='wait')s=t('locWait');else if(locMsg==='denied'){s=t('locDenied');c='var(--ignite)'}
 else if(live)s=t('locLive',{m:Math.round(live.acc||0)});else if(ST.me)s=t('locManual')+(ST.me[2]?' '+esc(ST.me[2])+'.':'');else s=t('locNone');
 if(m&&G){const b=G.box;if(m[0]<b[0]||m[0]>b[2]||m[1]<b[1]||m[1]>b[3])s+=' '+t('outside')}
 el.innerHTML=`<span style="color:${c}">${s}</span>`;
 const b=$('em-loc');if(b)b.textContent=t(watchId!=null?'stopLoc':'useLoc');
 const n=$('em-nuc');if(n){if(!m)n.textContent='';else{const z=NUC.map(x=>({x,d:km(m,[x[1],x[2]])})).sort((a,b)=>a.d-b.d)[0];n.textContent=t(z.d<=z.x[3]?'nucIn':'nucOut',{km:Math.round(z.d),n:z.x[0],z:z.x[3]});n.style.color=z.d<=z.x[3]?'var(--ignite)':''}}
 const tf=$('em-tfail');if(tf)tf.hidden=!tilesBad;const tc=$('em-tiles');if(tc)tc.checked=!!ST.tiles;
 const on=$('em-tilesOn'),off=$('em-tilesOff');if(on)on.hidden=noTiles();if(off)off.hidden=!noTiles()}
function tapBar(){const el=$('em-tap');if(!el)return;if(!tap){el.hidden=true;el.innerHTML='';return}const m=me();
 let near='';if(G){const w=G.towns.map(x=>({x,d:km(tap,[x.lat,x.lon])})).sort((a,b)=>a.d-b.d)[0];if(w&&w.d<6)near=w.x.n}
 tap[2]=near;el.hidden=false;
 el.innerHTML=`<p><strong>${esc(near||t('tapPoint'))}</strong>${m?' · '+t('tapInfo',{km:Math.round(km(m,tap)),b:Math.round(bearing(m,tap)),c:comp(bearing(m,tap))}):''}</p>
  <div class="row"><button class="btn sky" id="em-go">${t('tapGo')}</button><button class="btn" id="em-here">${t('tapHere')}</button><button class="btn" id="em-avoid">${t('tapAvoid')}</button><button class="btn" id="em-x">${t('close')}</button></div>
  <div class="row">${PK.map(k=>`<button class="btn" data-em-set="${k}">${t('save')} ${t(PL[k])}</button>`).join('')}</div>`}
function panels(){placesPanel();servicesPanel();const ex=$('em-exits'),rt=$('em-route');if(!ex||!rt)return;const m=me();
 if(!m){ex.innerHTML=`<p class="muted">${t('noPos')}</p>`;rt.innerHTML='';rt.hidden=true;return}
 if(!G){ex.innerHTML=`<p class="muted">${t(loadState==='fail'?'loadFail':'loading')}</p>`}
 else ex.innerHTML=exitList.map((x,i)=>`<button class="em-exit" data-em-exit="${i}" aria-pressed="${!!(ST.dest&&ST.dest[2]===x.n)}"><span class="em-arrow" aria-hidden="true" style="transform:rotate(${Math.round(x.b)}deg)">↑</span><span class="stack" style="gap:2px;min-width:0"><strong>${esc(x.n)} · ${x.cc}</strong><span class="muted">${x.time!=null?dur(x.time)+' · '+Math.round(x.km)+' km'+(x.refs.length?' · '+esc(x.refs.join(', ')):''):Math.round(x.d)+' km · '+comp(x.b)}</span></span></button>`).join('')
  +(ST.avoid.length?`<p class="muted">${t('avoidN',{n:ST.avoid.length,r:AVOID_KM})}</p><div><button class="btn" id="em-clear">${t('clearAvoid')}</button></div>`:'');
 if(!ST.dest){rt.innerHTML='';rt.hidden=true;return}
 const d=km(m,ST.dest),b=bearing(m,ST.dest),name=ST.dest[2]||t('tapPoint');rt.hidden=false;
 rt.innerHTML=`<span class="lbl">${t('routeTo',{n:esc(name)})}</span>`+
  (routes.length?routes.map((r,i)=>`<button class="em-exit" data-em-alt="${i}" aria-pressed="${i===pick}"><span class="em-dot" style="background:${i===pick?'var(--sky)':'var(--slate)'}"></span><span class="stack" style="gap:2px;min-width:0"><strong>${TX.alt[lang][i]} · ${dur(r.time)} · ${Math.round(r.km+r.a+r.b)} km</strong><span class="muted">${r.refs.length?t('via',{r:esc(r.refs.join(', '))}):''}</span></span></button>`).join('')
   +`<p class="muted">${t('leg',{a:Math.max(1,Math.round(routes[pick].a)),b:Math.max(1,Math.round(routes[pick].b))})}</p>`:(G?`<p style="color:var(--ignite)">${t('noRoute')}</p>`:''))
  +`<p>${t('straight',{km:Math.round(d),b:Math.round(b),c:comp(b)})}</p>`}

/* ---------- page section and wiring ---------- */
const CSS=`.em-wrap{position:relative;border-radius:18px;overflow:hidden;border:1px solid var(--line);background:var(--ground)}
.em-wrap canvas{display:block;width:100%;height:min(58vh,440px);min-height:300px;touch-action:none;cursor:grab;outline-offset:-3px}
.em-ctl{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:8px}
.em-ctl button{width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);font-size:20px;line-height:1;font-weight:600}
.em-tap{position:absolute;left:8px;right:8px;bottom:8px;padding:10px;border-radius:14px;background:var(--surface);border:1px solid var(--line);display:flex;flex-direction:column;gap:8px;font-size:14px}
.em-tap .btn,.em-page .btn{min-height:44px;font-size:14px}
.em-page p,.em-page .muted{font-size:14px}
.em-page select{min-height:44px;font-size:15px;max-width:100%}
.em-exit{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:10px 12px;text-align:left;border-radius:14px;border:1px solid var(--line);background:var(--raised);font-size:15px}
.em-exit[aria-pressed="true"]{border-color:var(--sky);box-shadow:inset 0 0 0 1px var(--sky)}
.em-arrow{flex:none;width:32px;height:32px;border-radius:50%;background:var(--slate);display:grid;place-items:center;font-size:18px;font-weight:700}
.em-dot{flex:none;width:14px;height:14px;border-radius:4px}
.em-check{display:flex;align-items:center;gap:10px;min-height:44px;font-size:15px}
.em-place{display:flex;flex-direction:column;gap:4px;padding:10px 0;border-top:1px solid var(--line)}.em-place:first-child{border-top:0}
.em-place .btn{font-size:14px}
.em-legend{display:flex;flex-wrap:wrap;gap:6px 14px}.em-legend b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:3px;background:var(--text);color:var(--ground);font-size:14px}`;
function html(l){lang=Math.max(0,LANGS.indexOf(l));
 const towns=G?G.towns.slice().sort((a,b)=>a.n.localeCompare(b.n)):[];
 return `<style>${CSS}</style><div class="em-page stack" style="gap:16px">
 <div class="stack"><h1>${t('title')}</h1><p class="muted">${t('intro')}</p></div>
 <div class="stack"><p id="em-status" role="status"></p>
  <div class="row"><button class="btn primary" id="em-loc">${t('useLoc')}</button>
  <label class="row" style="gap:8px"><span class="muted">${t('town')}</span><select id="em-town"><option value="">${t('chooseTown')}</option>${towns.map(w=>`<option value="${w.lat},${w.lon}">${esc(w.n)}</option>`).join('')}</select></label></div>
  <p id="em-nuc" class="muted"></p></div>
 <div class="em-wrap"><canvas id="em-cv" tabindex="0" role="img" aria-label="${t('mapLabel')}"></canvas>
  <div class="em-ctl"><button id="em-zi" aria-label="${t('zoomIn')}">+</button><button id="em-zo" aria-label="${t('zoomOut')}">−</button><button id="em-ce" aria-label="${t('centre')}">◎</button></div>
  <div class="em-tap" id="em-tap" hidden></div></div>
 <div class="card" id="em-route" hidden></div>
 <div class="card"><span class="lbl">${t('places')}</span><p class="muted">${t('placesHint')}</p><div class="stack" id="em-places"></div></div>
 <div class="card"><span class="lbl">${t('services')}</span><div class="stack" id="em-svc"></div></div>
 <div class="card"><span class="lbl">${t('exits')}</span><p class="muted">${t('exitsHint')}</p><div class="stack" id="em-exits"></div></div>
 <div class="card"><span class="lbl">${t('layers')}</span><p>${t('priv')}</p>
  <div id="em-tilesOn"${noTiles()?' hidden':''}><label class="em-check"><input type="checkbox" id="em-tiles"> ${t('tiles')}</label><p class="muted">${t('tilesNote')}</p></div>
  <p id="em-tilesOff" class="muted"${noTiles()?'':' hidden'}>${t('tilesOff')}</p><p id="em-tfail" style="color:var(--ignite)" hidden>${t('tilesFail')}</p>
  <p class="muted">${t('credit')}</p></div></div>`}
function attach(l){lang=Math.max(0,LANGS.indexOf(l));cv=$('em-cv');if(!cv)return;cx=cv.getContext('2d');colours();wire();
 if(ro)ro.disconnect();if(window.ResizeObserver){ro=new ResizeObserver(size);ro.observe(cv)}size();
 const ready=()=>{if(!$('em-cv'))return;if(G&&!$('em-town').options[1]){const sel=$('em-town');for(const w of G.towns.slice().sort((a,b)=>a.n.localeCompare(b.n))){const o=document.createElement('option');o.value=w.lat+','+w.lon;o.textContent=w.n;sel.appendChild(o)}}
  replan();status();panels();tapBar();if(me()||ST.dest)frame();else ask()};
 if(G)ready();else{status();panels();load(ready)}
 const page=cv.closest('.em-page');
 page.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(b.id==='em-loc')startLoc();
  else if(b.id==='em-zi')zoomAt(W/2,Hh/2,1.6);else if(b.id==='em-zo')zoomAt(W/2,Hh/2,1/1.6);
  else if(b.id==='em-ce'){const m=me();if(m){V.x=m[1];V.y=my(m[0]);V.s=Math.max(V.s,900);clampView();ask()}else frame()}
  else if(b.id==='em-here'&&tap){const p=tap;tap=null;setMe(p,p[2]);tapBar()}
  else if(b.id==='em-go'&&tap){const p=tap;tap=null;setDest(p,p[2]);tapBar()}
  else if(b.id==='em-avoid'&&tap){ST.avoid.push([+tap[0].toFixed(3),+tap[1].toFixed(3)]);if(ST.avoid.length>8)ST.avoid.shift();tap=null;save();replan();panels();tapBar();frame()}
  else if(b.id==='em-x'){tap=null;tapBar();ask()}
  else if(b.id==='em-clear'){ST.avoid=[];save();replan();panels();frame()}
  else if(d.emSet&&tap){setPlace(d.emSet,tap);tap=null;panels();tapBar();ask();const f=page.querySelector(`[data-em-car="${d.emSet}"]`);if(f)f.focus()}
  else if(d.emCar){const p=ST.places[d.emCar];if(p)setDest(p,placeName(d.emCar))}
  else if(d.emRm){delete ST.places[d.emRm];ST.placesT=Date.now();save();panels();ask()}
  else if(d.emExit!=null){const x=exitList[+d.emExit];if(x)setDest(x.p,x.n)}
  else if(d.emAlt!=null){pick=+d.emAlt;panels();frame();const nb=page.querySelector(`[data-em-alt="${pick}"]`);if(nb)nb.focus()}});
 page.addEventListener('change',e=>{const el=e.target;
  if(el.id==='em-town'&&el.value){const [la,lo]=el.value.split(',').map(Number);setMe([la,lo],el.options[el.selectedIndex].textContent)}
  if(el.id==='em-svcon'){ST.svc=el.checked;save();ask();return}
  if(el.id==='em-tiles'){if(noTiles()){el.checked=false;return}ST.tiles=el.checked;tilesBad=false;tileHost=0;tiles={};save();status();ask()}})}
function readST(){try{const s=JSON.parse(localStorage.getItem('ovrin-map-v1')||'null');if(s&&typeof s==='object'&&s.places&&typeof s.places==='object'){ST.places=s.places;ST.placesT=+s.placesT||(Object.keys(s.places).length?1:0)}}catch(e){}}
const places={get(){readST();const o={};for(const k of PK){const p=ST.places[k];o[k]={label:p&&p[2]||'',set:!!(p&&p[0]!=null)}}return o},
 label(k,v){if(!PK.includes(k))return;readST();const p=ST.places[k]||[null,null,''];p[2]=String(v||'').trim().slice(0,60);ST.places[k]=p;ST.placesT=Date.now();save()},
 /* For the sealed household sync: the agreed places (never anyone's live position). */
 raw(){readST();const o={};for(const k of PK){const p=ST.places[k];if(p)o[k]=[p[0]==null?null:+p[0],p[1]==null?null:+p[1],String(p[2]||'').slice(0,60)]}return{p:o,t:ST.placesT||0}},
 /* Take places from a household member. Every field is checked: it comes from someone else's device. */
 setAll(o,ts){readST();ts=Math.min(+ts||0,Date.now()+3e5);if(!o||typeof o!=='object'||ts<=(ST.placesT||0))return false;const n={};
  for(const k of PK){const p=o[k];if(!Array.isArray(p))continue;const la=p[0]==null?null:+p[0],lo=p[1]==null?null:+p[1];
   const okPos=(la===null&&lo===null)||(isFinite(la)&&isFinite(lo)&&Math.abs(la)<=90&&Math.abs(lo)<=180);if(!okPos)continue;
   n[k]=[la===null?null:+la.toFixed(4),lo===null?null:+lo.toFixed(4),String(p[2]==null?'':p[2]).slice(0,60)]}
  ST.places=n;ST.placesT=ts;save();return true}};
window.OvrinEscape={html,attach,places,_test:{placesApi:places,km,bearing,decode,prep,snap,plan,listExits,setG:d=>{G=prep(d)},state:()=>ST,noTiles}};
})();
