const assert=require('node:assert/strict');
P=mkState();
let total=0,levels=0,flights=0,failures=[];
for(let p of plans193){
 const {cx,cz}=p,q=cities192[p.i],A=p.rooms[0],entry=p.rooms[p.entry];
 let blockedAt=(x,z)=>q?staticHit192(q,x+cx,z+cz,.31,true):hit191(x+cx,z+cz,.31,true);
 let rise=(x,z)=>q?rise192(q,x+cx,z+cz,P.lift191):support191(x+cx,z+cz,P.lift191);
 function check(x,z,msg){if(blockedAt(x,z))throw Error([p.name,msg,x,z,P.lift191])}
 P.lift191=0;
 for(let t=0;t<=100;t++)check(entry.x*t/100,25,'approach');
 for(let z=25;z>=entry.z;z-=.25)check(entry.x,z,'entry');
 for(let d of [1,-1]){
  P.lift191=5*(d===1?p.bottom:p.top);
  for(let j=0;j<p.top-p.bottom;j++){
   let h=P.lift191;
   for(let t=28;t>=-28;t--){
    let x=p.sx+p.dx*t*d/4,z=p.sz+p.dz*t*d/4;
    check(x,z,'stair');P.lift191=rise(x,z)
   }
   assert(Math.abs(P.lift191-h-5*d)<.02);flights++
  }
 }
 for(let f=p.bottom;f<=p.top;f++){
  P.lift191=5*f;let b=p.levels[f];
  assert(!/NaN|undefined/.test(atlas193(p,f)));
  let seen=new Set(),queue=[[A.x,A.z]],hit=new Set();
  for(let n=0;n<queue.length;n++){
   let [x,z]=queue[n];
   for(let [a,d] of [[x+.5,z],[x-.5,z],[x,z+.5],[x,z-.5]]){
    if(Math.abs(a)>34||Math.abs(d)>25)continue;
    let key=(a+36)*400+2*d;
    if(seen.has(key))continue;
    seen.add(key);if(blockedAt(a,d)||Math.abs(rise(a,d)-P.lift191)>.01)continue;
    hit.add(a+','+d);queue.push([a,d])
   }
  }
  for(let a of b.halls){
   if(!hit.has(a.x+','+a.z))failures.push([p.name,f,a.name]);total++
  }
  for(let s of [7,-7])if(!hit.has((p.sx+p.dx*s)+','+(p.sz+p.dz*s)))failures.push([p.name,f,'landing',s]);
  levels++
 }
 assert(p.levels[0].props.some(o=>o.id===p.throne));
 P.x=cx+p.sealX;P.z=cz+p.sealZ;P.lift191=p.bottom*5;
 assert(atSeal193(p));check(p.sealX,p.sealZ,'vault');
 console.log(p.name,total,failures.length)
}
console.log({total,levels,flights,failures});
assert.deepEqual(failures,[])

