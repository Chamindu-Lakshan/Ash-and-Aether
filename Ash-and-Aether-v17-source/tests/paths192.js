const assert=require('node:assert/strict');
P=mkState();let bad=[],stairs=[],access=[],coaches=[],overlap=[];
assert.equal(sites192.length,420);assert.equal(new Set(sites192.map(q=>q.name)).size,420);
for(let q of sites192){
 if(q.major){
  for(let j=1;j<q.approach.length;j++){
   let a=q.approach[j-1],b=q.approach[j],N=Math.ceil(dist(a,b)*2);P.lift191=0;
   for(let t=0;t<=N;t++){
    let x=mix(a.x,b.x,t/N),z=mix(a.z,b.z,t/N);
    if(region192(x,z)===q&&staticHit192(q,x,z,.46,true)){coaches.push([q.name,x-q.x,z-q.z]);break}
   }
  }
  for(let t=92;t>=25;t-=.2)if(staticHit192(q,q.cx,q.cz+t,.3,true)){access.push([q.name,t]);break}
 }
 for(let a of q.houses){
  P.lift191=0;
  for(let t=-.6;t<=a.d/2+2.2;t+=.29){
   let p=from191(a,0,t);if(staticHit192(q,p.x,p.z,.28,true)){bad.push([a.i,q.name,a.label,Math.round(a.x-q.x),Math.round(a.z-q.z),t]);break}
  }
  for(let f=1;f<a.n;f++){
   for(let j=a.d/2-.61;j> -a.d/2+.56;j-=.17){
    let p=from191(a,a.w/2-.93,j);
    if(staticHit192(q,p.x,p.z,.28,true)){stairs.push([q.name,a.i,j]);break}
    P.lift191=rise192(q,p.x,p.z,P.lift191)
   }
   if(Math.abs(P.lift191-f*3.6)>.05){stairs.push([q.name,a.i,f]);break}
  }
  for(let b of q.houses)if(a.i<b.i&&dist(a,b)<16){
   let separated=false;
   for(let t of [a,b])for(let [x,z] of [[t.face,-t.side],[t.side,t.face]]){
    const radius=o=>Math.abs(o.face*x-o.side*z)*o.w/2+Math.abs(o.side*x+o.face*z)*o.d/2;
    if(Math.abs((b.x-a.x)*x+(b.z-a.z)*z)>radius(a)+radius(b)+.18)separated=true
   }
   if(!separated)overlap.push([q.name,a.i,b.i])
  }
 }
}
for(let [k,a] of Object.entries({bad,stairs,access,coaches,overlap}))console.log(k,a.length,JSON.stringify(a.slice(0,10)));
assert.equal(bad.length+stairs.length+access.length+coaches.length+overlap.length,0);
console.log('PASS',plots192.length,'building footprints and entries')
