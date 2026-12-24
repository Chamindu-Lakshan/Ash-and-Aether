const assert=require('node:assert/strict');P=mkState();begin();
assert.equal(continents14.length,4);assert.equal(realms9.length,9);
for(let k of realms9){assert.equal(continentAt14(k.x,k.z),continentOfKingdom14(k.i));assert(shore9(k.x,k.z)>0);let p=places9[k.i*2+1];assert(shore9(p.x,p.z)>0)}
for(let [a,b] of [[0,1],[0,2],[0,3],[1,2],[2,3]]){let p=continents14[a],q=continents14[b],mid={x:(p.x+q.x)/2,z:(p.z+q.z)/2};assert(oceanCoast14(mid.x,mid.z)<0,JSON.stringify(mid))}
console.log('Four landmasses and nine capitals verified.');
const tick=n=>{for(let i=0;i<n;i++)update(1/60)};
move9(null,0,146,0,'Solcourt');assert.equal(actors.filter(a=>a.family14&&a.civil===8).length,7);
let children=actors.filter(a=>a.family14&&a.age<18);assert(children.length>=4);
for(let a of children){assert(!adult14(a));assert(!nearby13().includes(a));talk13(a);assert.equal(modal,'family14');assert(!$('body').innerHTML.includes('PROPOSE'));say('date');say('marry');assert(!P.bonds[a.id]);assert(!gestureAllowed14(a));closePanel()}
render();console.log('Families spawn, and minors cannot enter romance/companion paths.');
let k=realms9[4];move9(null,k.x,k.z+8,0,'Capital');let here=actors.find(a=>a.silk13!=null&&a.civil===8);P.x=here.x;P.z=here.z+1;P.time=19;talk13(here);let bond=getBond(here);bond.value=90;bond.lastDate=1;let r=relation12(here);r.affinity=90;r.romanceFlag=true;assert(!gestureAllowed14(here));ageConfirm14(true);mode14('romantic');assert(gestureAllowed14(here));
for(let id of ['hold','hug','kiss']){askGesture14(id);assert.equal(modal,'gesture14');startGesture14();assert.equal(scene12.gesture,id);stepScene12(2);render();finishScene12(true);assert(!scene12);assert.equal(modal,'');talk13(here)}
ageConfirm14(false);assert(!gestureAllowed14(here));assert.equal(P.profile.intimacyMode,'off');closePanel();
console.log('Adult confirmation and non-graphic paired animations verified.');
P.gold=100;move9(null,yards10[4].x,yards10[4].z,0,'Stables');board10(5,true);assert(!P.road.trip);board10(3,true);assert(P.road.trip);stop10(false);
harbor9(4);embark9(5);assert(P.voy);cabin9(true);tick(120);let x=P.voy.x;save(true);loadSave();assert.equal(P.ex,'cabin');assert.equal(P.voy.x,x);for(let i=0;i<18000&&!P.voy.arrived;i++)cruise9(1/60);assert(P.voy.arrived);landShip9();assert.equal(P.life.port,5);route9(5);assert.equal(continentAt14(P.x,P.z),2);assert(here9()?.k.i===5);
for(let i=0;i<500;i++)seaTrade14(1);assert(P.profile.seaTrade14.some(t=>t.deliveries>0));save(true);loadSave();assert(P.profile.seaTrade14.some(t=>t.deliveries>0));assert.equal(JSON.parse(values[KEY]).schemaVersion,15);
console.log('Ocean travel, cabin save, local-only coaches, and trade deliveries verified.');
let ruin=ruins14[5];move9(null,ruin.x,ruin.z-4,0,'Ruin');let g=P.gold;let prompt=ruinPrompt14();assert(prompt);prompt.action9();assert.equal(P.gold,g+28);prompt.action9();assert.equal(P.gold,g+28);save(true);loadSave();assert(P.profile.ruins14.includes(ruin.code));
console.log('Ruin cache one-time reward verified.');
