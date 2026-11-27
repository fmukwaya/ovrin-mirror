/* Household plan phone to phone, without claude.ai or any server (D3 step 3, the owner 2026-11-27).
   The sealed update (OVH1./OVC1. + AES-GCM with the 16-character household code, sealed on this phone) is put in
   a small text file and handed to the phone's own share sheet (Web Share with files), or downloaded where that is
   missing. The other phone imports the file; the existing addUpdate() unseals it and checks every field (take()).
   Automatic sync inside claude.ai stays as an optional second route behind the same sealed format.
   No network call here. Loaded after pwa.js; uses the app's T, t(), OUT, MSG, DL, render(), addUpdate(). */

const SHAREFILE_T={
 sfSend:['Send as a file','Verstuur als bestand','Envoyer en fichier'],
 sfImport:['Open a file from the household','Open een bestand van het huishouden','Ouvrir un fichier du foyer'],
 sfHint:['The file is sealed with your household code: only phones with the code can open it.',
  'Het bestand is verzegeld met jullie huishoudcode: alleen telefoons met de code kunnen het openen.',
  'Le fichier est scellé avec votre code du foyer : seuls les téléphones qui ont le code peuvent l’ouvrir.'],
 sfSaved:['File ready: send it to the others in any way you like.','Bestand klaar: stuur het op elke manier naar de anderen.','Fichier prêt : envoyez-le aux autres comme vous voulez.'],
 sfEmpty:['Nothing to send yet: wait a second and try again.','Nog niets om te versturen: wacht een seconde en probeer opnieuw.','Rien à envoyer pour l’instant : attendez une seconde et réessayez.'],
 sfTooBig:['That file is too large to be a household update.','Dat bestand is te groot voor een huishoudupdate.','Ce fichier est trop grand pour être une mise à jour du foyer.']
};
function sharefileText(){Object.assign(T,SHAREFILE_T)}

const SF_MAX=60000;   // the same cap the sync store uses for one sealed update
const sfName=L=>L==='house'?'ovrin-household-update.txt':'ovrin-circle-update.txt';
function shareFileBtns(L){
 return `<div class="row"><button class="btn" id="sf-send-${L}" data-sfsend="${L}">${t('sfSend')}</button>
  <button class="btn" id="sf-pick-${L}" data-sfpick="${L}">${t('sfImport')}</button>
  <input type="file" id="sf-in-${L}" data-sfin="${L}" accept=".txt,text/plain" hidden></div>
  <p class="muted" style="font-size:14px">${t('sfHint')}</p>`}

/* Hand the sealed text to the best route this phone has: share sheet, then the claude.ai download, then a plain download. */
async function sfSend(L,env){env=env||window;const txt=OUT[L];if(!txt){MSG[L]=t('sfEmpty');render(true);return 'empty'}
 const name=sfName(L),nav=env.navigator||{};
 try{const f=new env.File([txt],name,{type:'text/plain'});
  if(nav.canShare&&nav.canShare({files:[f]})){await nav.share({files:[f],title:name});MSG[L]=t('sfSaved');render(true);return 'share'}}catch(e){if(e&&e.name==='AbortError')return 'cancel'}
 if(typeof DL!=='undefined'&&DL){try{await DL.save({filename:name,data:txt});MSG[L]=t('sfSaved');render(true);return 'claude'}catch(e){if(e&&e.code==='declined')return 'cancel'}}
 const a=env.document.createElement('a');a.href=env.URL.createObjectURL(new env.Blob([txt],{type:'text/plain'}));a.download=name;env.document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>env.URL.revokeObjectURL(a.href),1000);MSG[L]=t('sfSaved');render(true);return 'download'}

/* Read an imported file and pass it to the same checks as a pasted update. */
function sfRead(L,file){if(!file)return;if(file.size>SF_MAX){MSG[L]=t('sfTooBig');render(true);return}
 file.text().then(x=>addUpdate(L,x)).catch(()=>{MSG[L]=t('updBad');render(true)})}

function sharefileClick(b,d){
 if(d.sfpick&&['house','circle'].includes(d.sfpick)){const i=document.getElementById('sf-in-'+d.sfpick);if(i)i.click();return true}
 if(!d.sfsend||!['house','circle'].includes(d.sfsend))return false;sfSend(d.sfsend);return true}
function sharefileChange(el,d){if(!d.sfin||!['house','circle'].includes(d.sfin))return false;sfRead(d.sfin,el.files&&el.files[0]);el.value='';return true}
