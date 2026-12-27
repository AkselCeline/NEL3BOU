'use strict'
// Vitrine locale. Les transitions respectent les préférences du navigateur.
const still=matchMedia('(prefers-reduced-motion: reduce)')
const symbols={
 bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',
 users:'M14 20v-1a6 6 0 0 0-12 0v1M8 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8M16 4a3.5 3.5 0 0 1 0 7M17 14q5 1 5 6',
 time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 deck:'M9 6h11v15H9zM6 17 2 4l11-3 .5 2M14 11l2 2-2 2-2-2z',
 play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4z',
 book:'M12 6c-3-2-6-2-10-2v14q6 0 10 2 4-2 10-2V4c-4 0-7 0-10 2v14'
}
function symbol(key){
 return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[key]}"/></svg>`
}
const orderedGames=()=>{
 const order=p=>p.id==='benna'?-1:p.id==='el3ers'?0:p.id==='excuses'?1:p.id==='wach'?2:p.id==='souk'?3:4
 return [...products].sort((a,b)=>order(a)-order(b))
}
function gameMenu(node,action,current){
 const games=orderedGames()
 // Ne pas reconstruire le bouton qui a le focus au changement de boîte.
 const key=JSON.stringify(games.map(p=>[p.id,p.style,p.name]))
 if(node.dataset.key!==key){
  node.dataset.key=key
  node.innerHTML=games.map(p=>btn(action+':'+p.id,
   `<img decoding="async" alt="" src="/mini-${p.style}.webp"><span>${esc(p.name).replace(' ?', ' ?')}<small>${esc(collections[p.style].kind)}</small></span>`,'','aria-label="'+esc(p.name)+'"')).join('')
 }
 for(const button of node.children){
  const selected=button.dataset.action===action+':'+current.id
  button.setAttribute('aria-pressed',String(selected))
  if(selected&&node.scrollWidth>node.clientWidth){
   const delta=button.getBoundingClientRect().left-node.getBoundingClientRect().left+(button.offsetWidth-node.clientWidth)/2
   node.scrollBy({left:delta,behavior:still.matches?'instant':'smooth'})
  }
 }
}
function stepGame(d){
 const games=orderedGames(),i=games.indexOf(active)
 actions.show(games[(i+Number(d)+games.length)%games.length].id)
}
function stageGame(p){
 $('.reel').hidden=false
 $('.showroom').hidden=false
 $('#regles').hidden=false
 gameMenu($('#switcher'),'show',p)
 const decor={wach:'salon',souk:'terrasse',benna:'cuisine',el3ers:'terrasse',excuses:'salon'}[p.style]||'stade'
 const bg=$('.landscape')
 if(bg.dataset.decor!==decor){
  bg.dataset.decor=decor
  const scene=document.createElement('div')
  scene.style.backgroundImage='url(/lite-'+decor+'.webp)'
  bg.replaceChildren(scene)
 }
 if(!still.matches){
  const ease='cubic-bezier(.16,1,.28,1)'
  for(const [i,el] of [...document.querySelectorAll('.pitch > *')].entries()){
   el.getAnimations().forEach(a=>a.cancel())
   el.animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:420,delay:i*36,easing:ease,fill:'backwards'})
  }
 }
}
function languageGuide(lang){
 if(!['both','fr','dz'].includes(lang))return
 remember('lang',lang);$('#simple').dataset.language=lang
 $('#how').dataset.language=lang
 document.querySelectorAll('.languages button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.action==='language:'+lang)))
}
function guideControls(p,illustrated){
 const bilingual=!!$('#how bdi')
 const pdf=illustrated?`<a href="/regles/${p.id}.pdf" rel="noopener" target="_blank">${symbol('book')}Notice PDF ↗</a>`:''
 $('.guideTop').innerHTML=`<div class="languages" role="group" aria-label="Langue des règles" ${bilingual?'':'hidden'}>${btn('language:both','FR + دارجة','')+btn('language:fr','Français','')+btn('language:dz','<bdi lang="ar-DZ">الدارجة</bdi>','')}</div><div>${pdf}${btn('tryGame',symbol('play')+'Essayer','trySample')}</div>`
 $('#regles').dataset.style=p.style
 $('#how').querySelectorAll('details').forEach((details,i)=>{
  const title=details.querySelector('summary')
  const label=title.querySelector('span')
  if(label){
   const fr=document.createElement('span')
   fr.lang='fr'
   fr.append(label.firstChild)
   label.prepend(fr)
  }
  title.insertAdjacentHTML('afterbegin','<i>'+String(i+1).padStart(2,'0')+'</i>')
 })
 languageGuide(getLocal('lang','both'))
}
const onScreen=new IntersectionObserver(changes=>{
 for(const change of changes)if(change.isIntersecting){
  onScreen.unobserve(change.target)
  if(!still.matches)change.target.animate([{opacity:.25,translate:'0 30px'},{opacity:1,translate:'0 0'}],{duration:580,easing:'cubic-bezier(.16,.76,.35,1)'})
 }
},{threshold:.06})
function revealStore(){
 document.querySelectorAll('.product,.tabletop,.figurines,.section-top').forEach(el=>onScreen.observe(el))
}
function installStage(){
 const hero=$('.hero'),room=$('.showroom')
 $('.fireflies').innerHTML=Array.from({length:18},(_,i)=>`<i style="left:${(i*43)%96}%;top:${(i*29)%82+9}%;animation-delay:-${i*.12}s"></i>`).join('')
 function rest(){
  room.style.removeProperty('--leanX')
  room.style.removeProperty('--leanY')
 }
 room.addEventListener('pointermove',e=>{
  if(still.matches||e.pointerType!=='mouse'||e.buttons)return rest()
  const b=room.getBoundingClientRect()
  room.style.setProperty('--leanX',((e.clientX-b.left)/b.width-.5)*8+'deg')
  room.style.setProperty('--leanY',(.5-(e.clientY-b.top)/b.height)*6+'deg')
 })
 room.addEventListener('pointerleave',rest)
 room.addEventListener('pointerdown',rest)
 for(const node of [$('#switcher'),$('#tabs')])node.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
  const buttons=[...node.children],i=buttons.indexOf(e.target)
  const next=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length
  e.preventDefault();buttons[next].focus({preventScroll:true});buttons[next].click()
 })
 let frame
 const anchors=[...document.querySelectorAll('nav a')].map(a=>[a,$(a.hash)])
 function sync(){
  frame=0
  const rect=hero.getBoundingClientRect()
  if(rect.bottom>0&&!still.matches&&innerWidth>740)hero.style.setProperty('--drift',Math.max(0,-rect.top)*.15+'px')
  const current=anchors.filter(([,el])=>!el.hidden&&el.getBoundingClientRect().top<=135).at(-1)
  for(const [link] of anchors)if(current&&current[0]===link)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')
 }
 addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(sync)},{passive:true})
 sync()
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('.mobile-links').hidden) {actions.menu();$('.menu').focus()}
 })
}
installStage()
