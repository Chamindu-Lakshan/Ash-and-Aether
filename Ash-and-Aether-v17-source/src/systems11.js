const peoples11={
 Human:{height:1,build:1,radius:.26,reach:1,recovery:1,stun:1,home:4,socket:0,gift:'Balanced · Solcourt trade bonus'},
 Sylvan:{height:1.057,build:.915,radius:.24,reach:1.04,recovery:1.18,stun:1.12,home:8,socket:.009,gift:'Quick recovery · longer stagger'},
 Stonekin:{height:.87,build:1.24,radius:.318,reach:.94,recovery:.93,stun:.66,home:1,socket:-.017,gift:'Resists stagger · shorter reach'},
 Drakeborn:{height:1.12,build:1.11,radius:.302,reach:1.09,recovery:.91,stun:.89,home:2,socket:.022,gift:'Long reach · slower recovery'}
};
function race11(){return peoples11[P.race]||peoples11.Human}
const traits11={Adventurous:'Strikes 50% harder',Practical:'Tends wounds in battle',Reserved:'Reduces incoming damage nearby',Curious:'Spots foes at longer range'};
const timetable11=[{to:6,name:'Resting'},{to:11,name:'Working'},{to:14,name:'Visiting the market'},{to:18,name:'Making deliveries'},{to:21,name:'Meeting neighbors'},{to:24,name:'Resting'}];
let balance11={xp:95,growth:1.26,parry:.196,dodge:.59,kill:13};
const strikes11={on:.25,release:.29,off:.73,cancel:.66};
let registry11;
function validate11(r){
 const ok=(a,k)=>{if(!a)throw Error('Invalid game data · '+k)};
 ok(r.version===11&&r.skills&&Object.keys(r.skills).length===4,'classes');
 for(let [id,c] of Object.entries(r.skills)){
 ok(c.skills.length===3&&c.icons.length===3&&c.icons.every(Boolean)&&c.skills.every(Boolean)&&c.adv&&c.hp>0&&c.hp<1000&&c.atk>0&&c.speed>0,id)
 }
 ok(new Set(r.jobs).size===19&&r.jobs.every(t=>Object.hasOwn(r.kit,t)),'trades');
 for(let [t,k,c] of r.recipes)ok(r.jobs.includes(t)&&(Object.hasOwn(r.loot,k)||[0,1,2].includes(k))&&Object.entries(c).every(([key,n])=>r.loot[key]&&n>0),t);
 for(let [i,a] of r.regions.entries())ok(a.i===i&&a.city&&r.loot[r.orders[i][0]]&&r.loot[r.orders[i][1]],a.city);
 ok(r.missions.length===8&&r.story.length===10&&r.missions.every(q=>q[0]&&typeof q[2]==='function')&&r.story.every(q=>typeof q[4]==='function')&&seals.every(id=>r.bosses[id]&&city(id)),'quest links');
 ok(r.schedule.at(-1).to===24&&r.schedule.every((s,i)=>s.to>(r.schedule[i-1]?.to||0)),'schedules');
 ok(r.mounts.every((m,i)=>m.i===i&&m.speed>0&&m.speed<60&&r.loot[m.bait]&&(!i||pastures10[i-1]?.type===i)),'mounts');return true
}
function tune11(data){
 let lim={xp:[50,300],growth:[1.01,1.5],kill:[1,100],parry:[.1,.32],dodge:[.35,1.1]};
 for(let [k,v] of Object.entries(data))if(!Object.hasOwn(lim,k)||!Number.isFinite(v)||v<lim[k][0]||v>lim[k][1])throw Error('Invalid tuning '+k);
 Object.assign(balance11,data)
}
const listeners11=new Map(['hit','parry','craft','zone','level','step','rep','warning','motion','clip'].map(k=>[k,[]]));
function emit11(k,data){for(let fn of listeners11.get(k))fn(data)}
function on11(k,fn){listeners11.get(k).push(fn)}
const audioPool11=[],sounds11={},simLog11=[];
function audioGate11(k){
 let now=performance.now();if(now<(sounds11[k]||0))return false;sounds11[k]=now+(k==='step'?165:k==='warning'?290:60);return true
}
function voice11(ctx){
 let g=audioPool11.find(x=>x.end<=ctx.currentTime);
 if(!g){if(audioPool11.length>=8)throw Error('Voice limit');g={node:ctx.createGain()};g.node.connect(mix12?.buses[3]||ctx.destination);audioPool11.push(g)}
 g.end=ctx.currentTime+.25;return g.node
}
const buffer11={dodge:0,guard:0},motion11={state:'idle',previous:'idle',blend:1,clip:'idle',hair:0,v:0};
function interrupt11(k){
 if(!started||modal)return false;
 let f=swing?swing.age/swing.duration:0,hold=k==='dodge'?rollCD:0;
 if(stagger>0||hold>0||dodgeT>0||swing&&f>.16&&f<strikes11.cancel){
 buffer11[k]=.146;return false
 }
 if(swing){swing=null;lastAttack=0;queued=0}
 return true
}
function clipEvents11(s,u,t){
 s.release11=false;
 for(let [k,v] of Object.entries(strikes11))if(u<v&&t>=v){
 if(k==='release')s.release11=true;
 if(k==='on'||k==='off')s.active11=k==='on';
 emit11('clip',k)
 }
}
function animate11(dt){
 for(let k of ['guard','dodge'])if(buffer11[k]>0){
 buffer11[k]-=dt;
 if(!stagger&&!dodgeT&&(!swing||swing.age/swing.duration>=strikes11.cancel)&&(k!=='dodge'||!rollCD)){
 buffer11[k]=0;k==='guard'?defend(true):dodge()
 }}
 let m=motion11,a=swing||mounted11,u=a?a.age/a.duration:0,v=Math.hypot(velX,velZ);
 let state=stagger?'hitstun':dodgeT?'dodge':a?(u<strikes11.on?'windup':u<strikes11.off?'active':'recover'):guard?'guard':casting?'cast':airborne11()?'flight':riding10()?'ride':vy?'jump':v>5?'run':v>.16?'walk':'idle';
 if(m.state!==state){m.previous=m.state;m.state=state;m.clip=a?(a.ranged?'draw':'sweep'):state;m.blend=['dodge','hitstun','guard'].includes(state)?1:0;emit11('motion',state)}
 m.blend=Math.min(1,m.blend+dt/.11);
 let goal=Math.min(v*.008,.126)+.028*Math.sin(worldTime*4);
 for(let j=0;j<P.profile.clothSteps;j++){let h=dt/P.profile.clothSteps;m.v+=h*(133*(goal-m.hair)-18*m.v);m.hair=clamp(m.hair+h*m.v,-.08,.21)}
}
function worldToChunk(x,z){return [Math.floor(x/SIZE),Math.floor(z/SIZE)]}
function chunkToWorld(x,z){return [x*SIZE,z*SIZE]}
function chunkKey(x,z){return x+','+z}
function sampleTerrain(x,z){
 let h=height(x,z),normal=unit([height(x-.5,z)-height(x+.5,z),1,height(x,z-.5)-height(x,z+.5)]);
 return {h,normal,biome:zone8(x,z),cost:water9(x,z)?2.1:onRoad10(x,z)?.87:1+(1-normal[1])*2,walkable:!blocked(x,z)}
}
function queryRegion(x,z,r){return actors.filter(a=>!a.away&&!a.dead&&(a.x-x)**2+(a.z-z)**2<=r*r)}
function transitionZone(dest){
 emit11('zone',dest);$('veil').animate?.([{opacity:.7},{opacity:0}],280)
}
function zoneId11(){return P.vault?'vault'+P.vault.id:P.ex||P.realm}
let previousZone11='',warning11=0;
function clearRuntime11(){resetZone11();previousZone11='';miniCache11=null;resetAtlas11()}
function resetZone11(){
 Object.assign(motion11,{state:'idle',previous:'idle',blend:1,clip:'idle',hair:0,v:0});
 buffer11.guard=buffer11.dodge=0;mounted11=null;flight11=null;detachTraffic11();warning11=0;
}
function recover11(){
 if(P.road.mounted&&P.journey.flight&&canFly11()){startFlight11(P.journey.flight);py+=Math.max(0,height(P.x,P.z)+P.journey.flight-py)}
}
function tick11(dt){
 let zone=zoneId11();if(zone!==previousZone11){previousZone11=zone;transitionZone(zone)}
 if(land9()&&!arena){reveal11();trafficStep11(dt);if(P.journey.companion&&!buddy){let a=actors.find(a=>a.id===P.journey.companion&&a.kind==='npc'&&adult14(a));if(a&&P.bonds[a.id]?.value>=30)buddy=a}}
 animate11(dt);attackStep11(dt);
 warning11=Math.max(0,warning11-dt);
 for(let a of actors)if(a.kind==='enemy'&&!a.dead&&(a.boss||a.trial||a.chief||a.bandit11)){
 let ready=a.wind>0||!!a.special;
 if(ready&&!a.warn11)emit11('warning',a);a.warn11=ready
 }
}
function init11(){
 registry11={version:11,skills:classDefs,jobs:trades9,kit:kit10,recipes:recipes9,loot:stuff9,regions:realms9,orders:orders11,story:leaves6,missions:quests,bosses:trials,mounts:mounts10,schedule:timetable11,races:peoples11};
 validate11(registry11);
 for(let k of ['step','warning','parry','craft'])on11(k,()=>sound(k));
 on11('warning',()=>warning11=.46);
 on11('parry',()=>{hitStop=.067;shake=.045});
 on11('rep',i=>notify(realms9[i].name+' standing · '+P.journey.rep[i]));
 for(let k of ['motion','clip','zone','level','hit','craft'])on11(k,data=>{
 simLog11.push([Math.round(worldTime*100)/100,k,k==='hit'?data.dmg:data]);if(simLog11.length>128)simLog11.shift()
 });
 resetAtlas11();setupControls11()
}
