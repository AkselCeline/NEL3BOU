'use strict'
// Unités en mm. Les volumes communs à la vue temps réel et à la fabrication sont des ellipsoïdes et des troncs de cône.
function miniature(k){
 const out=[]
 const s=(color,x,y,z,w,h=w,d=w)=>out.push([color,x,y,z,w,h,d,-1])
 const t=(color,x,y,z,r,h,top)=>out.push([color,x,y,z,r,h,r,top])
 const [robe,hair,skin]=[
  ['#06795e','#2a1420','#cc774b'],['#fff2dc','#2b1d20','#b95f36'],
  ['#d51b63','#3c1834','#e49161'],['#16648d','#392322','#ae5839']
 ][k]
 const gold='#ffbd45',dark='#271827',cream='#ffefcf',red='#af202e',violet='#7e237d'
 const base=['#02634e',red,'#b61759','#234d8e'][k]
 t(base,0,.8,0,9,.8,9);t(gold,0,1.8,0,9,.25,8.7);t(base,0,2.38,0,8.7,.45,8)
 const lady=k%2===0
 if(lady){
  t(robe,0,8,0,6.6,5.4,3.8);s(robe,0,12,0,4.7,4.8,4.1)
  t(gold,0,3.5,0,6.38,.35,6.2)
  t(gold,0,10.4,0,5.48,.57,5.1)
  for(let i=0;i<6;i++)s(gold,0,4.7+i*1.1,5.53-i*.51,.6,.77,.68)
 }else{
  for(const a of [-1,1]){
   s(dark,2.5*a,3.7,1.15,2.37,1.49,3.3);s(cream,2.45*a,6,0,2.3,3.8,2.42)
  }
  t(robe,0,10.55,0,5.55,4,4.5);s(robe,0,13,0,4.6,3.6,4.42)
  t(gold,0,7.3,0,5.54,.35,5.5)
  for(let i=0;i<4;i++)s(gold,0,8.7+i*1.4,5.14-i*.18,.55)
 }
 for(const a of [-1,1]){
  s(lady?robe:cream,a*4.85,11.86,0,2.22,3.52,2.63)
  s(skin,a*4.65,10.14,2.61,1.86,1.8,1.83)
  s(gold,a*5.26,10.88,1.5,1.8,.66,1.82)
 }
 s(skin,0,16.3,0,3.6,3.5,3.35)
 s(hair,0,22.58,-.88,7.38,7.28,6.75)
 s(skin,0,21.6,1,6.8,6.51,6.3)
 if(k===0){
  s(cream,0,21,-3.14,7.78,8.32,5.03)
  t(cream,0,11.7,-3.1,5.87,8.65,5.5)
  for(const a of [-1,1]){
   s(hair,a*5.82,23.1,1.58,1.76,4.35,2.9)
   for(let q=0;q<5;q++)s(gold,a*q*1.32,27.5-q*q*.116,4.42-q*.105,.92,1.01,1.06)
  }
  s(gold,0,26.35,5.41,.7,1.17,.85)
  s(robe,0,26.26,6,.47,.65,.46)
 }else if(k===1){
  s(hair,0,17.92,2.41,5.85,3.3,4.37)
  s(skin,0,19.7,3.71,5.05,3.04,3.25)
  t(red,0,28.96,0,5.84,2.72,4.72)
  t(gold,0,26.97,0,5.87,.35,5.72)
  s(dark,0,31.64,0,.87,.54,.87)
  s(dark,4.23,31,0,1.12,.8,.82)
  s(dark,5.02,29.28,0,.9,2.19,1)
  s(cream,0,12,-2.14,6.7,7,5.7)
 }else if(k===2){
  s(violet,0,26,.1,7.92,4.64,6.85)
  s(violet,-4.71,28.14,.6,3.65,2.98,3.2)
  s(gold,-4.35,27.85,4.98,1.3,1.2,1.2)
  for(let i=-2;i<=2;i++)s(gold,i*1.31,25.9+i*.11,6.32-i*i*.12,.58)
  t(gold,0,10.5,5.16,4.68,.56,5.1)
  for(let i=-2;i<=2;i++)s('#d37918',i*1.62,11.54,6.15,.97,1,1.12)
  for(let i=-1;i<=1;i++)s('#f19526',i*1.6,12.7,6,.98,.89,1.05)
 }else{
  s(cream,0,26.83,0,7.6,3.2,6.81)
  t('#e18e4e',0,26.9,0,7.68,.47,7.6)
  t('#93432d',0,8.8,5.5,2.1,3.06,3.44)
  t(gold,0,11.3,5.5,3.41,.43,3.58)
  t(cream,0,11.98,5.5,3.6,.38,3.6)
  t(gold,0,6.14,5.5,2.42,.51,2.23)
 }
 for(const a of [-1,1]){
  s(skin,a*6.38,21.38,1.03,1.15,1.46,1.22)
  if(lady)s(gold,a*6.54,19.5,1.78,.98,1.42,.98)
  s('#fff7e8',a*2.52,22.15,6.38,1.42,1.68,.84)
  s(dark,a*2.38,22.1,6.98,.92,1.23,.56)
  s('#ffffff',a*2.38-.2,22.66,7.41,.26)
  s(hair,a*2.63,24.32,5.79,1.52,.38,.52)
  if(!lady)s(hair,a*1.43,19.95,6.74,1.85,k===3?1.01:.64,.9)
  if(lady)s('#ec7f65',a*3.94,20.44,5.64,.98,.61,.48)
 }
 s(skin,0,21.03,7.07,.91,.86,1.04)
 s(lady?'#951d39':dark,0,18.98,6.44,1.39,.67,.42)
 s(cream,0,19.2,6.76,1.04,.22,.21)
 return out
}
if(typeof module!=='undefined')module.exports=miniature
function paintPawn(canvas,role,spin=-.26){
 const gl=canvas.getContext('webgl',{antialias:true,alpha:true,preserveDrawingBuffer:true})
 if(!gl)return false
 if(!canvas.pipeline){
  const program=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,`attribute vec3 p,n,c;
   varying vec3 normal,col;uniform float turn;
   void main(){
    float u=cos(turn),v=sin(turn);
    mat3 m=mat3(1.,0.,0.,0.,.974,.225,0.,-.225,.974)*mat3(u,0.,-v,0.,1.,0.,v,0.,u);
    vec3 a=m*(p-vec3(0.,15.4,0.));
    gl_Position=vec4(a.x/14.,a.y/18.5,-a.z/42.,1.);
    normal=m*n;col=c;
   }`],[gl.FRAGMENT_SHADER,`precision mediump float;
    varying vec3 normal,col;
    void main(){
     vec3 N=normalize(normal);
     float sun=max(0.,dot(N,normalize(vec3(-.6,.85,.7))));
     float spec=pow(max(0.,dot(N,normalize(vec3(-.38,.44,1.)))),27.);
     float rim=pow(1.-abs(N.z),3.);
     gl_FragColor=vec4(col*(.72+.43*sun+.13*N.y)+vec3(1.,.89,.75)*spec*.23+vec3(.44,.34,.25)*rim,1.);
    }`]]){
   const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader)
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
   gl.attachShader(program,shader)
  }
  gl.linkProgram(program);gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  for(const [i,name] of ['p','n','c'].entries()){
   const loc=gl.getAttribLocation(program,name)
   gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,36,i*12)
  }
  gl.enable(gl.DEPTH_TEST)
  canvas.pipeline={turn:gl.getUniformLocation(program,'turn')}
 }
 const pipe=canvas.pipeline
 if(role!==pipe.role){
  const data=[]
  for(const [hex,x,y,z,w,h,d,r] of miniature(role)){
   const rgb=hex.slice(1).match(/../g).map(a=>parseInt(a,16)/255)
   const steps=r<0?16:3,sides=28
   function point(i,j){
    const ang=Math.PI*2*i/sides,u=Math.cos(ang),v=Math.sin(ang)
    if(r>=0){
     const top=j>=2,a=(j===0||j===3)?0:top?r:w
     return [x+a*u,y+(top?h:-h),z+a*v,u,(w-r)/(2*h),v,...rgb]
    }
    const lat=Math.PI*(j/steps-.5),a=Math.cos(lat)*u,b=Math.sin(lat),c=Math.cos(lat)*v
    return [x+w*a,y+h*b,z+d*c,a/w,b/h,c/d,...rgb]
   }
   for(let i=0;i<sides;i++)for(let j=0;j<steps;j++){
    const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),e=point(i,j+1)
    if(r>=0&&j!==1)for(const v of [a,b,c,e])v.splice(3,3,0,j?1:-1,0)
    data.push(...a,...b,...c,...c,...e,...a)
   }
  }
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW)
  pipe.count=data.length/9;pipe.role=role
 }
 gl.viewport(0,0,canvas.width,canvas.height);gl.uniform1f(pipe.turn,spin)
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,pipe.count)
 return true
}
