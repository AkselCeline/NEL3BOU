'use strict'
// La vitrine 3D fonctionne aussi sans réseau ni outils de développement.
const collections={
 wach:{title:'Wach Teqsed ?',slogan:'واش تقصد؟ نعرفك من صوتك!',kind:'Voix et déduction',names:['C’est bon','En bas','En avance']},
 souk:{title:'Souk',slogan:'السوق · شكون الشاطر فالسومة؟',kind:'Troc et stratégie',names:['Oranges','Dattes','Olives']},
 benna:{title:'BENNA',slogan:'البنّة · شكون يطيّب خير؟',kind:'Cuisine et troc',names:['Couscous','Yemma','Les cousins']},
 el3ers:{title:'EL 3ERS',slogan:'العرس · شكون يدير أحلى عرس؟',kind:'Plateau et bluff',names:['Imprévu','Choix','Personnage']},
 original:{title:'Original',slogan:'شكون يفهم في البالون؟',kind:'Quiz et mimes',names:['Dzair','Monde','Défi']},
 mercato:{title:'Mercato',slogan:'شكون يشري؟ شكون يبيع؟',kind:'Stratégie',names:['Joueur','Coulisses','Tactique']},
 houma:{title:'Houma',slogan:'شكون يقرا لعب صاحبو؟',kind:'Bluff',names:['Petit pont','Centre','Frappe']},
 excuses:{title:'Excuses',slogan:'ألف سبّة · واش هي حجّتك؟',kind:'Impro et humour',names:['Situation','Mot','Défi']}
}
let mounted
function showcase(p){
 const info=collections[p.style]
 document.body.dataset.color=p.style
 $('.pitch h1').innerHTML=p.id==='wach'?'<span>Wach</span> <em>Teqsed ?</em>':p.id==='el3ers'?'<span>EL</span> <em>3ERS</em>':p.id==='excuses'?'1000 <em>Excuses</em>':p.name.startsWith('KORAA ')?'Koraa <em>'+esc(p.name.slice(6))+'</em>':esc(p.name)
 $('.pitch .darija').textContent=info.slogan
 $('.pitch .lead').textContent=guides[p.id]?.goal||p.description
 $('.pitch .calls').innerHTML=btn('add:'+p.id,p.stock?symbol('bag')+'Ajouter · '+amount(p.price):'Épuisé','btn lime',p.stock?'':'disabled')+btn('guide:'+p.id,symbol('play')+'Comment jouer ?','btn clear')
 $('.pitch .calls').insertAdjacentHTML('beforeend',`<a class="playNow" href="/partie.html#${p.id}">Joue ta première partie avec moi</a>`)
 $('.pitch .specs').innerHTML=[p.players+' joueurs',p.time,p.count+' cartes'].map((k,i)=>'<span>'+symbol(['users','time','deck'][i])+esc(k)+'</span>').join('')
 $('#display').setAttribute('aria-label',p.name+' · glissez ou utilisez les flèches pour tourner la boîte')
}
function releaseGallery(){if(mounted){mounted();mounted=null}}
function preview(id){
 const p=product(id)
 if(!p)return
 const backs={wach:Array(3).fill('wach-dos'),souk:Array(3).fill('souk-dos'),benna:['b-dos0','b-dos1','b-dos2'],el3ers:['el-dos0','el-dos1','el-dos2'],excuses:['ex-s','ex-m','ex-d'],original:['green','blue','orange'],houma:['dribble','centre','frappe'],mercato:['merc-j','merc-c','merc-t']}[p.style]
 const items=collections[p.style].names.map((alt,i)=>({src:'/'+(p.style==='excuses'?['ex-s-face','ex-m-face','ex-d-face'][i]:p.style+i)+'.webp',alt,href:'#apercu-'+i}))
 releaseGallery()
 drawerTitle(p.name,`<div class="gallery">
 <p>Choisis une carte pour l’agrandir.</p>
 <div id="dropHost"></div><div class="nativeFan">${items.map(({src,alt},i)=>`<button data-action="pick:${i}" aria-label="${esc(alt)}" style="--i:${i-1}"><img src="${src}" alt="${esc(alt)}"></button>`).join('')}</div>
 <div id="magnify" hidden data-backs="${backs.join(',')}"><button class="flipFrame" aria-label="Retourner la carte" data-action="flip"><span><img alt=""><img alt="Dos de la carte"></span></button><button class="btn dark" data-action="flip">Voir le dos</button> <button class="btn outline" data-action="mini">Retour aux cartes</button></div>
 <div id="pickLinks">${items.map((item,i)=>btn('pick:'+i,item.alt,'btn outline')).join('')}</div>
 ${btn('learn:'+id,'Voir les règles','btn dark expand')}</div>`)
 const host=$('#dropHost')
 host.onclick=e=>{
  const a=e.target.closest('a')
  if(a){e.preventDefault();actions.pick(a.hash.split('-').pop())}
 }
 if(window.mountKoraaFan&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  try{mounted=window.mountKoraaFan(host,items,()=>host.closest('.gallery')?.classList.add('official'))}catch{releaseGallery()}
 }
}
function magnify(n){
 const gallery=$('.gallery'),source=gallery.querySelectorAll('.nativeFan img')[n]
 const full=$('#magnify')
 full.hidden=!source;gallery.classList.toggle('zoom',!!source)
 if(source){
  full.querySelector('img').src=source.src
  full.querySelector('img').alt=source.alt
  full.querySelectorAll('img')[1].src='/'+full.dataset.backs.split(',')[n]+'.webp'
  full.classList.remove('flipped')
  full.querySelector('.dark').textContent='Voir le dos'
  full.querySelector('button').focus()
 }
}
function loadDrops(){
 if(!shop.drops)return
 const css=document.createElement('link'),js=document.createElement('script')
 css.rel='stylesheet';css.href='/drops.css';js.src='/drops.js'
 js.onload=()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)window.mountKoraaButton?.($('#chromePeek'))}
 document.head.append(css,js)
}
const samples=[["Tu es au mariage sans invitation. Et tu es sur toutes les photos.","رحت للعرس بلا عرضة وزدت خرجت في كامل التصاور.",["Poule · دجاجة","Taxi · طاكسي","WhatsApp · واتساب"],"Choisis un témoin. Il confirme ton histoire en une phrase, puis tu conclus.","خيّر شاهد يأكّد حكايتك بجملة وانت كمّل."],["Yemma te croit à la bibliothèque. La télé vient de te filmer dans le virage.","يمّاك تحسبك فالمكتبة والتلفزيون جابك فالڤيراج.",["Cadenas · كادنا","Billet de 200 DA · ورقة تاع ميتين","Mouton · كبش"],"Annonce ta mésaventure comme au journal télévisé.","قدّم واش صرالك كيما فنشرة الأخبار."],["Tu as envoyé à ton oncle le vocal où tu imites sa façon de dire « sahha ».","بعثت لعمّك الڤوكال وين راك تقلّدو كي يقول «صحّا».",["Pastèque · دلّاعة","Bourek · بوراك","Coussin · مخدّة"],"Invente une autre excuse avec un des trois mots.","بدّل السبّة واستعمل كلمة من الثلاثة."],["Tout le cortège a suivi ta Clio blanche. Tu allais acheter du lait.","الكورتيج كامل تبع الكليو البيضا تاعك، وانت رايح تشري الحليب.",["Gant · ڨان","Mariage · عرس","Fourmi · نملة"],"Raconte la fin comme un but à la dernière minute.","عاود النهاية كيما معلّق على بيت فالدقيقة لخرة."],["Tu as rendu à la voisine son assiette vide. Toute la cage d'escalier en parle.","رجّعت للجارَة طبسيلها فارغ، الدروج كامل يهدرو عليك.",["Anniversaire · عيد الميلاد","Clés · سوارت","Facteur · فاكتور"],"Fais semblant de laisser un message à ta tante. Pas de vrai téléphone.","دير روحك تبعث ڤوكال لخالتك بلا تليفون."],["Tu as réclamé la VAR au match de la houma. Le seul témoin est le chat du gardien.","طلبت الڤار فماتش الحومة، غير قطّ الڨارديان شاف اللقطة.",["Vélo · بيكلا","Montre · ساعة","Sachet · شكارة"],"Les deux voisins posent chacun une question courte. Réponds aux deux.","الجيران تاعك كلّ واحد يسقسي سؤال قصير. جاوبهم بالزوج."]]
let clock,example=0
function exPreview(index=0,phase=0){
 clearInterval(clock);example=index
 const [fr,dz,words,twist,ar]=samples[index]
 return `<small>${phase?'LE DÉFI · 15 S':'LA SITUATION · 30 S'}</small><h3 lang="ar-DZ" dir="rtl">${phase?ar:dz}</h3>
 <p>${phase?twist:fr}</p><div class="wordset">${words.map(w=>'<b>'+w+'</b>').join('')}</div>
 <div id="timerZone">${btn('startEx:'+phase,phase?'Lancer les 15 secondes':'Lancer les 30 secondes')}</div>
 ${btn('nextEx','Autre situation','quiet')}`
}
function runTimer(phase){
 const duration=phase?15:30,end=Date.now()+duration*1000
 const zone=$('#timerZone')
 const advance=phase?btn('voteEx','Passer au vote'):btn('twistEx','Révéler le défi')
 zone.innerHTML=`<output role="timer"></output>${advance}`
 clearInterval(clock)
 function tick(){
  const left=Math.max(0,Math.ceil((end-Date.now())/1000))
  zone.querySelector('output').textContent=left?left+' s':'Temps écoulé !'
  if(!left)clearInterval(clock)
 }
 clock=setInterval(tick,200);tick()
}
function voteEx(){
 clearInterval(clock)
 $('#sample .testcard').innerHTML=`<small>AU PUBLIC DE VOTER</small><h3 dir="rtl" lang="ar-DZ">صدّقتوه؟</h3><p>Trois mots à temps = 1 point. Fermez les yeux, votez avec le pouce, puis ouvrez les yeux ensemble. Plus de la moitié de oui = 1 point de plus.</p><p lang="ar-DZ" dir="rtl">نقطة للثلاث كلمات. غمّضو عينيكم وصوّتو بصبعكم. كثر من النص نعم تزيد نقطة.</p>${btn('nextEx','Nouvelle situation')}`
}
function tiltProducts(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 document.querySelectorAll('.product-art').forEach(el=>{
  el.addEventListener('pointermove',e=>{
   if(reduced.matches||e.pointerType!=='mouse')return
   const r=el.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height
   el.style.setProperty('--tiltX',(0.5-v)*19+'deg')
   el.style.setProperty('--tiltY',(u-.5)*27+'deg')
   el.style.setProperty('--shine',100*u+'%')
  })
  el.addEventListener('pointerleave',()=>{el.style.cssText=''})
 })
}
