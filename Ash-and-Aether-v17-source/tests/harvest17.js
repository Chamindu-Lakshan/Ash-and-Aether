const assert=require('node:assert/strict');
await Promise.all([flora8.decode(),flora17.decode()]);P=mkState();begin();P.time=9;
assert.equal(estates17.length,30);assert.equal(new Set(provinces17.map(p=>p[1])).size,9);
assert.equal(cropPixels17.length,4194304);
const old=values['ash-aether-realms-16']=snapshot11(P);delete values[KEY];loadSave();assert.equal(values['ash-aether-realms-16'],old);
assert(bladePose().flat().every(Number.isFinite),"Player blade socket must stay finite outside work animations");
let population=new Set();
for(let f of estates17){
 for(let u=-18;u<=18;u++)for(let v=-18;v<=18;v++){
  let x=f.x+u,z=f.z+v;
  assert(shore9(x,z)>4,f.name+' shoreline');assert(!onRoad10(x,z),f.name+' road');
  assert(!place9(x,z),f.name+' buildings');assert.equal(estate17(x,z),f);
 }
 let count=actors.length;staff17(f,'qa');
 for(let a of actors.splice(count)){assert(!population.has(a.id));population.add(a.id)}
}
assert.equal(population.size,114);
console.log('30 farm and island layouts clear of settlements, roads and water. 114 unique worker IDs.');
openPanel('map');quick16('farm');assert.equal(chart11.results.length,18);quick16('hamlet');assert.equal(chart11.results.length,12);
selectSpot11(chart11.results[0]);assert.equal(chart11.spot.kind,'hamlet');closePanel();
let f=estates17[8],bed=f.beds[0];
move9(null,f.x,f.z+11.6,0,'');P.time=9;P.day=2;
let man=actors.find(a=>a.post17===0&&a.field17===8);assert(man);
let pos=[P.x,P.z,yaw,pitch];interact();assert(reel17);reelStep17(.2);assert.equal(modal,'scenic17');closePanel();assert(!reel17&&!modal);assert.deepEqual([P.x,P.z,yaw,pitch],pos);tour17(f);reelStep17(9.1);assert(!reel17&&!modal);
console.log('Atlas filtering, selection, camera skip and playback cleanup passed.');
for(let crop of Object.keys(crops17)){
 let q=crop==='wheat'?f:estates17.find(t=>t.crop===crop),b=q.beds[0],k=crops17[crop][2],prev=qty9(k);
 P.x=b.x;P.z=b.z;py=height(P.x,P.z);interact();assert(work10,crop);tick10(2);
 assert(qty9(k)>=prev+2);assert(!ready17(q,b));reap17(q,b);assert(!work10);
 P.x=q.x+7;P.z=q.z-11.4;let g=P.gold,stock=stock11(q.i,k);interact();assert(P.gold>g);
 assert.equal(stock11(q.i,k),stock+2);g=P.gold;interact();assert.equal(P.gold,g)
}
console.log('Gathered all six crop types, filled six orders, verified stock and cooldowns.');
P.x=f.x;P.z=f.z;py=height(P.x,P.z);save(true);loadSave();assert(!ready17(f,bed));assert(P.life.cool['help17-8']>time9());
P.day++;assert(ready17(f,bed));P.day=280;assert(!ready17(f,bed));assert(ready17(estates17[10],estates17[10].beds[0]));
P.day=9;P.time=9;
man=actors.find(a=>a.post17===0&&a.field17===8);
assert.equal(workPlan17(man,f,5).pose,1);P.time=12;assert.equal(workPlan17(man,f,5).task,'Sharing a meal');P.time=23;assert.equal(workPlan17(man,f,5).task,'Off duty');
P.time=9;let a=actors.find(a=>a.field17===8&&a.post17===2);P.z=f.z+12;let stock=stock11(f.i,'grain');
for(let j=0;j<1900;j++){worldTime+=1/30;combatClock+=1/30;mind17(a,1/30,dist(P,a))}
assert.equal(stock11(f.i,'grain'),stock+2,'porter delivery');assert(!a.load17);
actors.push({kind:'enemy',x:a.x,z:a.z+3});assert.equal(workPlan17(a,f,5).task,'Seeking safety');assert(man.alarm17>worldTime);actors.pop();
console.log('V16 import, midnight regrowth, regional winter, worker schedules, stock delivery and danger alert passed.');
