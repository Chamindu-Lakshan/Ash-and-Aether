const mounts10=[
 ['Chestnut courser',14,1.77,[1.15,.89,.69],'grain','Steady on long rides'],
 ['Bay mustang',17,1.77,[.61,.55,.49],'grain','Fast over level ground'],
 ['Ivory elk',15,1.34,white,'herb','Sure-footed on slopes'],
 ['Moonhorn',19,1.77,[1.61,2.09,2.96],'honey','Recovers quickly'],
 ['Ash wolf',16,1.11,white,'fish','Tight turns'],
 ['Tide drake',18,1.54,white,'gem','Crosses water'],
 ['Sun griffin',22,1.77,white,'fish','Soars above the hills'],
 ['Cinder dragon',26,1.77,white,'gem','Fast flight and fire bolts']
].map(([name,speed,seat,tint,bait,skill],i)=>({name,speed,seat,tint,bait,skill,i}));
const riding10=()=>!!(P.road.mounted||P.road.trip);
function ridingRank10(){return 1+Math.min(9,Math.floor(P.road.ridden/240))}
function rideStep10(x,z,dt){
 let r=ride10,l=P.road;if(airborne11())return pilot11(x,z,dt);if(l.trip){velX=velZ=0;return}
 let k=mounts10[l.active],pressure=Math.min(1,Math.hypot(x,z)),turn=pressure>.05?angleDiff(Math.atan2(x,z),playerYaw):0;
 let sprint=(r.fast||keys.shift)&&r.energy>1&&pressure>.15,sp=k.speed*(sprint?1:.61);
 if(sprint)r.energy=Math.max(0,r.energy-dt*((8.4-.44*ridingRank10())*tack11().drain));else r.energy=Math.min(100,r.energy+dt*(l.active===3?20:9));
 if(r.energy<1)r.fast=false;
 let rate=(l.active===4?6.3:4.71)/(1+r.speed*.091)*(r.air?.37:1);
 playerYaw+=clamp(turn,-rate*dt,rate*dt);
 let sn=Math.sin(playerYaw),cs=Math.cos(playerYaw),grade=height(P.x+sn,P.z+cs)-height(P.x,P.z);
 sp*=tack11().speed;let wet=water9()&&l.active!==5;
 let goal=pressure*sp*clamp(1-grade*(l.active===2?.1:.37),.27,1.08)*clamp(1-Math.abs(turn)/PI,.07,1)*(wet?.39:1);
 if(place9())goal=Math.min(8.3,goal);
 r.speed=mix(r.speed,goal,1-Math.exp(-(r.air?.72:goal>r.speed?2.2:5.1)*dt));
 if(blocked(P.x+sn*.49,P.z+cs*.49,.306))r.speed=Math.min(r.speed,1.22);
 r.lean=mix(r.lean,clamp(turn*.46,-.16,.16)*Math.min(1,r.speed/4),1-Math.exp(-dt*8));
 velX=r.speed*sn;velZ=r.speed*cs;
 if(!r.air)r.step+=dt*r.speed*mix(2.91,1.17,clamp(r.speed/12,0,1));
 if(!blocked(P.x+velX*dt,P.z+velZ*dt))l.ridden+=r.speed*dt
}
function mountKey10(){
 if(P.walk19)return notify('Return to the courtyard to mount.');
 if(!started||modal)return;
 if(P.road.trip)return stop10(false);
 if(P.road.mounted)return dismount10();
 if(!P.road.lesson)return openPanel('ride10');
 rideNow10(P.road.active)
}
function rideNow10(i){
 let l=P.road;if(P.walk19||P.room||airborne11()||!land9()||arena||l.trip||!l.lesson||!mounts10[i]||!(l.owned&1<<i)||swing||work10||vy!==0)return notify('Stand still outdoors to mount.');
 closePanel();l.active=i;l.mounted=true;guard=false;lockId='';focus=null;ride10.speed=ride10.air=ride10.lean=0;dodgeT=0;save(true);notify('Riding '+mounts10[i].name+' · Shift or Faster to gallop')
}
function dismount10(){
 if(airborne11())return notify('Land with Space before dismounting.');if(!P.road.mounted||ride10.air)return;
 P.journey.flight=0;P.road.mounted=false;ride10.speed=velX=velZ=0;ride10.fast=false;bodyCache.delete(P);closePanel();save(true);notify('Dismounted · Call your mount with Ride')
}
function lesson10(){
 if(!yardHere10()||P.road.lesson)return;
 P.road.lesson=true;P.road.owned|=1;give9('herb',1);give9('grain',2);give9('honey',1);give9('fish',1);give9('gem',1);sound('level');save(true);renderPanel()
}
function stableMenu10(){return tackMenu11()+baseStable11()}
function baseStable11(){
 let l=P.road,q=yardHere10(),n=nearestYard10(),a=q&&actors.find(o=>o.groom10&&dist(o,q)<6),t=l.trip;
 if(t)return `<h3>To ${yards10[t.to].town}</h3><p>${Math.floor(t.miles)} m traveled</p><button onclick="stop10(false)">Get off here</button>`;
 let s=`<div class="where9"><small>${q?'STABLE YARD':'RIDING'} · ${l.lesson?'RANK '+ridingRank10():'FIRST LESSON'} · ${P.gold} GOLD</small><h3>${q?a?.name+' · '+q.town:n.name}</h3><p>${!land9()?'Visit a stable on the surface.':q?l.lesson?'Choose a mount or hire a coach. Take it slowly near wild creatures.':'Learn the reins for free. Your instructor provides a chestnut courser and five kinds of bait.':'Follow the gold horseshoe. Approach the yard and use the prompt for lessons and rides.'}</p>${q?!l.lesson?'<button class="primary" onclick="lesson10()">Learn riding & taming</button>':'':`<button class="primary" onclick="guide10(yards10[${n.coach}])">Mark nearest stable · ${Math.round(dist(P,n))} m</button>`}</div>`;
 if(l.lesson)s+=`<p>${Math.floor(l.ridden)} m ridden · Every 240 m improves endurance, up to rank 10. Press Z to ride or dismount, Shift to gallop, Space to jump.</p>`;
 s+=`<div class="bar9"><button onclick="openPanel('map')">World map</button><button onclick="openPanel('tools10')">Work tools</button></div>`;
 if(q&&!l.mounted){
 s+=`<h3>Horse transport</h3><p>Choose a cart for 4 gold or a faster covered coach for 9. You can get off anywhere.</p>`+yards10.filter(y=>y!==q&&continentYard14(y.coach)===continentYard14(q.coach)).map(y=>`<div class="row9"><strong>${y.town}</strong><button onclick="board10(${y.coach},false)" ${P.gold<4?'disabled':''}>Cart</button><button onclick="board10(${y.coach},true)" ${P.gold<9?'disabled':''}>Coach</button></div>`).join('')
 }
 s+='<h3>Mounts & wild ranges</h3>';
 return s+mounts10.map((m,i)=>{
 let own=l.owned&1<<i;
 return `<div class="row9"><div><strong>${m.name}</strong><p>${m.skill} · ${m.speed} m/s<br>${own?'Bonded':i?'Bring '+stuff9[m.bait][0]:'Free with riding lesson'}</p></div>${own?`<button onclick="rideNow10(${i})">Ride</button>`:i?`<button onclick="guide10(pastures10[${i-1}])">Track</button>`:''}</div>`
 }).join('')
}
function tamePanel10(){
 let t=taming10,m=mounts10[t.i],s=t.stage,l=P.road;
 if(!l.lesson)return `<p>Learn to approach wild animals at a stable first.</p><button onclick="openPanel('ride10')">Find a stable</button>`;
 if(l.owned&1<<t.i)return `<h3>${m.name} joined your stable</h3><button class="primary" onclick="rideNow10(${t.i})">Ride now</button>`;
 let cues=['It shies away, ears pinned. Give it space.','It sniffs your pack. Offer its favorite food.','It lowers its head. Reach out slowly.'];
 let choices=['Wait quietly','Offer '+stuff9[m.bait][0]+' ('+qty9(m.bait)+')','Stroke its neck'];
 return `<div class="where9"><small>WILD BOND · ${s}/3</small><h3>${m.name}</h3><p>${cues[s]}</p></div>${choices.map((c,i)=>`<button class="tile" onclick="bond10(${i})">${c}</button>`).join('')}<p>${t.msg||'Use the animal’s posture to choose a response.'}</p>`
}
function bond10(option){
 let t=taming10;if(!t||modal!=='tame10'||!P.road.lesson||t.stage>=3||dist(wild10[t.i-1],P)>4.33)return;
 let m=mounts10[t.i];if(option!==t.stage){t.msg='It pulls back. Wait until it relaxes.';t.stage=0}
 else if(option===1&&!qty9(m.bait))t.msg='You need '+stuff9[m.bait][0]+'. Visit a market.';
 else{t.stage++;t.msg='';if(t.stage===3){
 if(!qty9(m.bait))return;give9(m.bait,-1);P.road.owned|=1<<t.i;P.road.tamed|=1<<t.i;P.road.active=t.i;train9('Hunting',3);exp(32);save(true);sound('level')
 }}
 renderPanel()
}
