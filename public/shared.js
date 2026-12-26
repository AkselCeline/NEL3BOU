'use strict'
const $=q=>document.querySelector(q)
const esc=x=>String(x??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]))
const amount=x=>new Intl.NumberFormat('fr-DZ').format(x)+' DA'
const date=t=>new Date(t).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'})
let timeout
function toast(msg){
 const el=$('.toast')
 const container=$('dialog[open]')||document.body
 container.appendChild(el)
 el.hidden=false;el.textContent=msg
 clearTimeout(timeout);timeout=setTimeout(()=>{el.hidden=true;document.body.appendChild(el)},4800)
}
async function api(url,data){
 const address=url==='shop'&&document.documentElement.hasAttribute('data-preview')?'/catalogue.json':'/api/'+url
 const res=await fetch(address,data===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 const r=await res.json()
 if(!res.ok)throw Error(r.error||'Opération impossible.')
 return r
}
const btn=(a,t,cls='btn dark',extra='')=>`<button type="button" class="${cls}" data-action="${a}" ${extra}>${t}</button>`
const field=(label,k,v='',extra='')=>`<label>${label}<input name="${k}" value="${esc(v)}" ${extra}></label>`
const payment=o=>o.paid?'Payée':o.method==='cash'?'À encaisser à la livraison':o.declared||o.reference?'Virement à contrôler':'Virement attendu'
