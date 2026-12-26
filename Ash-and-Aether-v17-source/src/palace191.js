function keep191(b,q){buildKeep193(b,plans193[q?.k.i??4])}
function waterGarden191(b,x,y,z){
 b.mat=4;b.cone(x,y,z,2.56,2.56,.52,base191,16);
 b.mat=.37;b.cone(x,y+.51,z,2.31,2.31,.12,hex(0x4bb0bf),16);
 b.mat=4;b.cone(x,y+.6,z,.64,.29,2.23,lime191,10);
 for(let i of [1,2]){
  b.cone(x,y+i+.41,z,.36,1.7-i*.38,.51,lime191,13);
  for(let j=0;j<6;j++){
   let dx=Math.cos(j*PI/3),dz=Math.sin(j*PI/3);
   cord(b,[[x+dx*.7,y+i+.96,z+dz*.7],[x+dx*1.38,y+i+1.23,z+dz*1.38],[x+dx*1.91,y+.55,z+dz*1.91]],.041,hex(0x97dae2),5)
  }
 }
}
function garden191(b){
 for(let s of [-1,1])for(let X of [16,34]){
  let x=480+s*X,z=-279;
  if(!b.owns(x,z))continue;
  if(X===16)waterGarden191(b,x,53,z);
  for(let j of [-1,1]){
   box9(b,1,hex(0x45713e),x,53.51,z+j*5,13,1.03,.89);
   box9(b,1,hex(0x385d36),x+6*j,53.41,z,.93,.92,7);
   for(let k=-5;k<=5;k++)plant17(b,x+k,54,z+5*j,.91,1.12,k*.87,landFlower17(4));
   bough17(b,x+7*j,53,z+5.6*j,4.7,4)
  }
  if(X===34){
   for(let j=0;j<6;j++)box9(b,4,lime191,x+Math.cos(j*PI/3)*3,54.75,z+Math.sin(j*PI/3)*3,.33,3.5,.33);
   b.mat=3;b.cone(x,56.5,z,4.1,.13,3.61,teal191,8)
  }
 }
 for(let s of [-1,1])for(let z of [-211,-224,-240,-269,-284,-302]){
  let x=480+6*s;if(!b.owns(x,z))continue;
  box9(b,4,base191,x,54.84,z,.54,3.71,.54);
  lantern(b,x,57,z,1);banner(b,x+1.1*s,56.59,z+.34,rose191,1.56)
 }
}
function streetProp191(b,u,z,type){
 let x=u+480;if(!b.owns(x,z))return;
 let y=height(x,z);
 if(type==='bridge'){
  for(let i=-14;i<=14;i++){
   let Y=height(x+i,z);
   box9(b,3,oak9,x+i,Y+.06,z,1.03,.26,12);
   for(let s of [-1,1])box9(b,4,lime191,x+i,Y+.56,z+5.91*s,1.04,1.28,.56)
  }
 }else if(type==='curtain'||type==='south'){
  let w=type==='south'?11:2,d=w===11?2:6.2;
  box9(b,4,base191,x,y+2,z,w,7.4,d);
  for(let k=-2;k<=2;k++)box9(b,4,lime191,x+k*w/5,y+6,z+k*d/5,1,.89,1);
 }else if(type==='lamp'){
  box9(b,3,dark191,x,y+1.47,z,.2,3.05,.2);lantern(b,x,y+3.32,z,.89)
 }else if(type==='stall'){
  for(let s of [-1,1])box9(b,3,oak9,x+1.89*s,y+1.34,z,.14,2.68,.14);
  box9(b,3,dark191,x,y+.5,z,3.7,.95,1.84);
  for(let i=-3;i<=3;i++){
   box9(b,10,i%2?lime191:u>0?rose191:blue191,x+i*.57,y+2.55,z,.57,.23,2.47);
   b.sphere(x+i*.46,y+1.07,z,.23,.22,.23,i%2?gold9:rose191,5,3)
  }
 }else if(type==='fountain')waterGarden191(b,x,y,z);
 else if(type==='mill'){
  turret191(b,x,y,z,3.6,10);
  for(let s of [-1,1])for(let t of [-1,1])cord(b,[[x,y+7,z+4],[x+4*s,y+7+t*4,z+4]],.42,pale9,4)
 }else if(type==='orchard'){if(!lotAt191(x,z,2))bough17(b,x,y,z,4.21,4)}
 else if(!lotAt191(x,z,2))for(let k=-6;k<=6;k++)box9(b,1,hex(0xb19a43),x+k*1.22,y+.33,z,.69,.74,4.21)
}
function chunk191(cx,cz){
 const b=new MeshBuilder(),x0=cx*48,z0=cz*48,key=cx+','+cz;
 b.owns=(x,z)=>x>=x0&&x<x0+48&&z>=z0&&z<z0+48;
 const routes=paved191.filter(a=>Math.max(a.x,a.X)>x0-20&&Math.min(a.x,a.X)<x0+68&&Math.max(a.z,a.Z)>z0-20&&Math.min(a.z,a.Z)<z0+68);
 let grid=[];
 for(let x=x0;x<=x0+48;x+=2){
  let row=[];grid.push(row);
  for(let z=z0;z<=z0+48;z+=2)row.push([x,height(x,z),z])
 }
 for(let i=0;i<24;i++)for(let j=0;j<24;j++){
  let x=x0+2*i+1,z=z0+2*j+1,u=x-480;
  if(inKeep191(x,z))continue;
  let pond=river191(x,z);
  let path=z<-190?Math.abs(u)<5||Math.abs(z+278)<1.6||Math.abs(z+231)<2||inKeep191(x,z,5):routes.find(p=>line191(p.x,p.z,p.X,p.Z,x,z)<p.w/2+.01);
  b.mat=pond?.37:path?2:1;
  let c=pond?hex(0x449ca8):path?hex(path.rank===3?0x998a76:0x84796b):hex(z<360?0x718143:0x728f47);
  b.quad(grid[i][j],grid[i][j+1],grid[i+1][j+1],grid[i+1][j],col(c,.945+.08*hash(x,z)))
 }
 for(let a of lots191)if(b.owns(a.x,a.z))home191(b,a);
 for(let q of stones191)streetProp191(b,...q);
 for(let q of foliage191)streetProp191(b,...q);
 if(z0<-144){
  drawMoatM(b,4);
  let skin=b.a.length;
  for(let p of walls191)curtain191(b,p);
  for(let p of spires191)if(b.owns(p.u+480,p.z))bastion191(b,p);
  clad193(b,skin,4);garden191(b);
  if(b.owns(480,-328))keep191(b)
 }
 boulevard191(b);spawnBank191(b,key);
 let older=colliders.length;
 for(let s of [-1,1])if(b.owns(480+s*13,215))barrier192(b,480+s*13,height(480+s*13,215),215,4,s>0?2.11:1.2,.58,s<0);
 chunks.set(key,{mesh:b.mesh(),colliders:colliders.slice(older),nodes9:[],royal191:b.owns(480,-328)})
}
