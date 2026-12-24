function steerActor(a,x,z,speed,dt){
 let dx=x-a.x,dz=z-a.z,len=Math.hypot(dx,dz);if(len<.34)return;
 let dir=Math.atan2(dx,dz),step=Math.min(len,speed*dt),sign=a.phase>3?1:-1;
 for(let offset of [0,.52,-.52,1.1,-1.1,1.57,-1.57,2.1]){
 let theta=dir+offset*sign,u=Math.sin(theta),v=Math.cos(theta);
 if(a.family14&&!adult14(a)&&venue183(building15(a.x+u*.44,a.z+v*.44,.5)))continue;
 if(blocked(a.x+u*.44,a.z+v*.44))continue;
 if(actors.some(b=>b!==a&&!b.away&&!b.dead&&b.kind!=='resource'&&b.kind!=='relic'&&Math.abs(b.x-a.x)<1.3&&Math.abs(b.z-a.z)<1.3&&Math.hypot(a.x+u*.43-b.x,a.z+v*.43-b.z)<.57))continue;
 a.dir=theta;a.x+=step*u;a.z+=step*v;a.moving=true;a.stride=(a.stride||0)+step*2.9;return
 }}
function thinkResident(a,dt,d){
 if(a.night183)return nightMind183(a,dt,d);
 if(a.watch18&&a!==buddy){a.dir+=angleDiff(d<4?bearing(a,P):.38*Math.sin(worldTime*.64+a.phase),a.dir)*Math.min(1,dt*5);a.task="On gate duty";return}
 if(a.field17!=null&&a!==buddy)return mind17(a,dt,d);
 if(a.family14&&familyMind14(a,dt,d))return;
 if(a.teacher||a.guest||a.groom10){a.dir+=angleDiff(bearing(a,P),a.dir)*dt*4;a.task=a.groom10?'Riding instructor':a.teacher?'Instructor':'Visitor';return}
 if(a.civil!==undefined&&a!==buddy&&civil11(a,dt,d))return;if(a.civil!==undefined&&a!==buddy){let u=worldTime*.23+a.phase;if(d<3){a.dir+=angleDiff(bearing(a,P),a.dir)*dt*5;a.task='Greeting'}else {a.task='Market errands';walk(a,a.homeX+Math.sin(u)*2.4,a.homeZ+Math.cos(u)*3,.83,dt)}return}
 let t=P.time,home=a.homeX,z=a.homeZ,threat=actors.find(b=>b.kind==='enemy'&&b.dead<=0&&dist(b,a)<10);
 let marshal=a.role==='Camp marshal',aid=a.role==='Herbalist';
 a.release=Math.max(0,(a.release||0)-dt);if(a===buddy&&allyPlan(a,d,dt))return;if(threat){a.task=marshal?'Defending the camp':'Seeking shelter';
 if(marshal){if(dist(a,threat)>2)walk(a,threat.x,threat.z,4,dt);else if(a.cd<=0){a.dir=bearing(a,threat);a.cd=1.5;threat.hp=Math.max(1,threat.hp-23);threat.stun=.7;burst(threat)}}
 else{let dir=bearing(threat,a);walk(a,a.x+Math.sin(dir)*5,a.z+Math.cos(dir)*5,3.8,dt)}return}
 if(d<5&&aid&&P.hp<maxHP()*.7&&a.cd<=0){a.cd=32;remember(a,'I treated your injuries in the square.');P.hp=Math.min(maxHP(),P.hp+36);notify(a.name+' dressed your wounds');a.task='Treating wounds';return}
 if(a.id==='camp-npc1'&&P.quest===0&&P.training>=3&&Math.hypot(P.x,P.z)<21){
 a.task='Ready for debrief';if(d>2.95)walk(a,P.x,P.z,2.8,dt);else a.dir=bearing(a,P);return}
 if(buddy===a){a.task='Following you';if(d>2.65)walk(a,P.x,P.z,d>7?8:4.2,dt);else a.dir=bearing(a,P);return}
 if(socialPulse(a,d))return;if(d<2.6){a.task='Greeting you';a.dir=bearing(a,P);return}
 let x=home,y=z,shift=Math.floor((combatClock+a.phase*3)/8);
 if(t<6||t>21){a.task='Resting';y-=5;x+=1}
 else if(t>=12&&t<14){a.task='At lunch';x=home*.6+(a.setX||0)*.4;y+=4}
 else if(t>18){a.task='At the evening market';y+=8;x+=Math.sin(a.phase)*3}
 else if(marshal){a.task='Inspecting the yard';x+=3+5*Math.sin(shift*.8);y+=5+4*Math.cos(shift*.8)}
 else if(aid){a.task='Harvesting herbs';x-=5+hash(shift,7)*6;y+=7+hash(shift,4)*4}
 else if(a.role==='Forgekeeper'){a.task='Tempering steel';x+=5;y-=4+Math.sin(shift)}
 else{a.task=a.role==='Merchant'?'Trading':'Surveying roads';x+=(hash(shift,Math.floor(a.phase*30))-.5)*8;y+=Math.sin(shift+a.phase)*5}
 walk(a,x,y,1.3,dt)
}
function thinkEnemy(a,dt,d){if(a.bandit11&&raidAI11(a,dt,d))return;if(special8(a,dt,d))return;
 let beast=a.species==='beast',home=Math.hypot(a.x-a.homeX,a.z-a.homeZ),yawTo=bearing(a,P),see=d<16&&(d<6.7||Math.abs(angleDiff(yawTo,a.dir))<1.5)&&clearLine(a,P);
 a.release=Math.max(0,(a.release||0)-dt);a.alert=Math.max(0,(a.alert||0)-dt);
 if(see||d<10&&(swing||keys.shift)&&clearLine(a,P)){
 if(a.alert<=0)for(let b of actors)if(b.kind==='enemy'&&dist(a,b)<10){b.alert=4;b.lastX=P.x;b.lastZ=P.z}
 a.alert=5;a.lastX=P.x;a.lastZ=P.z;
 }
 if(a.trial||P.vault){a.alert=8;see=true;a.lastX=P.x;a.lastZ=P.z}if(a.wind>0){a.wind-=dt;a.task='Winding up';
 if(a.wind<=0){a.release=.34;a.cd=beast?1.24:1.68;if(d<2.85+race11().radius-.26&&Math.abs(angleDiff(a.dir,yawTo))<.97&&clearLine(a,P)&&py-height(a.x,a.z)<1.58)incoming(a)}
 return}
 if(a.release>0)return;
 if(home>34||a.retreat&&home>2){a.retreat=true;a.task='Returning';walk(a,a.homeX,a.homeZ,4,dt);return}a.retreat=false;
 if(a.alert<=0){a.task='Patrolling';let u=combatClock*.19+a.phase;walk(a,a.homeX+Math.sin(u)*4,a.homeZ+Math.cos(u)*4,1.1,dt);return}
 if(!see){a.task='Searching';let px=a.lastX??a.homeX,pz=a.lastZ??a.homeZ;if(Math.hypot(px-a.x,pz-a.z)<1.2){a.dir+=dt*2.2;a.task='Scanning'}else walk(a,px,pz,2.6,dt);return}
 if(tactic(a,dt,d,see,yawTo,beast))return;
 if(d<2.22&&a.cd<=0){a.dir=yawTo;a.wind=beast?.47:.74;a.task='Winding up';return}
 if(d<3.1&&a.cd>.15){let theta=yawTo+(a.phase>3?1:-1)*2;a.task='Circling';walk(a,a.x+Math.sin(theta),a.z+Math.cos(theta),1.8,dt);a.dir=yawTo;return}
 let flank=beast&&d>3.5?Math.sin(a.phase)*1.9:0;a.task=flank?'Flanking':'Closing in';
 if(d>1.58)walk(a,P.x+Math.cos(yawTo)*flank,P.z-Math.sin(yawTo)*flank,beast?4.75:3.1,dt);a.dir=yawTo
}
