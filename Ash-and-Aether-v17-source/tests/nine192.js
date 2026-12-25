const assert=require('node:assert/strict');
P=mkState();P.gold=1000;begin();
for(let q of cities192.filter(Boolean)){
 let k=q.k.i,a=yards10[k],b=q.stop;
 assert.equal(continentYard14(b.coach),continentYard14(k));
 assert.deepEqual(coachPath10(a,b),coachPath10(b,a).slice().reverse());
 assert.equal(q.floorNames.length,q.top-q.bottom+1);
 selected192=k;for(let tab=0;tab<4;tab++){category192=tab;assert(directory192().includes(q.palace))}
}
let q=cities192[2],a=yards10[q.k.i];move9(null,a.x,a.z,0,'');openPanel('nine192');
board10(q.stop.coach,false);assert(P.road.trip);
for(let i=0;i<40;i++)coachStep10(.05);
save(true);loadSave();assert.equal(P.road.trip.to,q.stop.coach);
for(let i=0;i<3000&&P.road.trip;i++)coachStep10(.05);
assert(!P.road.trip);assert(dist(P,q.stop)<.1);
stream();update(1/60);updateHUD();openPanel('nine192');view192(q.id);assert.equal(modal,'map');closePanel();
console.log('Coach and atlas',q.name);
let vertices=chunks.get(chunkKey(Math.floor(q.cx/48),Math.floor(q.cz/48))).mesh.data;
let underground=0;
for(let i=0;i<vertices.length;i+=10)if(Math.abs(vertices[i]-q.cx)<=33&&Math.abs(vertices[i+2]-q.cz)<=21&&vertices[i+1]<q.heights-4)underground++;
assert(underground>5000);
P.time=15.5;P.x=q.cx;P.z=q.cz+7;py=floorY15();stream();update(1/60);
let king=actors.find(a=>a.id==='court19-2-0');assert(king&&!king.away);P.time=18;update(1/60);assert(king.away);
P.z=q.cz+plans193[2].sealZ;P.x=q.cx+plans193[2].sealX;P.lift191=q.bottom*5;py=floorY15();
save(true);loadSave();assert.equal(P.lift191,q.bottom*5);
openPanel('local192');deal192(0);assert(P.seals192&4);assert.equal(offers192().length,0);closePanel();
console.log('Audience, basement and seal');
let site=sites192.find(t=>t.kind==='town');
for(let label of ['Residence','Inn','Merchant']){
 let o=site.houses.find(o=>o.label===label);assert(o);move9(null,o.x,o.z,0,'');P.time=9;assert.equal(house192(),o);
 let before=P.gold;
 openPanel('local192');deal192(0);assert(P.gold<before);if(label==='Residence')assert.equal(P.deed192,o.i);closePanel()
}
let camp=sites192.find(t=>t.kind==='camp');move9(null,camp.x,camp.z+2,0,'');let day=P.day;
openPanel('local192');deal192(0);assert.equal(P.day,day+1);
let deed=P.deed192;save(true);loadSave();assert.equal(P.deed192,deed);assert(P.seals192&4);
console.log('PASS remote home, inn, trade, camping and save round trip')
