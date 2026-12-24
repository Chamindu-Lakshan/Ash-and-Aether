// Landmark silhouettes and street furniture. Architecture is built into the
// owning static tile, so it adds no per-frame object traversal.
function embellish191(b,a){
 let w=a.w/2,d=a.d/2,h=a.n*3.6,s=a.seed;
 if(a.label==='Sun basilica'){
  const rise=h+3;
  b.mat=4;b.cone(0,rise,0,4.32,4.2,5,lime191,12);
  b.mat=5;b.sphere(0,rise+4.9,0,4.61,4.59,4.61,gold9,14,9);
  b.cone(0,rise+9,0,.4,.05,3.4,gold9,9);
  for(let t of [-1,1]){
   turret191(b,t*8,h-1.8,-1.2,2.4,10);
   arch9(b,t*4.5,3.7,d+2.3,1.28,2.16,lime191,.28)
  }
 }else if(a.label==='Grand library'||a.label==='Ducal court'||a.label==='Embassy'){
  for(let t of [-1,1])for(let k=0;k<3;k++){
   let x=(2.5+k*3)*t;
   b.mat=4;b.cone(x,0,d+2.81,.33,.21,6.5,lime191,7);
   b.cone(x,6.5,d+2.81,.22,.44,.48,gold9,8)
  }
  box9(b,4,lime191,0,7.14,d+1.76,18,.49,3.84);
  roof191(b,0,7.42,d+1.74,9.32,2.26,2.34,blue191,lime191,true)
 }else if(a.label==='Watch house'||a.label==='Council hall'){
  turret191(b,-w*.61,h-1,-.5,2.67,8);
  b.mat=5;b.sphere(-w*.61,h+5.22,2,1.22,1.22,.11,gold9,10,7)
 }else if(/inn|guild/i.test(a.label)){
  for(let t of [-1,1])banner(b,t*(w-1),h-.61,d+.39,rose191,1.17)
 }
 if(w<8&&s%5===0){
  box9(b,3,dark191,0,2.87,d+1.74,2*w+.22,.28,.32);
  for(let t of [-1,1]){
   box9(b,3,oak9,t*(w-.39),1.47,d+1.74,.27,2.94,.25);
   box9(b,4,lime191,t*(w-.39),.33,d+1.74,.51,.69,.5)
  }
 }
 for(let t of [-1,1]){
  let x=t*w*.58;
  for(let k=0;k<a.n;k++){
   box9(b,3,dark191,x,1.8+k*3.6,-d-.15,1.18,1.64,.12);
   box9(b,6,light191,x,1.8+k*3.6,-d-.23,.91,1.34,.03)
  }
  if(s%3===1||a.n===1){
   box9(b,3,oak9,x,.34,d+2.64,1.76,.68,.54);
   for(let j=-1;j<=1;j++)plant17(b,x+j*.49,.58,d+2.63,.86,1.15,j*.26,landFlower17(4))
  }
 }
}
function boulevard191(b){
 let hedge=hex(0x386043),border=hex(0xb4a387);
 for(let s of [-1,1]){
  for(let z of [-174,-162,-152,-135,-92,-72,-56,-42,-25,7,28,41,55,79,92,125,142,155,172,202,230,244,257,298,327,356,403,448]){
   let x=480+axis191(z)+s*8.32,y=height(x,z);
   if(!b.owns(x,z)||lotAt191(x,z,2.6))continue;
   if(z<-147||steps191.some(a=>Math.abs(a-z)<12)){
    box9(b,4,base191,x,y+1.25,z,.76,4.29,.84);
    box9(b,4,border,x,y+3.41,z,1.03,.29,1.16);
    b.mat=5;b.cone(x,y+3.55,z,.48,0,1,gold9,7);
    banner(b,x-s*1.29,y+3.49,z+.26,teal191,1.66)
   }else if(Math.abs(z-68)>8){
    box9(b,4,border,x,y+.22,z,2.47,.47,2.38);
    box9(b,1,hedge,x,y+.48,z,2.27,.32,2.17);
    bough17(b,x,y+.59,z,5.2+hash(x,z)*1.46,4)
   }
  }
  for(let t of steps191){
   for(let j=-11;j<=11;j+=2){
    let z=t+j,x=480+axis191(z)+s*9.44;
    if(!b.owns(x,z)||lotAt191(x,z,1.5))continue;
    let y=height(x,z);
    box9(b,4,border,x,y-.51,z,1.1,1.91,2.04);
    box9(b,1,hedge,x,y+.52,z,1.08,.31,2.03)
   }
  }
  for(let z of [-241,-226,-215]){
   let x=480+s*13;if(!b.owns(x,z))continue;
   bough17(b,x,53,z,6.85,4);
   box9(b,1,hedge,x,53.38,z,3.5,.79,2.53);
   for(let j of [-1,0,1])plant17(b,x+j,53.7,z,1.2,1.49,0,landFlower17(4))
  }
 }
 for(let y of yards10.slice(10))if(b.owns(y.x,y.z)){
  let x=y.x-5,z=y.z;
  box9(b,3,dark191,x,height(x,z)+1.91,z,.22,3.96,.23);
  banner(b,x+.74,height(x,z)+3.68,z,blue191,1.41)
 }
}
function marks191(out){
 if(!city191()||inKeep191()||P.lift191)return;
 let count=0;
 for(let a of lots191){
  if(count>=3||dist(P,a.entry)>16||['Residence','Townhouse'].includes(a.label))continue;
  if(local191(a,P.x,P.z)[1]<a.d/2)continue;
  let p=project(a.entry.x,height(a.x,a.z)+3.33,a.entry.z);
  if(!p||p[0]<50||p[0]>innerWidth-50||p[1]<105||p[1]>innerHeight-130)continue;
  out.push('<span class="label9" style="left:'+p[0]+'px;top:'+p[1]+'px">'+a.label+'</span>');count++
 }
}
function furnishings191(b,f){
 const y=f*5;
 if(f===0||f===2||f===5){
  for(let t of [-1,1]){
   for(let z of [-12,-4,4,12]){
    box9(b,3,dark191,7.28*t,y+4.68,z+.56,1.7,.15,.17);
    banner(b,6.69*t,y+4.67,z+.56,f===2?rose191:teal191,1.52);
    box9(b,3,dark191,6.67*t,y+.41,z,1.17,.87,2.13);
    box9(b,10,rose191,6.67*t,y+.89,z,1.22,.21,2.18)
   }
   for(let z of [-11,0,11]){
    b.mat=5;b.cone(t*3.22,y+3.9,z,.79,.58,.24,gold9,9);
    b.cone(t*3.22,y+4,z,.07,.07,1,dark191,5);
    for(let j=0;j<6;j++)box9(b,6,light191,t*3.22+.68*Math.cos(j*PI/3),y+4.25,z+.68*Math.sin(j*PI/3),.16,.48,.16)
   }
  }
 }else if(f<0){
  for(let t of [-1,1]){
   for(let z of [-18,-10,-3,3,10,18]){
    let x=t*6.68;
    box9(b,4,base191,x,y+1.75,z,1.59,3.56,1.3);
    box9(b,5,gold9,x,y+2.15,z+.71,.5,.33,.48);
    box9(b,6,f===-4?hex(0x62dbdc):light191,x,y+2.57,z+.83,.22,.67,.24)
   }
   if(f===-2)for(let j=0;j<12;j++)box9(b,5,dark191,t*(7.82+j*.86),y+2.2,-17,.16,4.57,.19)
  }
  if(f===-4){
   b.mat=5;b.cone(27,y,-16,.76,.45,1.29,gold9,8);
   b.mat=6;b.sphere(27,y+1.73,-16,.51,.53,.46,hex(0x76eee3),7,4)
  }
 }else if(f===6){
  for(let t of [-1,1]){
   b.mat=5;b.sphere(t*4,y+2.8,-12,1.14,1.14,1.14,blue191,10,7);
   cord(b,Array.from({length:21},(_,i)=>[t*4+1.45*Math.cos(i*PI/10),y+2.8+.48*Math.sin(i*PI/10),-12+1.43*Math.sin(i*PI/10)]),.07,gold9,4)
  }
 }
}
