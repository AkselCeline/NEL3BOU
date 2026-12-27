'use strict'
// Trois tours guidés indépendants. Les recettes intégrales restent dans l’atelier.
const cookExamples=[
 ['Couscous','كسكس','CLVP','CLA','VSACP','P','A','i8','Yemma','L','d0'],
 ['Rechta','رشتة','CLV','CSA','LPASC','V','S','i10','Ammi Saïd','V','d1'],
 ['Kalb el louz','قلب اللوز','CCSA','CLV','CSPVL','A','L','i9','Amine','S','d15']
]
const pantry={C:'Céréales',L:'Légumes',V:'Viande',P:'Légumineuses',S:'Sucré',A:'Amandes'}
function food(key){
 return `<span><img src="/b-i${'CLVPSA'.indexOf(key)}.webp" alt="${pantry[key]}">${key} · ${pantry[key]}</span>`
}
let kitchen
function bennaChallenge(index=0){
 kitchen={index,hand:[...cookExamples[index][3]],picked:[],result:'',deal:false}
 return cookView()
}
function cookView(){
 const {index,hand,picked,result,deal}=kitchen
 const [name,dz,code,,shelf,need,offer,face,guest,wish,dish]=cookExamples[index]
 let spare=hand.join('')
 for(const k of code)spare=spare.replace(k,'')
 const ready=hand.length-spare.length===code.length
 const next=btn('recipe:'+((index+1)%3),'Autre plat','btn outline')
 const again=btn('recipe:'+index,'Réessayer','btn dark')
 const title=`<small>BENNA　/　TOUR GUIDÉ ${index+1} SUR 3</small>
 <div class="orderPic"><img src="/b-${dish}.webp" alt=""><div><h3>${name}</h3><bdi lang="ar-DZ" dir="rtl">${dz}</bdi></div></div>
 <div class="need">${[...code].map(food).join('')}</div>
 <p class="guest"><img alt="" src="/b-${face}.webp">${guest} veut ${pantry[wish]} · +2 ★</p>`
 if(result==='done')return title+`<h3>بالصّحة !　+${code.length===4?7:5} ★</h3><p>${code.length===4?5:3} pour le plat, 2 pour ${guest}. ${deal&&!spare.includes(need)?'Tu as utilisé la carte reçue, ton partenaire pioche un ingrédient.':'Tu avais déjà les ingrédients nécessaires.'}</p>${again} ${next}`
 const inventory=`<p>Ta main</p><div class="need">${hand.map(food).join('')}</div><small>La cocotte remplace un ingrédient manquant, une seule fois par plat.</small>`
 if(picked.length<2)return title+inventory+`<strong>Marché · Choisis ${2-picked.length} ingrédient${picked.length?'':'s'}</strong>
 <div class="pantry">${[...shelf].map((k,i)=>btn('cook:'+i,food(k),'',picked.includes(i)?'disabled':'')).join('')}</div>
 <p>${index===0?"Essaie Viande et Légumineuses pour servir sans échange.":"Tu pourras obtenir "+pantry[need]+" par échange."} Marché simplifié, sans renouvellement.</p>${next}`
 if(!result)return title+inventory+`<p>Ton voisin accepte ${pantry[offer]} contre ${pantry[need]}. L’échange est gratuit. Tu peux encore servir ce tour-ci.</p>${btn('offer:yes','Donner '+pantry[offer]+' contre '+pantry[need])} ${btn('offer:no','Refuser','btn outline')}`
 return title+inventory+(ready?btn('serve','Servir le plat · قدّم الطبق'):`<p>${deal?'Échange réussi. ':'Offre refusée. '}Il te manque encore un symbole. Essaie une autre combinaison au marché.</p>${again}`)+' '+next
}
function cookUpdate(){
 const c=$('#sample.chef .testcard')
 if(!c)return
 c.innerHTML=cookView()
 const b=c.getBoundingClientRect()
 if(b.top<70||b.bottom>innerHeight)c.scrollIntoView({block:'center',behavior:'instant'})
}
function bennaStart(n){bennaChallenge(+n);cookUpdate()}
function bennaPick(n){
 if(kitchen.picked.length>=2||kitchen.picked.includes(+n))return
 kitchen.hand.push(cookExamples[kitchen.index][4][+n])
 kitchen.picked.push(+n);cookUpdate()
}
function bennaTrade(answer){
 if(kitchen.result||kitchen.picked.length!==2)return
 const guest=cookExamples[kitchen.index]
 kitchen.deal=answer==='yes'
 if(kitchen.deal)kitchen.hand[kitchen.hand.indexOf(guest[6])]=guest[5]
 kitchen.result='offered';cookUpdate()
}
function bennaServe(){kitchen.result='done';cookUpdate()}
