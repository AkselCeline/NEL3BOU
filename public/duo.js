'use strict'
// Trois cartes publiques par jeu. Les séries complètes restent dans l’atelier local.
const duoLines=[
 ['Je suis en bas.','راني لتحت.','Devant chez toi','قدّام داركم','Encore en pyjama','ما زلت بالبيجاما'],
 ['Tu arrives tôt !','بكّرت اليوم!','Avant tout le monde','سبقت الناس كامل','Le match est fini','الماتش سالا'],
 ['C’est bon comme ça.','هكدا مليح.','C’est parfait','هايل','Arrête un peu','حبس شوية']
]
const lots=['Oranges','Dattes','Olives']
let duoState
function duoStart(id){
 duoState={id,turn:0,points:0}
 return id==='wach'?voiceDemo():marketDemo()
}
function voiceDemo(){
 const {turn,points}=duoState
 const [fr,dz,a,ad,b,bd]=duoLines[turn]
 duoState.intent=Math.random()<.5?'a':'b'
 const label=(n,v,w)=>`<b>${n}</b> ${v} <bdi dir="rtl" lang="ar-DZ">${w}</bdi>`
 return `<small>DÉCOUVERTE A/B · ESSAI ${turn+1}/3 · ${points} PT</small><h3 lang="ar-DZ" dir="rtl">${dz}</h3><p>${fr}</p>
 <div class="possibilities"><div>${label('A',a,ad)}</div><div>${label('B',b,bd)}</div></div>
 <div id="duoMove"><p>En découverte, montre les choix A et B. Ensuite, cache ton écran pour découvrir lequel tu dois jouer.</p>${btn('duo:secret','Voir mon intention')}</div>`
}
function marketDemo(){
 const {turn}=duoState
 const pair=lots[turn]
 return `<small>LE SOUK · DÉFI ${turn+1}/3</small><h3 dir="rtl" lang="ar-DZ">واش تبدّل؟</h3>
 <div class="marketLots"><b>${pair}</b><b>${pair}</b><b>?</b></div><p>Exercice de troc. Tu as déjà deux cartes « ${pair} ». Pour marquer 5 points, trouve une troisième carte identique. Choisis d’abord une carte à échanger.</p>
 <div id="duoMove"><div class="marketLots">${lots.map((l,i)=>i===turn?'':btn('duo:lot'+i,`<img src="/souk${i}.webp" alt="">${l}`)).join('')}</div></div>`
}
function duoResult(success,description){
 const d=duoState,w=d.id==='wach'
 d.points+=success?(w?1:5):0
 d.turn++
 $('#duoMove').innerHTML=`<p><b>${description}</b></p><p>${w?'Intentions trouvées':'Points des trios'} · ${d.points} / ${w?d.turn:5*d.turn}</p>${btn('duo:next',d.turn===3?'Rejouer':'Défi suivant')}`
}
function duoAction(action){
 const d=duoState,zone=$('#duoMove')
 if(action==='next'){
  $('#sample .testcard').innerHTML=d.turn===3?duoStart(d.id):d.id==='wach'?voiceDemo():marketDemo()
 }else if(d.id==='wach'){
  const line=duoLines[d.turn],answer=d.intent==='a'?2:4
  if(action==='secret')zone.innerHTML=`<p>Fais entendre <b>${d.intent.toUpperCase()} · ${line[answer]}</b>. Dis seulement la phrase du haut.</p>${btn('duo:hide','Masquer et passer le téléphone')}`
  else if(action==='hide')zone.innerHTML=`<p>Quelle intention as-tu entendue ?</p>${btn('duo:a','A · 1 doigt')} ${btn('duo:b','B · 2 doigts')}`
  else if(['a','b'].includes(action))duoResult(action===d.intent,(action===d.intent?'Bien vu ! ':'Raté ! ')+d.intent.toUpperCase()+' · '+line[answer])
 }else if(action.startsWith('lot')){
  const taken=Number(action.at(-1)),desired=lots[d.turn],other=lots[3-taken-d.turn]
  const offers=[desired,other]
  if(Math.random()<.5)offers.reverse()
  zone.innerHTML=`<p>Ta main · ${desired}, ${desired}, ${lots[taken]}</p><p>Tu proposes « ${lots[taken]} ». Dans cet exemple, deux voisins te font une offre. Quel lot complète tes deux cartes « ${desired} » ?</p>${offers.map(x=>btn('duo:swap'+lots.indexOf(x),x)).join(' ')} ${btn('duo:pass','Refuser')}`
 }else{
  const ok=action==='swap'+d.turn
  duoResult(ok,ok?'Trois cartes « '+lots[d.turn]+' » · +5 points !':'Une paire et un autre lot · 0 point. Il fallait demander « '+lots[d.turn]+' ».')
 }
}
