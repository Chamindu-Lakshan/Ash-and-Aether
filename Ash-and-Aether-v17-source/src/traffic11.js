// A caravan is one route record. Mounted scouts and draught animals share its route.
function caravan11(from,to,serial){
 let a=yards10[from],b=yards10[to],next=coachPath10(a,b)[1];
 return {from,to,x:a.x,z:a.z,angle:bearing(a,next),idx:1,miles:0,wait:0,hp:120,serial,status:'moving',raided:false,attackers:[85,85]}
}
function restoreTraffic11(arr){
 if(!Array.isArray(arr))return [];
 return arr.slice(0,6).map((t,i)=>{
 if(!t||![t.from,t.to].every(x=>Number.isInteger(x)&&yards10[x])||t.from===t.to||![t.x,t.z,t.miles,t.angle,t.hp,t.wait].every(Number.isFinite)||Math.abs(t.x)>4800||Math.abs(t.z)>4800||continentYard14(t.from)!==continentYard14(t.to)||!Number.isInteger(t.idx)||!coachPath10(yards10[t.from],yards10[t.to])[t.idx])return null;
 let q=caravan11(t.from,t.to,i);
 Object.assign(q,{idx:t.idx,x:t.x,z:t.z,miles:clamp(t.miles,0,3000),angle:t.angle,hp:clamp(t.hp,0,120),wait:clamp(t.wait,0,24),status:['moving','ambush','lost','rest'].includes(t.status)?t.status:'moving',raided:!!t.raided});
 q.attackers=q.attackers.map((n,j)=>Number.isFinite(t.attackers?.[j])?clamp(t.attackers[j],0,85):n);return q
 }).filter(Boolean)
}
const roadUnits11=new Map(),roadRiders11=[];
function detachTraffic11(){
 for(let [t,units] of roadUnits11)t.attackers=units.map(a=>Math.max(0,a.hp));
 roadUnits11.clear();actors=actors.filter(a=>!a.bandit11)
}
function startRoadBattle11(t){
 if(roadUnits11.has(t))return;
 let live=[];
 for(let j of [-1,1]){
 let hp=t.attackers[live.length];
 let a={id:'road-raid-'+t.serial+'-'+j,kind:'enemy',name:'Road brigand',color:0x802e24,hp:hp||1,species:'humanoid',rank:2,bandit11:true,caravan:t,x:t.x+j*2.25,z:t.z+j*3.45,chunk:'road'};
 addActor(a);let unit=actors.at(-1);if(!hp)unit.dead=1e9;unit.cd=.85;live.push(unit)
 }
 roadUnits11.set(t,live)
}
function endRoadBattle11(t,success){
 let nearby=dist(P,t)<44;
 actors=actors.filter(a=>a.caravan!==t);roadUnits11.delete(t);
 let k=t.to===9?4:t.to;
 if(success){
 t.status='moving';t.raided=true;
 if(nearby){P.journey.escorts++;P.gold+=42;rep11(k,4);exp(60);notify('Caravan saved · 42 gold and 60 XP');save(true)}
 }else{
 t.status='lost';t.wait=14;stockChange11(k,orders11[k][1],-2);
 if(nearby)notify('Cargo lost · '+realms9[k].city+' faces a shortage')
 }
}
function raidAI11(a,dt,d){
 let t=a.caravan;if(!t||a.alert>0||d<4.6||a.wind>0)return false;
 a.task='Raiding supplies';a.dir=bearing(a,t);
 if(dist(a,t)>1.95)walk(a,t.x,t.z,2.7,dt);
 else if(a.cd<=0){a.cd=2.1;t.hp=Math.max(0,t.hp-7);burst(a,[.96,.46,.16],4)}
 return true
}
function trafficStep11(dt){
 let fleet=P.journey.convoys;
 if(!fleet.length)for(let [a,b] of localRoutes14)fleet.push(caravan11(a,b,fleet.length));
 for(let t of fleet){
 let d=dist(t,P),a=yards10[t.from],b=yards10[t.to];
 if(t.status==='ambush'){
 if(d<60)startRoadBattle11(t);
 let u=roadUnits11.get(t);
 if(u){t.attackers=u.map(v=>Math.max(0,v.hp));if(u.every(v=>v.dead)){endRoadBattle11(t,true);continue}}
 if(d>46)t.hp-=6*dt;
 if(t.hp<=0)endRoadBattle11(t,false);continue
 }
 if(t.status==='rest'||t.status==='lost'){
 t.wait-=dt;if(t.wait<=0){let start=t.status==='rest'?t.to:t.from,next=nextLandRoute14(start,t.from+t.serial+P.day+1);Object.assign(t,caravan11(start,next,t.serial))}
 continue
 }
 let path=coachPath10(a,b),q=path[t.idx],dir=bearing(t,q),step=Math.min(dist(t,q),dt*seasonSpeed12()*(4.1+t.serial*.35));
 t.angle+=angleDiff(dir,t.angle)*Math.min(1,dt*4);
 t.x+=Math.sin(dir)*step;t.z+=Math.cos(dir)*step;t.miles+=step;
 if(dist(t,q)<.01){
 if(t.idx+1===path.length){
 let k=t.to===9?4:t.to;stockChange11(k,orders11[k][1],4);t.status='rest';t.wait=12;
 if(d<27)notify('Delivery arrived · '+b.town);continue
 }else t.idx++
 }
 if(!t.raided&&t.miles>(t.serial?72+t.serial*19:27)&&dist(b,t)>24&&!yardPoint11(t)&&d<53){
 t.status='ambush';startRoadBattle11(t);notify('Bandits on the road to '+b.town+' · protect the wagon')
 }
 }
}
function yardPoint11(t){return yards10.some(y=>dist(t,y)<12)}
function nearestRaid11(){return P.journey.convoys.filter(t=>t.status==='ambush').sort((a,b)=>dist(P,a)-dist(P,b))[0]}
function seekConvoy11(i){let t=P.journey.convoys[i];if(!t)return;guide10({...t,name:'Caravan · '+yards10[t.to].town});if(waypoint&&P.road.pin&&typeof P.road.pin==="object"){waypoint.convoy=P.road.pin.convoy=i;save(true)}}
function drawTraffic11(){
 if(arena)return;
 for(let t of P.journey.convoys){
 if(t.status==='lost'||dist(t,P)>(soft?36:58))continue;
 let ride=t.status==='moving',v=ride?5:0,ang=t.angle,s=Math.sin(ang),c=Math.cos(ang);
 let x=t.x+1.34*c,z=t.z-1.34*s;
 coachDraw10(x,z,ang,t.miles,v,false,true);
 let rx=t.x+5.2*s-c,rz=t.z+5.2*c+s,h=height(rx,rz);
 horse10At(rx,h,rz,ang,1,t.miles*1.58,v,true);
 let r=courier13(t);
 r.x=rx;r.z=rz;r.dir=ang;let cfg=frame10(r);
 let poseR=seat10(model(rx,h,rz,ang,cfg.s,cfg.s,cfg.s),cfg,{air:0,speed:v,lean:0,step:t.miles*1.58},mounts10[1]);
 dressed(r,poseR,false,white,hex(r.dye10),hex(subjects[r.face10][8]));
 if(t.status==='ambush')draw(ringMesh,model(x,height(x,z)+.09,z,0,3,1,3),[1.9,.16,.04])
 }
}
function repairCargo11(i){
 let t=P.journey.convoys[i];
 if(!land9()||!t||t.status!=='ambush'||dist(P,t)>12||t.hp>=120||P.gold<8||qty9('wood')<1)return;
 give9('wood',-1);P.gold-=8;t.hp=Math.min(120,t.hp+40);save(true);renderPanel()
}
function roadside11(){
 let u=P.journey.convoys;
 return `<div class="where9"><small>${P.gold} GOLD · ${qty9('wood')} TIMBER</small><h3>Merchant road</h3><p>Track a wagon to defend it. A rescue earns 42 gold and raises your standing. A lost shipment raises prices. Within 12 m of an ambush, spend one timber and 8 gold to restore 40 cargo health.</p></div>`+u.map((t,i)=>{
 let price=orders11[t.to===9?4:t.to][1],close=dist(P,t)<=12&&land9();
 return `<div class="row9"><div><small>${t.status.toUpperCase()} · ${Math.round(dist(t,P))} m</small><h3>${yards10[t.from].town} → ${yards10[t.to].town}</h3><p>${stuff9[price][0]} · Cargo ${Math.ceil(t.hp)} / 120</p></div>${t.status==='ambush'&&close?`<button onclick="repairCargo11(${i})" ${t.hp>=120||P.gold<8||!qty9('wood')?'disabled':''}>Repair</button>`:''}<button onclick="seekConvoy11(${i})">Track</button></div>`
 }).join('')
}
function near11(){if(!land9()||arena||riding10())return null;
 let c=P.journey.convoys.find(t=>t.status==='moving'&&dist(P,t)<3.2);if(!c||yardHere10())return null;
 return {x:P.x,z:P.z,label:'Inspect cargo · '+yards10[c.to].town,action9:()=>openPanel('roads11')}
}
