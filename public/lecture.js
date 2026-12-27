'use strict'
function langues(){
 return 'Les règles de '+products.filter(p=>p.rules.every(r=>r[1].includes(' ⟡ '))).map(p=>p.name).join(', ')+' sont disponibles en français et en darija. Pour KORAA Original, les questions sont en darija avec des repères en français.'
}
function ficheLink(p){
 const d=guides[p.id]
 return d?`<a class="detailLink" href="${d.url}">Fiche du jeu · ${d.age}+ à tester　↗</a>`:''
}
function simpleGuide(p){
 const el=document.querySelector('#simple')
 el.innerHTML=guides[p.id]?'<a class="playNow" href="/partie.html#'+p.id+'">Joue ta première partie avec moi</a><a class="stepLink" href="/apprendre.html#'+p.id+'">Apprendre pas à pas　·　خطوة بخطوة →</a>'+guides[p.id].html:''
 if(el.innerHTML)el.insertAdjacentHTML('beforeend',`<div class="goRow"><button data-action="tryGame">Essayer un tour →</button><a href="${guides[p.id].url}">Voir le contenu de la boîte</a></div>`)
}
function lazyArt(){
 const video=document.querySelector('video[data-poster]')
 if(video){
  const media=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){video.poster=video.dataset.poster;media.disconnect()}},{rootMargin:'240px'})
  media.observe(video)
 }
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   const el=entry.target
   observer.unobserve(el)
   el.outerHTML=model(product(el.dataset.id))
  }
 },{rootMargin:'160px'})
 document.querySelectorAll('.lazy-model').forEach(el=>observer.observe(el))
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-choice],button[data-lang]')
 if(!button)return
 const lang=button.dataset.lang
 const group=button.parentElement
 for(const el of group.querySelectorAll('button'))el.setAttribute('aria-pressed',String(el===button))
 if(lang){button.closest('.learn').dataset.language=lang;return}
 const quiz=button.closest('.check')
 const ok=button.dataset.choice===quiz.dataset.answer
 quiz.querySelector('output').textContent=(ok?'Bien joué ! ':'Essaie encore. ')+quiz.dataset.why
})
