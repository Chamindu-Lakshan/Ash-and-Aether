const assert=require('node:assert/strict');
const tick=n=>{for(let i=0;i<n;i++)update(1/60)};
let state=mkState();delete state.journey;
assert.equal(read11(JSON.stringify(state)).journey.belt.length,9);
assert.throws(()=>read11('{"schemaVersion":12}'));
assert.throws(()=>read11(snapshot11({...state,x:Infinity})));
let data=JSON.parse(snapshot11(state));data.data.gold++;
assert.throws(()=>read11(JSON.stringify(data)),/Checksum/);
assert.equal(cleanJourney11({marks:[null,{x:0,z:5,name:'Sanctuary'}],belt:['invalid']}).belt[0],'tonics');
assert.throws(()=>validate11({...registry11,jobs:[]}));
assert.throws(()=>tune11({parry:8}));
P=mkState();begin();tick(3);assert(save(true));let coin=P.gold;
P.gold+=1;assert(save(true));assert(!values[KEY+'.stage']);
assert.equal(read11(values[KEY+'.backup']).gold,coin);
values[KEY]='{';assert.equal(saved().gold,coin);assert(save(true));
let setter=localStorage.setItem;localStorage.setItem=(k,v)=>{if(k===KEY)throw Error('full');setter(k,v)};
P.gold++;assert(!save(true));assert.equal(saved().gold,coin+1);localStorage.setItem=setter;assert(save(true));
console.log('PASS snapshots, migration, backups, interrupted writes, validation');
assert.deepEqual(worldToChunk(-1,2),[-1,0]);assert(explored11(P.x,P.z));
assert(Number.isFinite(sampleTerrain(20,11).cost));
openPanel('map');
let shop=catalog11().findIndex(v=>v.name.includes('Solcourt')&&v.name.includes('Blacksmith'));assert(shop>=0);
selectSpot11(shop);assert(chart11.zoom>3&&chart11.spot.kind==='shop');
focus11(0,0,.42);selectMap11(715,301);$('pinName11').value='Crystal ridge';placeMark11();routePoint11();
assert.equal(P.journey.marks.length,1);assert.equal(waypoint.name,'Crystal ridge');assert.equal(P.x,0);
save(true);loadSave();assert.equal(P.journey.marks[0].name,'Crystal ridge');assert(explored11(P.x,P.z));
for(let id of ['menu','options11','belt11','roads11','trades9','pack9','tools10','kingdom9','system','inventory']){
 openPanel(id);let content=$('body').innerHTML;assert(content.length>0,id);
 for(let [,event] of content.matchAll(/on(?:click|change|input)="([^"]+)"/g))new Function(event);
 closePanel()
}
P.journey.belt[0]='tea';give9('tea',2);let n=qty9('tea');beltUse11(0);assert.equal(qty9('tea'),n-1);
let m=mass11();give9('ore',8);assert(Math.abs(mass11()-m-14.4)<.01);
for(let i of [4,22,103,104,119]){skinMatch11(i);render();assert.equal(P.face,i)}
assert.equal(subjects.length,120);
console.log('PASS atlas, fog, hotbar, panels, inventory weight, face selection');
move9(null,34,33,0,'');interact();lesson10();P.gold=250;
fit11('saddle',2);fit11('armor',2);assert.equal(P.gold,172);fit11('armor',2);assert.equal(P.gold,172);
rideNow10(0);assert.equal(capacity11(),185);assert.equal(reduce11(100),64);
move9(null,64,45,0,'');rideNow10(0);
addActor({id:'test-enemy',kind:'enemy',species:'humanoid',hp:320,rank:2,x:P.x,z:P.z-2,name:'Spar',chunk:'local',color:0x804434});
let foe=actors.at(-1);attack();assert(mounted11);tick(6);assert.equal(foe.hp,320);tick(14);render();
assert(foe.hp<320);let once=foe.hp;tick(15);assert.equal(foe.hp,once);
dismount10();move9(null,61,48,0,'');
let band={x:P.x,z:P.z-2,rank:2,dir:0,kind:'enemy'};
let life=P.hp;defend(true);incoming(band);assert(counter>1&&P.hp===life);defend(false);dodge();incoming(band);assert.equal(P.hp,life);
tick(50);attack();tick(15);defend(true);assert(buffer11.guard>0||guard);tick(9);assert(guard);defend(false);
console.log('PASS saddle and armor payment, mounted hit window, parry, dodge, buffered guard');
for(let id of [6,7]){
 move9(null,69,36,0,'');P.road.owned|=1<<id;rideNow10(id);jump();keys.r=true;tick(46);keys.r=false;assert(airborne11());assert(py-height(P.x,P.z)>9);render();save(true);let lift=P.journey.flight;
 loadSave();assert(airborne11());assert(Math.abs(py-height(P.x,P.z)-lift)<.2);
 attack();tick(12);assert(shots.some(a=>a.fire11===(id===7)));render();tick(25);
 jump();tick(230);assert(!airborne11());dismount10();assert(!P.road.mounted)
}
console.log('PASS both flying mounts, aerial attacks, altitude restore, landing');
P=mkState();begin();move9(null,34,79,0,'');tick(428);let raid=nearestRaid11();assert(raid);render();
assert.equal(roadUnits11.get(raid).length,2);let hp=raid.hp;tick(180);assert(raid.hp<hp);
save(true);loadSave();tick(2);raid=nearestRaid11();assert(raid);
P.x=raid.x+6;P.z=raid.z;give9('wood',1);let treasury=P.gold,qty=qty9('wood'),beforeHP=raid.hp;
openPanel('roads11');assert($('body').innerHTML.includes('Repair'));repairCargo11(P.journey.convoys.indexOf(raid));
assert.equal(P.gold,treasury-8);assert.equal(qty9('wood'),qty-1);assert(raid.hp>beforeHP);closePanel();
for(let e of roadUnits11.get(raid))hit(e,1000);
let gold=P.gold;tick(2);assert.equal(P.gold,gold+42);assert.equal(P.journey.escorts,1);
assert.equal(raid.status,'moving');assert.equal(P.journey.rep[4],4);
let v=quote11('steel',false,0);stockChange11(0,'steel',22);assert(quote11('steel',false,0)<v);assert(quote11('steel',false,0)>quote11('steel',true,0));
move9({p:8,b:0},0,2.96,0,'');openPanel('lesson9');give9('wood',9);gold=P.gold;deliver11();assert(P.gold>gold);gold=P.gold;deliver11();assert.equal(P.gold,gold);assert.equal(P.journey.rep[4],10);
console.log('PASS raid resume, cargo damage, escort rewards, reputation, prices, once-a-day guild commissions');
closePanel();toggleDebug11();frame11(performance.now(),performance.now());toggleDebug11();
console.log('PASS telemetry')
