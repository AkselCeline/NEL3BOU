'use strict'
// Une résolution commune à l'atelier, à la démo et aux tests de table.
const Fete=(()=>{
 const marks=[5,10,15]
 // lettre (0,1,2), type, légendes courtes pour les cartes
 const extras=[
  [0,'vocal','A · Fais un vocal fictif +1 ★','قلّد ڤوكال وزيد خانة'],
  [1,'team','B · À plusieurs +1 ★','كي تتلاقاو زيد خانة'],
  [2,'coin','C · La quête +1 ●','اللّمة ترجعلك قطعة'],
  [0,'coin','A · Touiza +1 ●','التويزة ترجعلك قطعة'],
  [1,'pose','B · Prends la pose +1 ★','دير بوز وزيد خانة'],
  [2,'beat','C · Tape un rythme +1 ★','صفّق بالميزان وزيد خانة']
 ]
 const cost=i=>[0,[1,2,1,1,2,1][i%6],[3,3,2,4,4,3][i%6]]
 const effect=i=>extras[(i+Math.floor(i/6)*2)%6]
 function resolve(players,index,input,{guest,activate=[],performed=[]}={}){
  if(players.length===2&&![0,1,2].includes(guest))throw Error('Lettre invitée requise')
  const prices=cost(index),round=Math.floor(index/6),[letter,kind]=effect(index)
  const turns=players.map((p,i)=>{
   let v=input[i],role=p.role??i
   const can=!p.used&&!!activate[i]
   const discount=role===0&&can&&[2,3].includes(round)&&v===2
   let price=prices[v]-(discount?2:0)
   if(price>p.money){price=0;v=0}
   return {role,v,price,can,discount:discount&&v===2}
  })
  return turns.map(({role,v,price,can,discount},i)=>{
   const p=players[i]
   const alone=!(players.length===2&&v===guest)&&!turns.some((t,j)=>i!==j&&t.v===v)
   const power=discount||can&&(role===1&&v!==0&&!alone||role===2&&!alone||role===3&&v===0)
   const extra=letter===v&&(kind==='coin'||(kind==='team'?!alone:!!performed[i]))
   const gain=1+v+Number(alone||power&&role===2)+Number(extra&&kind!=='coin')
   const points=Math.min(24,p.points+gain)
   const crossed=marks.filter(m=>p.points<m&&points>=m).length
   const coins=crossed+Number(extra&&kind==='coin')+(power&&(role===1||role===3)?2:0)
   return {...p,v,alone,price,power,extra,crossed,used:p.used||power,before:p.points,points,money:Math.min(8,p.money-price+coins)}
  })
 }
 return {marks,extras,cost,effect,resolve}
})()
if(typeof module!=='undefined')module.exports=Fete
