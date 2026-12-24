// Flood-fill every walk level using the same support and collision functions
// as movement. Verify access to each tower stair and both keep wings.
const assert=require('node:assert/strict');
P=mkState();P.realm='surface';
function fill191(x,z,h,limit){
 let cells=new Set(),queue=[[x,z]];
 P.lift191=h;
 const pass=(x,z)=>Math.abs(support191(x,z,h)-h)<.17&&!hit191(x,z,.29,true);
 assert(pass(x,z));
 for(let i=0;i<queue.length;i++){
  let [X,Z]=queue[i];
  for(let [dx,dz] of [[.5,0],[-.5,0],[0,.5],[0,-.5]]){
   let a=X+dx,b=Z+dz,key=a+','+b;
   if(cells.has(key)||!limit(a,b)||!pass(a,b))continue;
   queue.push([a,b]);cells.add(key)
  }
 }
 return (x,z)=>cells.has(x+','+z)
}
for(let [j,ring] of rings191.entries()){
 let ok=fill191(462.5,ring[0][1],6+j*1.5,(x,z)=>z<=-190&&z>=-410&&x>360&&x<600);
 for(let [u,z] of ring)assert(ok(480+u,z-4),'Tower '+[u,z]);
 console.log('Connected wall',j,ring.length)
}
for(let f=-4;f<=6;f++){
 let ok=fill191(480,-319,f*5,(x,z)=>inKeep191(x,z));
 for(let s of [-1,1])for(let u of [13,27])for(let v of [-15.5,-6.5,6.5,15.5]){
  assert(ok(480+s*u,-328+v),'Chamber '+[f,s*u,v])
 }
}
console.log('PASS 176 side chambers reachable from the gallery');
for(let a of lots191){
 P.lift191=0;
 for(let f=1;f<a.n;f++){
  for(let j=a.d/2-.7;j> -a.d/2+.6;j-=.18){
   let p=from191(a,a.w/2-1,j);
   assert(!hit191(p.x,p.z,.28,true),'Stair '+[a.i,j]);
   P.lift191=support191(p.x,p.z,P.lift191)
  }
  assert(Math.abs(P.lift191-f*3.6)<.01,'Landing '+[a.i,f])
 }
}
console.log('PASS street stairs and landings')
P.lift191=0;P.x=480;P.z=68;started=true;
streetGuide191(targets191[28]);
let seen=[];
for(let i=0;i<20;i++){
 let w=waypoint;seen.push(w.name);
 P.x=w.x;P.z=w.z;direction191();if(waypoint===w)break
}
assert.equal(waypoint.name,'Keep entrance');assert(seen.includes('Garden gate'));
console.log('PASS avenue turn markers and gate route')
