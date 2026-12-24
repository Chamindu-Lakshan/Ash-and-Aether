const assert=require('node:assert/strict');P=mkState();begin();
const issues=new Set();
const check=(value,...where)=>{if(!value)issues.add(where.join(' '))};
const nr=x=>x.toFixed(1);
const layouts=new Set();
for(const p of places9){
 const list=buildings9[p.id];assert.equal(list.length,p.v?17:58);
 for(const d of list){
  for(const e of list)if(d!==e){
   const x=Math.abs(d.x-e.x),z=Math.abs(d.z-e.z);
   check(x>=8.84||z>=10.1,p.name,d.serial,'too close',e.serial);
   check(x>=4.8||Math.abs(d.doorZ+1.6-e.z)>4.3,p.name,d.serial,'door faces wall',e.serial)
  }
 }
 sheet19=p.id;openPanel('plans19');const panel=$('body').innerHTML;
 assert(panel.includes(p.name)&&!panel.includes('undefined')&&!panel.includes('NaN'));
 for(const [,fn] of panel.matchAll(/on(?:click|change)="([^"]+)"/g))new Function(fn);
 closePanel();
 const i=p.k.i;
 if(p.v)continue;
 const c=precincts182[i];
 layouts.add(JSON.stringify(c.halls.map(h=>[Math.sign(h.u),Math.sign(h.v)])));
 move9(null,c.x,c.z-3,0,'');P.time=19;
 const residents=actors.filter(a=>a.court19&&a.civil===p.id);
 assert.equal(residents.length,11);assert.equal(residents.filter(a=>a.watch18).length,4);
 assert(residents.every(a=>adult14(a)&&Number.isFinite(a.y15)));
 const king=residents.find(a=>a.role==='King');assert(!king.woman10);
 assert(residents.find(a=>a.role==='Queen').woman10);
 for(const r of roster19(c)){
  if(!r.day)continue;
  for(const s of r.day){
   for(let d=0;d<=s.route.length;d+=.4){
    const [u,v]=follow19(s.route,d);
    if(blocked(c.x+u,c.z+v,.24)){
     issues.add(p.name+' '+r.role+' blocked from '+s.room+' to '+s.next+' at '+nr(u)+','+nr(v));break
    }
   }
  }
 }
 for(const side of [1,-1]){
  for(let j=0;j<=30;j+=.3)check(!blocked(c.x+side*j,c.z-3.22,.27,true),p.name,'crosspath',side);
  check(!blocked(c.x+side*31.55,c.z-5,.27,true),p.name,'stair entry',side);
 }
 for(const h of [0,7,9,12,14,16,18,20,22]){
  P.time=h;courtMind19(king,0);
  assert.equal(king.task,({0:'Sleeping',7:'Family breakfast',9:'Council',12:'Open audience',14:'Reviewing petitions',16:'Garden walk',18:'State dinner',20:'Family time',22:'Private study'})[h]);
  if(h===12)assert(king.task==='Open audience'&&Math.abs(king.x-c.x)<4)
 }
 P.time=12;courtMind19(king,0);P.x=king.x;P.z=king.z-1;talk13(king);assert.equal(modal,'dialogue');closePanel();
 const a=residents.find(a=>a.watch18);courtMind19(a,0);let before={...a};P.time+=.05;courtMind19(a,.05);assert(dist(a,before)>1);
 assert(!sameRoom15(a));assert.equal(a.y15,courtLift19(c)+wallY19);
 console.log('Routes sampled in',p.name,issues.size,'issues')
}
assert.equal(layouts.size,9);
if(issues.size)throw Error([...issues].join('\n'));
console.log('PASS all kingdom blueprints, 99 residents, daily paths, plans and patrols')
for(const j of [8,9]){
 const p=places9[j];move9(null,p.x,p.z+1,0,'');const before=[P.x,P.z,P.time];
 selectSheet19(j);assert($('body').innerHTML.includes('Survey from above'));townTour19();assert(reel17?.f.city19);
 reelStep17(.1);stopTour17();assert.deepEqual([P.x,P.z,P.time],before);
 const target=quarters19(p)[1];targetWard19(j,1);assert.equal(waypoint.x,p.x+target[1]);assert.deepEqual([P.x,P.z,P.time],before)
}
console.log('PASS village and city overhead surveys and waypoint placement')
