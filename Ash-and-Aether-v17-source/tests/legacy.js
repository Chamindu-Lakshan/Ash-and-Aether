const assert=require('assert');P=mkState();begin();const tick=(n)=>{for(let i=0;i<n;i++)update(1/60)};
function panelcheck(){
let out=$('body').innerHTML;assert(!out.includes('undefined')&&!out.includes('NaN'),modal+out.substring(0,150));for(let [,s] of out.matchAll(/onclick="([^"]+)"/g))new Function(s)}
for(let name of ['ride10','tools10','delves','trades9','map']){openPanel(name);panelcheck();if(name!=='map')closePanel()}
selectSpot11(catalog11().findIndex(v=>v.code==='d0'));routePoint11();assert(waypoint?.x===-63&&P.x===0);loadSave();assert(waypoint?.x===-63&&P.road.pin==='d0');
enter8(0);assert(!P.vault);console.log('MAP',waypoint.name,colliders.filter(c=>Array.from({length:34},(_,i)=>i).some(i=>Math.abs(c.x-i)<c.rx+.26&&Math.abs(c.z-12-19*i/34)<c.rz+.26)));
move9(null,-63,-24,0,'');interact();assert(P.vault);return8();assert(P.x===-63&&!P.vault);console.log('vault returned');
move9(null,34,33,0,'');interact();assert(modal==='ride10');lesson10();panelcheck();rideNow10(0);assert(P.road.mounted);keys.w=true;tick(34);jump();tick(11);console.log('jump',ride10.air,py,ride10.speed);assert(ride10.air&&py>height(P.x,P.z)+.5);tick(64);assert(!ride10.air&&P.road.ridden>2);keys.w=false;save(true);loadSave();assert(P.road.mounted);dismount10();
move9(null,34,33,0,'');P.gold=129;board10(4,true);assert(P.road.trip);tick(180);save(true);loadSave();assert(P.road.trip);tick(800);assert(!P.road.trip);stream();assert(yardHere10()?.coach===4);console.log('coach',P.x,P.z,P.gold);board10(0,false);assert(!P.road.trip);board10(3,false);tick(50);interact();assert(!P.road.trip);
for(let a of wild10){move9(null,a.x,a.z+1,0,'');give9(mounts10[a.type].bait,1);interact();assert(modal==='tame10');panelcheck();bond10(0);bond10(1);bond10(2);assert(P.road.owned&1<<a.type);rideNow10(a.type);assert(P.road.mounted);tick(2);render();dismount10();console.log(a.name,'bonded')}
assert(P.road.owned===255);move9(null,0,12,0,'');give9('ore',20);give9('wood',20);give9('flax',20);
for(let j of [0,1,6]){let [k,t]=sources9[j];P.life.xp[t]=3;openPanel('tools10');buildTool10(t);assert(rankTool10(t));closePanel();let before=qty9(k);gather9({j,id:'qa'+j});assert(work10);tick(20);render();tick(118);console.log(t,qty9(k)-before);assert(qty9(k)-before>=3)}
drawWeapon10();tick(30);assert(swingArm10.value===0);drawWeapon10();tick(12);render();tick(15);assert(swingArm10.value===1);save(true);loadSave();assert(P.road.owned===255&&rankTool10('Mining')===1);
for(let c of Object.keys(classDefs)){P.classId=c;keys.w=true;let vals=[[],[]];for(let s=0;s<12;s++){tick(3);let m=gait(P,I,1,s*.52,true);for(let k of [0,1])vals[k].push(m.arms[k][2][14])}console.log(c,vals.map(a=>Math.max(...a)-Math.min(...a)));keys.w=false}
const people=[];for(let p of places9)for(let j of [-1,1])for(let n=0;n<(p.v?2:5);n++){let o={id:'civil'+p.id+'-'+j+'-'+n};identity10(o);people.push(o)}
console.log(new Set(people.map(a=>a.face10)).size,people.filter(o=>o.woman10).length,'female',people.filter(o=>!o.woman10).length,'male',new Set(people.map(a=>a.race10)).size,'races');assert(new Set(people.map(a=>a.face10)).size===100);console.log('PASS')
