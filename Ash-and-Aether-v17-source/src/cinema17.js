// Short in-engine crane shot. The player and clock stay anchored to the same field.
let reel17=null;
function tour17(f){
 if(modal||reel17||P.room||arena||!land9()||riding10()||work10||swing||!f||!f.city19&&!f.palace&&Math.hypot(P.x-f.x,P.z-f.z-11.6)>4.7)return;
 clearKeys12();drag=null;centerSky11();lockId='';focus=null;
 $("plan18").hidden=!f.ward;
 reel17={f,t:0,duration:9,yaw,pitch};modal='scenic17';
 document.body.classList.add('scenic17');$('hud').inert=true;$('labels').innerHTML='';
 $('reelName17').textContent=f.name;$('reelSub17').textContent=f.palace||f.city19?f.description:f.ward?'Royal ward · Gatehouse, gardens and keep':(f.hamlet?'Island farms':realms9[f.i].name)+'  ·  '+provinces17[f.i][0];
 $('reel17').hidden=false
}
function stopTour17(){
 if(!reel17)return;
 yaw=reel17.yaw;pitch=reel17.pitch;reel17=null;modal='';document.body.classList.remove('scenic17');
 $('hud').inert=false;$('reel17').hidden=true;clearKeys12();worldCache='';updateHUD()
}
function reelStep17(dt){
 let s=reel17;s.t+=dt;worldTime+=dt;
 for(let a of actors)if(a.field17===s.f.id&&a!==buddy&&!a.away){
  a.moving=false;mind17(a,dt,dist(a,P));advanceBody7(a,dt)
 }
 if(s.t>=s.duration)return stopTour17();
 render()
}
function lens17(pos,aim){
 if(reel17){
  let {f,t,duration}=reel17,u=t/duration;
  // Ease into a lateral sweep, cross above the rows and descend to the market lane.
  let fade=smooth(clamp(u*5,0,1))*smooth(clamp((1-u)*5,0,1));
  if(f.city19){
   let r=f.village?28:43,a=(u-.5)*1.55;
   return [lerp7(pos,[f.x+r*Math.sin(a),r*(.91+.58*Math.sin(PI*u)),f.z-r*Math.cos(a)],fade),lerp7(aim,[f.x,2.4,f.z+2],fade)]
  }
  if(f.palace){
   const angle=(u-.5)*1.8;
   return [lerp7(pos,[f.x+52*Math.sin(angle),31+22*Math.sin(u*PI),f.z-59*Math.cos(angle)],fade),lerp7(aim,[f.x,5,f.z],fade)]
  }
  if(f.ward){
   const a=(u-.5)*1.6;
   const to=[f.x+Math.sin(a)*18,16+15*Math.sin(u*PI),f.z+21+4*Math.cos(a)];
   return [lerp7(pos,to,fade),lerp7(aim,[f.x,8,f.z+4],fade)]
  }
  let X=f.x-12+u*25,Z=f.z+17-10*u;
  let lift=3.7+8.4*Math.sin(u*PI),to=[X,lift,Z],look=[f.x+u*4-2,1.6,f.z-4-u*6];
  return [lerp7(pos,to,fade),lerp7(aim,look,fade)]
 }
 if(work10?.a.field!=null){
  let u=work10.age/work10.duration,e=Math.sin(u*PI)**2;
  let v=playerYaw+.97,cam=[P.x+Math.sin(v)*3.3,py+1.63,P.z+Math.cos(v)*3.3];
  cam[1]=Math.max(cam[1],height(cam[0],cam[2])+1.18);
  return [lerp7(pos,cam,e*.39),lerp7(aim,[P.x,py+.95,P.z],e*.8)]
 }
 return [pos,aim]
}
const straw17=meshFrom(b=>{
 b.mat=10;
 loft(b,[[.088,.306,.29],[.102,.318,.30],[.127,.183,.182],[.136,.16,.167],[.205,.121,.12],[.246,.052,.051],[.252,.01,.01]],
 (i,j)=>hex([0x875634,0xd1a45d,0xf0c57b,0xa57444,0xdab773,0xdfbb71,0x966432][j]),32,
 (p,a,j)=>{if(j<3)p[1]+=.02*Math.sin(3*a+.55)+.006*Math.sin(a*13);return p});
 b.mat=9;b.cone(0,.134,0,.174,.158,.03,hex(0x853629),26);
 b.mat=5;b.sphere(.117,.145,.12,.021,.023,.02,gold,8,6)
});
const basket17=meshFrom(b=>{
 b.mat=3;for(let n=0;n<8;n++){let r=.146+n*.009;b.cone(0,n*.029,0,r,r+.008,.028,n%2?pale9:oak9,14)}
 for(let i=0;i<7;i++){
  let a=TAU*i/7;b.mat=0;b.sphere(.126*Math.cos(a),.226,.126*Math.sin(a),.062,.06,.064,hex(i%2?0xdb4528:0xe7af4a),7,5)
 }
 seam6(b,[[-.195,.19,0],[-.186,.363,0],[-.096,.45,0],[.096,.45,0],[.186,.363,0],[.195,.19,0]],.013,oak9,3)
});
const mantle17=meshFrom(b=>{
 b.mat=10;
 loft(b,[[.411,.241,.153],[.445,.248,.16],[.49,.211,.151],[.534,.13,.127],[.555,.107,.106]],
 (i,j)=>hex([0x315061,0x41687b,0x477883,0x345265,0x213d52][j]),36,(p,a,j)=>{p[1]+=.011*Math.cos(a*4+j*.3)-.036*Math.cos(a*2);return p});
 seam6(b,[[-.15,.45,-.12],[-.082,.389,-.154],[0,.342,-.169],[.082,.389,-.154],[.15,.45,-.12]],.0065,gold,5);
 for(let side of [-1,1]){
  seam6(b,[[side*.158,.458,.114],[side*.18,.382,.128],[side*.109,.268,.164],[0,.235,.181]],.005,gold,5);
  b.mat=5;b.sphere(0,.347,side*.171,.034,.046,.012,gold,9,6);
  b.sphere(0,.347,side*.183,.023,.034,.008,hex(0x0f818a),10,6)
 }
});
function workArms17(a,m){
 let picking=a.gesture17_1||0,carry=a.gesture17_2||0,greet=a.gesture17_3||0;
 if(a===buddy||scene12||a.field17==null)return;
 let t=worldTime*3+a.phase;
 for(let k=0;k<2;k++){
  let s=k?1:-1,reach=(.5+.5*Math.sin(t+PI*k))**2;
  let arm=pose(m.spine,.234*s*m.cfg.wide,.409,0,-.09-.54*carry-(.26+reach*.57)*picking-(k?.91:.13)*greet,-s*.28*carry,s*(.106+.09*picking+.16*carry+.11*greet));
  let elbow=pose(arm,0,-.323,0,-.34-carry*.97-(1-reach)*picking*.62-(k?1.24+.23*Math.sin(t*2):.21)*greet,s*.29*carry);
  m.arms[k]=[arm,elbow,pose(elbow,0,-.321,0,.21+.16*picking)]
 }
}
function dress17(a,m,player){
 if(player){
  if(lookSlots()[1]===0&&P.life.wear[0]<0&&!P.road.mounted)draw(mantle17,scaled7(m.spine,m.cfg.wide,1,m.cfg.waist**.6));return
 }
 if(a.field17==null||scene12||a===buddy)return;
 if(a.post17<3)draw(straw17,pose(m.neck,0,.025,0,.036+.018*Math.sin(worldTime*2+a.phase)));
 if(a.load17)draw(basket17,pose(m.spine,0,.044,.339,-.1));
 if(a.gesture17_1>.64&&a.post17<2){
  let f=estates17[a.field17],tool=f.crop==='rice'||f.crop==='wheat'?5:2;
  draw(toolModels10[tool],pose(m.arms[0][2],0,-.06,0,.67+.4*Math.sin(worldTime*3+a.phase)))
 }
}
