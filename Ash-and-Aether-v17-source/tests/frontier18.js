const assert=require('node:assert/strict');
await Promise.all([flora8.decode(),flora17.decode()]);P=mkState();begin();P.time=9;
const prior=values['ash-aether-realms-17']=snapshot11(P);
delete values[KEY];loadSave();
assert.equal(values['ash-aether-realms-17'],prior);
assert.deepEqual(P.journey.surveys,[]);
const startGold=P.gold;
for(const a of frontier18){
 const {x,z}=a;
 assert(shore9(x,z)>24);
 assert.equal(frontierAt18(x,z).a,a);
 assert(Number.isFinite(height(x,z)));
 if(a.type==='mountain')assert(height(x,z)>85);
 if(a.type==='pit'||a.type==='canyon')assert(height(x,z)<-15);
 makeChunk(Math.floor(x/SIZE),Math.floor(z/SIZE));
 P.x=x;P.z=z;
 const prompt=surveyPrompt18();
 assert(prompt,a.name);
 P.x+=22;prompt.action9();assert(surveyPrompt18()==null);
 P.x=x;prompt.action9();prompt.action9();
 assert(!surveyPrompt18());
}
assert.equal(P.gold,startGold+200);
loadSave();
assert.equal(catalog11().filter(p=>p.recorded).length,5);
assert.deepEqual(cleanJourney11({surveys:['pit','pit','fake']}).surveys,['pit']);
console.log('Frontier surveys, terrain and persistence passed');
function blossoms(day){
 P.day=day;
 let flowers=0,grass=0;
 const mesh={v(pos,normal,uv){
  assert(pos.every(Number.isFinite));
  if(uv[1]<.5)flowers++;else grass++;
 }};
 frontierPlants18(mesh,3,-12);
 assert(grass>0);
 return flowers
}
assert(blossoms(30)>0);
assert.equal(blossoms(300),0);
console.log('Spring blooms and winter dormancy passed');
