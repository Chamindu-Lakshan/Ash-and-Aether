// Four wings surround the long audience hall. Use the same openings for
// the collision model, floor rendering and the interior plan.
function keep191(b,q=null){let top=q?.top??7;
 const start=b.a.length;
 for(let f=(q?.bottom??-4);f<=top;f++){
  let y=5*f,wall=f<0?base191:lime191;
  let box=(x,h,z,w,l,d,c=wall,m=4)=>box9(b,m,c,x,y+h,z,w,l,d);
  box(-15,-.12,0,34,.24,40);
  box(18.5,-.12,0,27,.24,40);
  for(let t of [-1,1])box(3.5,-.12,t*13,3,.24,14);
  if(f===top){
   for(let t of [-1,1]){
    box(t*32,.47,0,.44,.98,40);box(0,.47,20*t,64,.98,.44);
    for(let i=-31;i<32;i+=2)box(i,1.38,20*t,.95,.97,.5)
   }
   break
  }
   furnishings191(b,f);stair191(b,3.5,y,6,2.95,12,5,22);
  box(0,2.5,-20,64,5,.4);
  for(let s of [-1,1]){
   box(32*s,2.5,0,.38,5,40);box(17.5*s,2.5,20,29,5,.42);
   if(f>=0){
    if(s<0)box(0,4.83,20.14,64,.31,.56,base191);
    for(let k of [6,12,18,24,29])panel191(b,k*s,2.43+y,20.26,1.5,2.64,blue191)
   }
   for(let k of [8,18,22]){
    for(let t of [-1,1]){
     for(let [a,l] of [[2.62,2.74],[11,6.5],[18.37,3.25]])
      box(k*s,2.5,t*a,.26,5,l);
     box(k*s,2.5,4.62*t,.26,5,1.26);
     for(let a of [6.5,15.5])box(k*s,4.1,a*t,.28,1.8,2.5)
    }
    box(k*s,4.1,0,.28,1.8,2.5)
   }
   for(let t of [-1,1]){
    for(let v of [2,11])for(let X of [13,27]){
     if(openBay192(q,f,X*s,v*t)){
      box(X*s,4.61,t*v,10,.78,.39,oak9,3);
      for(let j of [-1,1])box(X*s+j*4.07,4.02,t*v,1.82,.46,.41,gold9,5);
      continue
     }
     for(let j of [-1,1])box(X*s+j*3.12,2.5,t*v,3.76,5,.25);
     box(X*s,4.1,t*v,2.5,1.8,.28)
    }
    for(let v of [4.4,12.9])for(let X of [10.6,24.6]){
     let x=X*s,z=v*t,name=f< -4||f>6?"Gallery":roomName191(x,z,f);
     let bed=/suite|Wardrobe|Nursery/.test(name),book=/Library|Records|study|Charts|Runes/.test(name);
     let tint=bed?rose191:f<0?base191:teal191;
     box(x,book?1.75:.47,z,1.72,book?3.5:.94,3.1,dark191,3);
     box(x,book?3.53:.98,z,1.8,.13,3.24,tint,10);
     if(bed)box(x,1.14,z+t,1.53,.24,.75,lime191,10);
     else if(book)for(let i=0;i<5;i++)box(x+s*.9,.4+i*.64,z,.17,.36,2.8,i%2?rose191:gold9,10);
     else if(f===-2)box(x,1.38,z,1.28,.77,1.8,gold9,5);
     else if(f<0){b.mat=3;b.cone(x,y+1,z,.62,.52,1.22,oak9,9)}
     else box(x,1.21,z,.43,.42,.4,light191,6);
     box(x+s*2.46,.012,z+1.6*t,2.6,.02,3.5,tint,10)
    }
   }
   for(let k of [-18,-10,-3,3,10,18]){
    b.mat=4;b.cone(s*6.65,y,k,.44,.33,4.65,wall,10);
    for(let h of [.24,4.66])box(6.65*s,h,k,1.11,.51,1.12,gold9,5);
    box(6.65*s,2.64,k+.47,.19,.61,.24,light191,6)
   }
  }
  if(f)box(0,2.5,20,6,5,.45);
  else{
   box(0,4.63,20,6,.74,.46);arch9(b,0,3.26,20.34,3.15,1.27,gold9,.23);
   for(let i of [0,1,2])box(0,i*.19+.08,-17,5.1-i*.5,.21,4-i*.5,base191);
   for(let s of [-1,1]){
    box(s*1.04,1.12,-17,1.69,1,1.45,blue191,10);
    box(s*1.04,2.2,-17.65,1.69,3.17,.32,rose191,10);
    for(let t of [-1,1])box(s*1.04+t*.78,2.28,-17.5,.2,3.47,.22,gold9,5);
    banner(b,s*4.15,4.85,-19.6,teal191,2.32)
   }
  }
  box(-.1,.016,0,3.35,.025,39.5,f<0?dark191:rose191,10);
  for(let s of [-1,1])box(-.1+1.56*s,.032,0,.065,.016,39.5,gold9,5)
 }
 if(q)crest192(b,q,top*5);else for(let t of [-1,1])for(let s of [-1,1]){
  let x=31.95*s,z=20*t;
  turret191(b,x,0,z,3.85,36+(s*t>0?7:1));
  if(t>0){
   turret191(b,9.52*s,0,z,2.82,39);
   for(let X of [9.52,31.95])banner(b,X*s,27,z+4,teal191,4.51)
  }
 }
 for(let t of [-1,1])banner(b,t*5,10,20.84,rose191,3.18);
 shift191(b,start,480,53,-328)
}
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
  let pond=river191(x,z)||moat191(u,z);
  let path=z<-190?Math.abs(u)<5||Math.abs(z+278)<1.6||Math.abs(z+231)<2||inKeep191(x,z,5):routes.find(p=>line191(p.x,p.z,p.X,p.Z,x,z)<p.w/2+.01);
  b.mat=pond?.37:path?2:1;
  let c=pond?hex(0x449ca8):path?hex(path.rank===3?0x998a76:0x84796b):hex(z<360?0x718143:0x728f47);
  b.quad(grid[i][j],grid[i][j+1],grid[i+1][j+1],grid[i+1][j],col(c,.945+.08*hash(x,z)))
 }
 for(let a of lots191)if(b.owns(a.x,a.z))home191(b,a);
 for(let q of stones191)streetProp191(b,...q);
 for(let q of foliage191)streetProp191(b,...q);
 if(z0<-144){
  for(let p of walls191)curtain191(b,p);
  for(let p of spires191)if(b.owns(p.u+480,p.z))bastion191(b,p);
  garden191(b);
  if(b.owns(480,-328))keep191(b)
 }
 boulevard191(b);spawnBank191(b,key);
 let older=colliders.length;
 for(let s of [-1,1])if(b.owns(480+s*13,215))barrier192(b,480+s*13,height(480+s*13,215),215,4,s>0?2.11:1.2,.58,s<0);
 chunks.set(key,{mesh:b.mesh(),colliders:colliders.slice(older),nodes9:[],royal191:b.owns(480,-328)})
}
