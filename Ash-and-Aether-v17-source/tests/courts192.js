const assert=require('node:assert/strict');
P=mkState();
let count=0;
for(let q of cities192.filter(Boolean)){
 let {cx,cz}=q;
 for(let [j,r] of q.rings.entries()){
  let h=6+j*1.5;
  P.lift191=0;
  for(let u=-35;u<=-17;u+=.2){
   let x=cx+u,z=cz+r[0][1]-3.3;
   assert(!staticHit192(q,x,z,.29,true),'West stair '+[q.name,j,u]);P.lift191=rise192(q,x,z,P.lift191)
  }
  assert.equal(P.lift191,h);
  let cells=new Set(),queue=[[-17,r[0][1]]];
  for(let i=0;i<queue.length;i++){
   let [X,Z]=queue[i];
   for(let [dx,dz] of [[.5,0],[-.5,0],[0,.5],[0,-.5]]){
    let u=X+dx,v=Z+dz,key=u+','+v;
    if(cells.has(key)||Math.abs(u)>96||Math.abs(v)>90||Math.abs(rise192(q,cx+u,cz+v,h)-h)>.16||staticHit192(q,cx+u,cz+v,.29,true))continue;
    queue.push([u,v]);cells.add(key)
   }
  }
  for(let [u,v] of r){
   assert(cells.has(u+','+(v-4)),'Tower '+[q.name,u,v]);
   P.lift191=h;
   for(let t=-4;t<4;t+=.14){
    assert(!staticHit192(q,cx+u,cz+v+t,.29,true),'Tower stair '+[q.name,u,v,t]);P.lift191=rise192(q,cx+u,cz+v+t,P.lift191)
   }
   assert.equal(P.lift191,h+4.8);count++
  }
 }
 console.log(q.name,q.towers.length,q.top-q.bottom)
}
console.log('PASS',count,'towers')
