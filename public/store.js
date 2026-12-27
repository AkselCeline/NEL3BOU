'use strict'
const getLocal=(k,fallback)=>{try{return JSON.parse(localStorage.getItem('koraa.shop.'+k))??fallback}catch{return fallback}}
const remember=(k,value)=>{try{localStorage.setItem('koraa.shop.'+k,JSON.stringify(value))}catch{}}
let shop,products=[],cart=getLocal('cart',[]),hist=getLocal('orders',[]),active,nonce=null,last={},keyInfo
const drawer=$('#drawer')
const product=id=>products.find(p=>p.id===id)
const drawerTitle=(t,body)=>{
 document.body.appendChild($('.toast'))
 drawer.innerHTML=`<div class="dialog-title"><h2>${esc(t)}</h2>${btn('close','×','cross','aria-label="Fermer"')}</div><div class="inner">${body}</div>`
 if(!drawer.open)drawer.showModal()
 drawer.scrollTop=0
}
function model(p,hero=false){
 return `<div class="stage3 ${p.style}" style="--skin:url(/lite-${p.style}.webp);--side:${p.style==='wach'?'#261890':p.style==='souk'?'#a92d13':p.style==='benna'?'#03403f':p.style==='el3ers'?'#03383b':p.style==='excuses'?'#6324b6':p.style==='mercato'?'#411d84':p.style==='houma'?'#943411':'#073829'}">
 <div class="box3"><div class="face3 front3"></div><div class="face3 spine left3"></div><div class="face3 spine right3"></div><div class="face3 top3"></div><div class="face3 bottom3"></div>
 <div class="face3 back3">${['wach','souk','el3ers','benna'].includes(p.style)?'<b>NEL3BOU</b>':p.style==='excuses'?'<b class="exLogo">1000 EXCUSES</b>':'<img src="/logo.svg" alt="KORAA">'}<strong dir="rtl" lang="ar-DZ">${collections[p.style].slogan}</strong><b>${esc(p.name)}</b><span>${p.count} cartes<br>${esc(p.players)} joueurs<br>${esc(p.time)}</span></div></div>
 ${p.style==='el3ers'?'<div class="elStage"><div class="elBoard"></div><img src="/pion2.webp" alt=""><img src="/pion0.webp" alt=""><img src="/pion1.webp" alt=""><img src="/pion3.webp" alt=""></div>':'<div class="fan"><i class="card3"></i><i class="card3"></i><i class="card3"></i></div>'}</div>`
}
const display=$('#display')
let pitch=-8,yaw=26,drag
function rotate(x,y){
 pitch=x;yaw=y
 display.classList.toggle('turned',Math.abs(yaw%360-26)>26&&Math.abs(yaw%360-26)<334)
 display.style.setProperty('--x',pitch+'deg');display.style.setProperty('--y',yaw+'deg')
}
function show(id){
 active=product(id)
 if(!active)return
 showcase(active)
 display.innerHTML=model(active,true);rotate(-8,26)
 stageGame(active)
}
display.onpointerdown=e=>{drag=[e.clientX,e.clientY,pitch,yaw];display.setPointerCapture(e.pointerId);display.classList.add('dragging')}
display.onpointermove=e=>{if(drag)rotate(Math.max(-50,Math.min(50,drag[2]+(drag[1]-e.clientY)*.18)),drag[3]+(e.clientX-drag[0])*.85)}
display.onlostpointercapture=()=>{drag=null;display.classList.remove('dragging')}
display.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();rotate(-6,yaw+(e.key==='ArrowRight'?45:-45))}}
const faq=(t,s,open=false)=>`<details ${open?'open':''}><summary>${esc(t)}</summary><p>${esc(s)}</p></details>`
const moves=['Pressing','Relance courte','Bloc bas']
let rival
function challenge(){
 rival=Math.floor(Math.random()*3)
 return `<small>MERCATO &nbsp; / &nbsp; TON PREMIER TIR</small><h3 lang="ar-DZ" dir="rtl">واش هي خطّتك؟</h3><div class="matchup"><b>Attaque 5</b>contre<b>Défense 6</b></div>
 <p>Pour marquer, ton attaque doit dépasser 6. Gagne le duel de tactiques pour passer de 5 à 7. Ton rival a choisi en secret. À toi !</p><div class="plays">${moves.map((m,i)=>btn('duel:'+i,m)).join('')}</div>
 <p class="hint">Pressing bat Relance courte, qui bat Bloc bas, qui bat Pressing.</p>`
}
function duel(n){
 const i=+n,win=(i+1)%3===rival,lose=(rival+1)%3===i
 const a=5+(win?2:0),d=6+(lose?2:0)
 $('#sample .testcard').innerHTML=`<small>MERCATO &nbsp; / &nbsp; LE DUEL</small><h3>${a>d?'But ! ⚽':'Arrêt !'}</h3>
 <div class="matchup"><b>Attaque ${a}</b>contre<b>Défense ${d}</b></div>
 <p>Tu joues <b>${moves[i]}</b>. Ton rival joue <b>${moves[rival]}</b>.</p>
 <p>${win?'Ta tactique gagne. Tu ajoutes 2 à ton attaque.':lose?'Sa tactique gagne. Il ajoute 2 à sa défense.':'Même tactique. Aucun bonus.'}</p>${btn('again','Rejouer le duel')}`
}
function rules(id){
 const p=product(id);if(!p)return
 gameMenu($('#tabs'),'rules',p)
 const illustrated=['houma','mercato','wach','souk','benna','original','excuses','el3ers'].includes(id)
 $('#how').innerHTML=p.rules.map(([t,s],i)=>{
  if(!s.includes(' ⟡ '))return faq(t,s,i===0)
  const [fr,dz]=s.split(' ⟡ '),[title,arab]=t.split(' · ')
  return '<details '+(i===0?'open':'')+'><summary><span>'+esc(title)+'<bdi dir="rtl" lang="ar-DZ">'+esc(arab)+'</bdi></span></summary><p>'+esc(fr)+'</p><p lang="ar-DZ" dir="rtl">'+esc(dz)+'</p></details>'
 }).join('')
 let content=p.id==='original'?`<small>DZAIR · 20 s</small><h3 dir="rtl" lang="ar-DZ">شكون ماركا بونطو الفينال ضدّ السينيغال في كان 2019؟</h3>${btn('answer','Révéler la réponse')}<strong hidden id="answer">بغداد بونجاح<br>Baghdad Bounedjah</strong>`:p.id==='houma'?`<small>HOUMA · LE BLUFF</small><h3 dir="rtl" lang="ar-DZ">شكون يقرا لعب صاحبو؟</h3><p>J’annonce « centre » et je joue petit pont. Tu défends le centre.</p>${btn('answer','Qui gagne le duel ?')}<strong hidden id="answer">But ! Les deux tactiques sont différentes.</strong>`:`<h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>`
 clearInterval(clock)
 if(id==='excuses')content=exPreview()
 if(id==='benna')content=bennaChallenge()
 if(id==='wach'||id==='souk')content=duoStart(id)
 $('#sample').classList.toggle('chef',id==='benna')
 if(id==='el3ers')content=weddingDemo(true)
 $('#sample').classList.toggle('weddingSample',id==='el3ers')
 $('#sample').classList.toggle('improv',id==='excuses')
 if(id==='mercato')content=challenge()
 $('#sample').classList.toggle('president',id==='mercato')
 $('#sample').setAttribute('aria-live','polite')
 $('#sample').innerHTML='<div class="testcard">'+content+'</div>'
 simpleGuide(p);guideControls(p,illustrated)
}
function badge(){
 $('#badge').textContent=cart.reduce((a,i)=>a+i.qty,0)
 remember('cart',cart)
}
function render(){
 cart=cart.filter(t=>product(t.id)&&Number.isInteger(t.qty)&&t.qty>0)
 badge()
 if(product('el3ers'))setupWedding()
 if(products.length){show((product(new URLSearchParams(location.search).get('essai'))||product(location.hash.slice(1))||product('benna')||product('el3ers')||product('excuses')||products[0]).id);rules(active.id)}
 else{$('.showroom').hidden=true;$('#regles').hidden=true}
 $('#notice').hidden=!shop.demo
 $('#notice').textContent=shop.preview?'Avant-première · Prix indicatifs · Commandes et paiements désactivés':'Boutique en démonstration · Commandes de test uniquement · Aucun paiement réel'
 $('#products').innerHTML=orderedGames().map(p=>`<article class="product"><button class="product-art ${p.style}" data-action="preview:${p.id}" aria-label="Voir les cartes de ${esc(p.name)}"><span class="lazy-model" data-id="${p.id}"></span><span class="look">↗</span></button>
 <div class="between"><h3>${esc(p.name)}</h3><strong class="price">${amount(p.price)}</strong></div>
 <div class="prod-meta"><span>${esc(p.players)} joueurs</span><span>${esc(p.time)}</span><span>${p.count} cartes</span></div>
 <p>${esc(p.description)}</p>
 ${ficheLink(p)}<div class="row">${btn('add:'+p.id,p.stock?'Ajouter au panier':'Rupture de stock','btn dark',p.stock?'':'disabled')}${btn('guide:'+p.id,'Les règles','btn outline')}</div></article>`).join('')||'<p>La collection est en préparation.</p>'
 lazyArt();tiltProducts();revealStore()
 if(shop.preview){
  document.querySelectorAll('[data-action="history"],a[href="/admin"]').forEach(el=>el.hidden=true)
  $('#faq').innerHTML=faq('Puis-je commander ?','Les jeux sont en phase d’essai. Prépare ton panier pour comparer les prix. Aucune commande ni aucun paiement ne sera envoyé.',true)+faq('Dans quelles langues joue-t-on ?',langues())
  return
 }
 $('#faq').innerHTML=faq('Combien coûte la livraison ?','Le tarif de base est de '+amount(shop.delivery)+'. Indique ta wilaya dans le panier pour connaître le montant applicable à ton adresse.',true)+
 faq('Comment régler ma commande ?', [shop.cash?'Règle en espèces à la réception du colis.':'',shop.transfer?'Pour BaridiMob, le bénéficiaire et son RIP apparaissent après la commande. Indique ensuite la référence de ton virement. La préparation commence après vérification.':'Le virement BaridiMob est momentanément indisponible.'].join(' '))+
 faq('Où suivre mon colis ?','Ouvre « Mes commandes » sur cet appareil, ou conserve le lien privé fourni après la commande. La boutique indique les étapes de préparation et de livraison mises à jour par le vendeur.')+
 faq('Dans quelles langues joue-t-on ?',langues())+(shop.contact?faq('Comment nous joindre ?',shop.contact):'')
}
const subtotal=()=>cart.reduce((a,i)=>a+i.qty*product(i.id).price,0)
function change(id,by){
 const item=cart.find(x=>x.id===id),p=product(id)
 const q=(item?.qty||0)+by
 if(q>Math.min(30,p.stock))return toast('Quantité maximale disponible atteinte.')
 cart=cart.filter(x=>x.id!==id)
 if(q>0)cart.push({id,qty:q})
 nonce=null;badge();basket()
}
function basket(){
 drawerTitle('Ton panier',!cart.length?'<p>Ton panier est vide.</p>'+btn('shop','Voir les jeux'):cart.map(({id,qty})=>{
 const p=product(id)
 return `<div class="boxrow"><img src="/${p.style}.webp" alt=""><div><div class="between"><b>${esc(p.name)}</b><strong>${amount(qty*p.price)}</strong></div><div class="qty">${btn('less:'+id,'−','','aria-label="Retirer une boîte"')}${qty}${btn('more:'+id,'+','','aria-label="Ajouter une boîte"')}${btn('delete:'+id,'Retirer','remove')}</div></div></div>`
 }).join('')+`<div class="between"><b>Sous-total</b><strong>${amount(subtotal())}</strong></div><p class="muted">${shop.preview?'Avant-première · Les commandes ne sont pas encore ouvertes.':'Les frais de livraison seront calculés selon ta wilaya.'}</p>${shop.preview?'':btn('checkout','Passer la commande','btn dark expand')}${btn('shop','Continuer mes achats','btn outline')}`)
}
function fee(w){return shop.fees[w.trim().toLowerCase()]??shop.delivery}
function bill(w){
 return `<div class="between">Articles <b>${amount(subtotal())}</b></div><div class="between">Livraison <b>${amount(fee(w))}</b></div><div class="between">Total <b>${amount(subtotal()+fee(w))}</b></div>`
}
function checkout(){
 if(!cart.length)return basket()
 nonce??=crypto.randomUUID()
 const input=(t,k,other='')=>field(t,k,last[k],'required '+other)
 drawerTitle('Livraison',`<form id="checkout">
 ${shop.demo?'<div class="bill">Test uniquement. Utilise des coordonnées fictives et ne transfère aucun argent.</div>':''}
 ${input('Nom et prénom','name','autocomplete="name" minlength="2" maxlength="90"')}
 ${input('Téléphone mobile','phone','type="tel" autocomplete="tel" placeholder="05, 06 ou 07…" maxlength="25"')}
 ${input('Wilaya','wilaya','list="regions" autocomplete="address-level1" minlength="2" maxlength="50"')}<datalist id="regions">${Object.keys(shop.fees).map(w=>'<option>'+esc(w)+'</option>').join('')}</datalist>
 ${input('Commune','city','autocomplete="address-level2" minlength="2" maxlength="80"')}
 ${input('Adresse complète','address','autocomplete="street-address" minlength="5" maxlength="250"')}
 <fieldset><legend>Mode de paiement</legend>
 ${[['cash','Espèces à la réception',shop.cash],['transfer','Virement BaridiMob',shop.transfer]].map(([k,t,on])=>`<label class="pay"><input type="radio" name="method" value="${k}" required ${!on?'disabled':k===(last.method|| (shop.cash?'cash':'transfer'))?'checked':''}><span>${t}${on?'':' · indisponible'}</span></label>`).join('')}
 </fieldset><div class="bill" id="bill">${bill(last.wilaya||'')}</div><p class="muted">Les informations de livraison sont transmises à la boutique pour traiter ta commande. Un lien de suivi sera enregistré dans ce navigateur.</p>
 <p class="error" role="alert"></p><button class="btn dark">${shop.demo?'Confirmer le test':'Confirmer la commande'}</button>${btn('basket','Modifier le panier','btn outline')}</form>`)
 $('#checkout').oninput=e=>{last=Object.fromEntries(new FormData($('#checkout')));$('#bill').innerHTML=bill(last.wilaya)}
 $('#checkout').onsubmit=async e=>{
  e.preventDefault()
  const b=e.submitter;b.disabled=true
  try{
   const values=Object.fromEntries(new FormData(e.target))
   const r=await api('order',{...values,items:cart,total:subtotal()+fee(values.wilaya),demo:shop.demo,nonce})
   cart=[];nonce=null;last={};badge()
   hist=[r,...hist.filter(x=>x.id!==r.id)].slice(0,30);remember('orders',hist)
   await statusView(r)
   shop=await api('shop');products=shop.products;loadDrops();render()
  }catch(err){b.disabled=false;const el=$('#checkout .error');if(el)el.textContent=err.message;else toast(err.message)}
 }
}
function historyView(){
 drawerTitle('Mes commandes','<p class="muted">Liens privés conservés sur cet appareil.</p>'+(hist.length?hist.map((o,i)=>btn('status:'+i,esc(o.id)+' · Suivre','btn outline')).join('')+btn('forget','Effacer les liens locaux','btn outline'):'<p>Aucune commande sur cet appareil.</p>'))
}
function link(o){return location.origin+'/#suivi/'+o.id+'/'+o.key}
async function statusView(key){
 const o=await api('status',key);keyInfo=key
 const receiver=o.method==='transfer'&&o.recipient
 drawerTitle('Suivi de commande',`<div class="cap">${o.demo?'Test · ':''}${esc(o.id)}</div><h3>${esc(o.stage)}</h3>
 <div class="bill">${o.items.map(i=>`<div class="between"><span>${i.qty} × ${esc(i.name)}</span><b>${amount(i.qty*i.price)}</b></div>`).join('')}<div class="between">Livraison <b>${amount(o.delivery)}</b></div><div class="between">Total <b>${amount(o.total)}</b></div></div>
 ${o.stage!=='Annulée'?'<b>'+payment(o)+'</b>':''}
 ${receiver?`<div class="pile">
 <h3>Virement BaridiMob</h3>
 ${o.demo?'<p class="error">Simulation uniquement. Ne fais aucun virement.</p>':'<p>Effectue le virement du montant total dans BaridiMob. Indique ensuite la référence ci-dessous.</p>'}
 <p>${esc(o.recipient.name)}<br>RIP <strong dir="ltr">${esc(o.recipient.rip)}</strong></p>
 <form id="ref">${field('Référence du virement','reference','','required minlength="4" maxlength="72"')}<small>Aucun code secret ni code SMS ne sera demandé.</small><button class="btn dark">${o.declared?'Rectifier la référence':'Déclarer le virement'}</button></form></div>`:''}
 ${btn('copy','Copier mon lien privé','btn outline')}${btn('refresh','Actualiser le suivi','btn outline')}
 <small>Garde ce lien pour consulter la commande. Ne le partage pas.</small>`)
 if($('#ref'))$('#ref').onsubmit=async e=>{
  e.preventDefault();e.submitter.disabled=true
  try{await api('reference',{...key,reference:e.target.reference.value});await statusView(key);toast('Référence enregistrée. Vérification en attente.')}
  catch(err){e.submitter.disabled=false;toast(err.message)}
 }
}
const actions={
 duo:duoAction,
 cook:bennaPick,offer:bennaTrade,serve:bennaServe,recipe:bennaStart,
 step:stepGame,language:languageGuide,tryGame:()=>{$('#sample').focus({preventScroll:true});$('#sample').scrollIntoView({block:'center'})},
 person,turnPawn,boardZoom,planWedding,wedVote,wedNext,wedPower,
 newWedding:()=>{$('#sample .testcard').innerHTML=weddingDemo(true)},
 flip:()=>{const el=$('#magnify');el.querySelector('.dark').textContent=el.classList.toggle('flipped')?'Voir le recto':'Voir le dos'},
 preview,peek:()=>preview(active.id),pick:magnify,mini:()=>magnify(-1),
 learn:id=>{drawer.close();actions.guide(id)},
 startEx:n=>runTimer(+n),nextEx:()=>{$('#sample .testcard').innerHTML=exPreview((example+1)%samples.length)},
 twistEx:()=>{$('#sample .testcard').innerHTML=exPreview(example,1)},voteEx,
 duel,again:()=>{$('#sample .testcard').innerHTML=challenge()},
 close:()=>drawer.close(),shop:()=>{drawer.close();location.hash='jeux'},basket,checkout,history:historyView,show:id=>{show(id);rules(id)},rules,
 guide:id=>{if(active?.id!==id)show(id);rules(id);location.hash='regles';$('#regles').scrollIntoView()},
 menu:()=>{const el=$('.mobile-links');el.hidden=!el.hidden;$('.menu').setAttribute('aria-expanded',!el.hidden)},
 rotate:()=>rotate(0,display.classList.contains('turned')?26:180),
 answer:()=>{$('#answer').hidden=!$('#answer').hidden;$('[data-action="answer"]').textContent=$('#answer').hidden?($('#regles').dataset.style==='houma'?'Qui gagne le duel ?':'Révéler la réponse'):'Masquer la réponse'},
 more:id=>change(id,1),less:id=>change(id,-1),add:id=>change(id,1),delete:id=>change(id,-100),
 status:i=>statusView(hist[i]),refresh:()=>statusView(keyInfo),copy:async()=>{try{await navigator.clipboard.writeText(link(keyInfo));toast('Lien copié.')}catch{prompt('Copie ce lien privé',link(keyInfo))}},
 forget:()=>{if(confirm('Supprimer ces liens de ce navigateur ? Conserve d’abord tes liens privés.')){hist=[];remember('orders',hist);historyView()}}
}
document.addEventListener('click',async e=>{
 if(e.target.closest('.mobile-links'))actions.menu()
 const a=e.target.closest('[data-action]')?.dataset.action
 if(!a)return
 const [k,v]=a.split(':')
 try{await actions[k](v)}catch(err){toast(err.message)}
})
drawer.addEventListener('close',()=>{releaseGallery();document.body.appendChild($('.toast'));drawer.innerHTML=''})
function mercatoLink(){
 if(['#wach','#souk','#benna','#houma','#original'].includes(location.hash)&&product(location.hash.slice(1))){show(location.hash.slice(1));rules(active.id);window.scrollTo(0,0)}
 if(location.hash==='#el3ers'&&product('el3ers')){show('el3ers');rules('el3ers');window.scrollTo(0,0)}
 if(location.hash==='#excuses'&&product('excuses')){show('excuses');rules('excuses');window.scrollTo(0,0)}
 if(!product('mercato'))return
 if(location.hash==='#mercato'||location.hash==='#duel'){
  show('mercato');rules('mercato')
  if(location.hash==='#duel')$('#regles').scrollIntoView()
  else window.scrollTo(0,0)
 }
}
window.addEventListener('hashchange',mercatoLink)
async function start(){
 shop=await api('shop');products=shop.products;loadDrops();render()
 mercatoLink()
 const m=location.hash.match(/^#suivi\/(KR-[A-F0-9]+)\/([a-f0-9]+)$/)
 if(m&&!shop.preview){window.history.replaceState(null,'','/');await statusView({id:m[1],key:m[2]})}
 else if(['#sample','#jeux','#regles','#livraison','#plateau'].includes(location.hash))$(location.hash).scrollIntoView()
}
start().catch(e=>toast(e.message))
