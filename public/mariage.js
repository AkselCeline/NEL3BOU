'use strict'
let personId=0,pawnAngle=-.35,pawnDrag=null,tour
function setupWedding(){
 const stage=$('#plateau')
 stage.hidden=false
 document.querySelectorAll('.elLink').forEach(node=>node.hidden=false)
 stage.innerHTML=`<div class="wrap weddingInside">
 <div class="tabletop"><div class="cap">EL 3ERS · Dans la boîte</div><h2>La fête commence ici</h2>
 <button class="plateView" data-action="boardZoom" aria-label="Agrandir le plateau"><img loading="lazy" decoding="async" width="788" height="544" style="height:auto" src="/lite-el-plateau.webp" alt="Plateau EL 3ERS, piste de 24 cases autour d’une cour de mariage algérienne"><span>⤢ &nbsp; Agrandir</span></button>
 <p>Les invitations, les gâteaux, la tessdira, le cortège, la salle et le bouquet. À chaque étape, une surprise peut changer la fête.</p></div>
 <div class="figurines"><div class="cap">Ambiance · Choisis ton personnage</div>
 <div class="displayFig"><canvas id="figure" width="420" height="555" tabindex="0" aria-label="Tourner la figurine avec les flèches"></canvas><img id="fallbackFig" hidden alt=""><button class="spinL" aria-label="Tourner à gauche" data-action="turnPawn:-1">↶</button><button class="spinR" aria-label="Tourner à droite" data-action="turnPawn:1">↷</button></div>
 <div id="persona" aria-live="polite"></div><div class="characters">${weddingSet.roles.map(([name],i)=>btn('person:'+i,'<img loading="lazy" alt="" src="/pion'+i+'.webp"><span>'+esc(name)+'</span>','','aria-pressed="false"')).join('')}</div>
 ${btn('planWedding','Essayer les 6 étapes · Ambiance','btn dark')}</div></div>`
 const canvas=$('#figure')
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pawnDrag=[e.clientX,pawnAngle]}
 canvas.onlostpointercapture=()=>{pawnDrag=null}
 canvas.onpointermove=e=>{if(pawnDrag){pawnAngle=pawnDrag[1]+(e.clientX-pawnDrag[0])*.023;renderFigure()}}
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turnPawn(e.key==='ArrowRight'?1:-1)}}
 const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();person(personId)}});observer.observe(stage)
}
function renderFigure(){
 const canvas=$('#figure')
 try{if(paintPawn(canvas,personId,pawnAngle))return}catch{}
 canvas.hidden=true;$('#fallbackFig').hidden=false;$('#fallbackFig').src='/pion'+personId+'.webp'
 document.querySelectorAll('.displayFig button').forEach(n=>n.hidden=true)
}
function person(n){
 personId=+n;pawnAngle=personId%2?.28:-.3
 const [name,dz,job,text]=weddingSet.roles[personId]
 $('#persona').innerHTML=`<h3>${esc(name)} <span dir="rtl" lang="ar-DZ">${esc(dz)}</span></h3><p>${esc(text)}</p>`
 document.querySelectorAll('.characters button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===personId)))
 renderFigure()
}
function turnPawn(d){pawnAngle+=Number(d)*.74;renderFigure()}
function boardZoom(){
 drawer.classList.add('mapView')
 drawerTitle('EL 3ERS · Le plateau','<div class="mapScroll"><img src="/el-plateau.webp" alt="Plateau, du départ au centre jusqu’à la case 24"></div><p>Pars du centre vers la case 1. Avance dans le sens des flèches. Chaque clan qui atteint ou dépasse 5, 10 ou 15 récupère 1 pièce par seuil, sans dépasser 8 en réserve.</p>')
 drawer.addEventListener('close',()=>drawer.classList.remove('mapView'),{once:true})
}
function planWedding(){
 show('el3ers');rules('el3ers')
 $('#sample').scrollIntoView({block:'center'})
}
function raceBoard(t){
 // Centres des cases de 48 × 44 mm, dans le sens horaire du plateau imprimé.
 const position=(score,i,previous)=>{
  if(!score)return [50,55]
  const x=score<=8?score-1:score<=13?7:score<=20?20-score:0
  const y=score<=8?0:score<=13?score-8:score<=20?5:25-score
  const group=t.players.flatMap((p,j)=>(previous?p.before:p.points)===score?[j]:[])
  const place=group.indexOf(i)
  const dx=group.length===1?0:place%2?11:-11
  const dy=group.length<=2?0:place<2?-10:10
  return [(29+48*x+dx)/3.94,(26+44*y+dy)/2.72]
 }
 return '<div class="raceBoard" aria-hidden="true">'+t.players.map((p,i)=>{
  const [x,y]=position(p.points,i,false),[left,top]=position(p.before,i,true)
  const crowd=t.players.filter(a=>a.points===p.points).length
  return `<img src="/pion${i}.webp" alt="" class="${i===t.human?'mine':''}" style="width:${crowd===1?10:6}%;left:${x}%;top:${y}%;--fromX:${left}%;--fromY:${top}%">`
 }).join('')+'</div>'
}
function weddingDemo(reset=false){
 if(reset){weddingSet.rounds=weddingSet.stages.map((_,i)=>weddingSet.deck[i*6+Math.floor(Math.random()*6)])}
 if(reset)tour={round:0,human:personId,players:weddingSet.roles.map(([name])=>({name,money:8,points:0,used:false})),last:null,boost:false}
 const t=tour,k=t.human,me=t.players[k],event=weddingSet.rounds[t.round],result=t.last,bonus=Fete.effect(+event.id.slice(1)-1)
 const scores=`<div class="wScores">${t.players.map((p,i)=>`<div class="${k===i?'mine':''}"><img src="/pion${i}.webp" alt=""><b>${k===i?'Toi':p.name.split(' ').pop()}</b><span>${p.money} ● &nbsp; ${p.points} ★</span>${result?'<em>'+result[i]+'</em>':''}</div>`).join('')}</div>`
 if(result){
  let end=t.round===5
  const best=[...t.players].sort((a,b)=>b.points-a.points||b.money-a.money)[0]
  const winners=t.players.filter(p=>p.points===best.points&&p.money===best.money).map(p=>p.name)
  return `<small>${end?'FIN DE LA FÊTE':'RÉSULTAT · '+(t.round+1)+' SUR 6'}</small>${scores}${raceBoard(t)}<h3>${end?winners.join(' et ')+(winners.length>1?' partagent la victoire !':' remporte la fête !'):t.summary}</h3>
  <p>${end?'Le score départage les clans, puis les pièces restantes.':'● Pièces restantes &nbsp; · &nbsp; ★ Ambiance'}</p>${end?btn('newWedding','Rejouer'):btn('wedNext','Étape suivante')}`
 }
 return `<small>ESSAI SOLO &nbsp; / &nbsp; ${t.round+1} · ${esc(weddingSet.stages[t.round])}</small>
 ${scores}<h3 lang="ar-DZ" dir="rtl">${esc(event.dz)}</h3><p>${esc(event.fr)}</p>
 <p><b>${esc(bonus[2])}</b> · <bdi dir="rtl">${esc(bonus[3])}</bdi></p>
 ${['pose','beat','vocal'].includes(bonus[1])?'<label><input id="playedBonus" type="checkbox"> J’ai fait le défi en 10 s · درت التحدّي</label>':''}<div class="powerRead">${me.name} · ${me.used?'Pouvoir utilisé':esc(weddingSet.roles[k][3])}</div>
 ${k===0&&!me.used&&[2,3].includes(t.round)?btn('wedPower',t.boost?'Réduction activée ✓':'Activer la réduction sur C','btn outline'):''}
 <div class="wChoices">${['a','b','c'].map((key,i)=>{
 const price=event.cost[i]-(i===2&&t.boost?2:0)
 return btn('wedVote:'+i,`<b>${key.toUpperCase()}</b><span>${esc(event[key])}<br><bdi lang="ar-DZ" dir="rtl">${esc(event[key+'d'])}</bdi></span><strong>${price} ●</strong>`,'',price>me.money?'disabled':'')
 }).join('')}</div><p class="wHint">A +1 ★ &nbsp; B +2 ★ &nbsp; C +3 ★<br>Seul sur ta lettre ? +1 ★. Franchis 5, 10 ou 15 pour +1 ● (8 max). Trois clans simulés. Les pouvoirs de réponse se déclenchent automatiquement.</p>`
}
function refreshTour(){
 const card=$('#sample .testcard')
 card.innerHTML=weddingDemo()
 const r=card.getBoundingClientRect()
 if(r.top<65||r.bottom>innerHeight)card.scrollIntoView({block:'center',behavior:'instant'})
}
function wedPower(){tour.boost=!tour.boost;refreshTour()}
function wedVote(letter){
 const t=tour,k=t.human,c=weddingSet.rounds[t.round].cost
 if(t.last)return
 const costFor=(i,v)=>c[v]-(i===0&&v===2&&[2,3].includes(t.round)&&!t.players[i].used&&(i!==k||t.boost)?2:0)
 const votes=t.players.map((p,i)=>{
  const choices=[0,1,2].filter(v=>costFor(i,v)<=p.money)
  if(i===k)return choices.includes(+letter)?+letter:0
  if(t.round===5)return choices.at(-1)
  return choices[Math.floor(Math.random()*choices.length)]
 })
 const index=+weddingSet.rounds[t.round].id.slice(1)-1
 const activate=t.players.map((_,i)=>i!==0||k!==0||t.boost)
 const performed=t.players.map((_,i)=>i===k?!!$('#playedBonus')?.checked:Math.random()<.7)
 t.players=Fete.resolve(t.players,index,votes,{activate,performed})
 t.last=t.players.map((p,i)=>{
  const gain=p.points-p.before
  if(i===k)t.summary='+'+gain+' ★'+(p.alone?' · Lettre unique':'')+(p.extra?' · Bonus':'')+(p.crossed?' · Seuil franchi':'')+(p.power?' · Pouvoir joué':'')
  return 'ABC'[p.v]+' +'+gain+(p.power?' ✦':'')
 })
 refreshTour()
}
function wedNext(){if(!tour.last||tour.round>=5)return;tour.round++;tour.last=null;tour.boost=false;refreshTour()}
