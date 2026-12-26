const assert=require('node:assert/strict');
P=mkState();
let checks=0,edges=0;
for(let i=0;i<9;i++){
 let q=cities192[i],cx=q?.cx??480,cz=q?.cz??0;
 let {spans}=layoutM(i);
 let chart=createCanvas(300,300).getContext('2d');
 if(q){
  map192(chart,.5,150-.5*q.x,150-.5*q.z,q);
  assert(badge192(q).includes('#318797'))
 }else plotMap191(chart,.5,-90,300);
 assert(spans.length>200);
 for(let s of spans){
  let {x,z,y,p}=s;
  assert(p.flat().every(Number.isFinite));
  if(!s.gate||Math.abs(x-cx)>4)assert(wetM(i,x,z),'dry span '+[i,x,z]);
  if(q)assert(!house192(x,z,.4));else assert(!lotAt191(x,z,.4));
  for(let [u,v] of p)if(height(u,v)>y+.04)edges++;
 }
 for(let ring of q?.rings??rings191){
  let start=cz+ring[0][1];
  for(let t=0;t<=12;t+=.25){
   let hit=q?staticHit192(q,cx,start+t,.31,true):hit191(cx,start+t,.31,true);
   assert(!hit,'blocked gate '+[i,start,t]);checks++
  }
  assert(wetM(i,cx+5.5,start+7),'missing bank '+[i,start])
 }
 let plan=plans193[i];
 for(let a of poolsM(plan)){
  let u=(a.x+a.X)/2,v=(a.z+a.Z)/2;
  assert(!plan.levels[0].areas.some(h=>roomSide193(h,u,v)));
  assert(waterCourt193(plan,u,v))
 }
 let old=precincts182[i];P.x=old.x;P.z=old.z-37;old.angle=1.35;
 assert(overview19(old).includes('#33768a'));
 assert.equal(banksM(old).length,20);
 let mesh=new MeshBuilder();oldMoatM(mesh,old);
 assert(mesh.a.every(Number.isFinite));
 assert(bridgeBlock182(old.x,old.z-31,.29));
 bridgeTick182(1);
 assert(!bridgeBlock182(old.x,old.z-31,.29))
}
assert.equal(edges,0);
console.log('PASS gates',checks,'old drawbridges',precincts182.length);
let before=[chunks.size,actors.length,colliders.length,spareChunks11.size];
eye=[362,83,-80];vp=mul(perspective(16/9),view(eye,[362,60,-180]));
let native=draw;
draw=m=>{assert(m.farH);assert(m.data.every(Number.isFinite))};
for(presetH=0;presetH<5;presetH++){
 rangeH=reachH();assert.equal(rangeH,rangesH[presetH]*1.5);
 let t=performance.now();horizonH(new Set());
 console.log(labelsH[presetH],Math.round(performance.now()-t),'ms',tilesH.size,'tiles');
 assert(tilesH.size<=320)
}
// Exercise both isolated water scenes and all four edges beside a detailed tile.
presetH=4;
for(let scene of ['port','deck']){
 P.ex=scene;eye=[0,3,0];vp=mul(perspective(16/9),view(eye,[0,1,-20]));
 rangeH=reachH();assert.equal(rangeH,4000);horizonH(new Set());
 assert([...tilesH.keys()].some(k=>k.startsWith(scene+'/')))
}
P.ex=null;presetH=1;eye=[362,3,-80];
assert.equal(reachH(),500);P.vault={id:0};assert.equal(reachH(),0);P.vault=null;
let joined=buildH(384,-96,48,'',15);
assert(joined.data.every(Number.isFinite));
assert(joined.count>200);
draw=native;
assert.deepEqual([chunks.size,actors.length,colliders.length,spareChunks11.size],before);
console.log('PASS visual streaming independent of simulation')
