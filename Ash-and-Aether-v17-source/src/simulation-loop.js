function update(dt){
 worldTime+=dt;if(!started||modal)return;familyClock183();bridgeTick182(dt);tick11(dt);tick12(dt);seaTrade14(dt);tick10(dt);if(P.voy)cruise9(dt);if(waypoint?.convoy!=null){let t=P.journey.convoys[waypoint.convoy];if(t){waypoint.x=t.x;waypoint.z=t.z}}direction191();if(waypoint&&!waypoint.id&&dist(P,waypoint)<4){waypoint=P.road.pin=null;notify('Waypoint reached')}arenaStep(dt);if(modal)return;combatClock+=dt;P.time+=dt*.055;if(P.time>=24){P.time-=24;P.day++;updateSeason8()}
 if(noticeT>0&&(noticeT-=dt)<=0)$('notice').textContent='';
 guardAge+=dt;stagger=Math.max(0,stagger-dt);P.hit=Math.max(0,(P.hit||0)-dt);shake*=.84;rollCD=Math.max(0,rollCD-dt);
 chainClock-=dt;counter-=dt;queued-=dt;lastAttack=Math.max(0,lastAttack-dt);dodgeT=Math.max(0,dodgeT-dt);cool=cool.map(v=>Math.max(0,v-dt));
 P.mp=Math.min(maxMP(),P.mp+((perk(6)?7.3:4.3)+(P.profile.bonded>time9()?3:0)+(companion183()?1:0))*dt);
 if(!actors.some(a=>a.kind==='enemy'&&a.dead<=0&&dist(P,a)<14))P.hp=Math.min(maxHP(),P.hp+1.8*dt);
 let x=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy[0]+padMove11[0],z=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy[1]+padMove11[1],len=Math.max(1,Math.hypot(x,z)),c=Math.cos(yaw),s=Math.sin(yaw),wx=(x*c+z*s)/len,wz=(z*c-x*s)/len,spd=classDefs[P.classId].speed+(P.race==='Sylvan'?.51:0)+P.stats.Agility*.19+bonuses6().speed;
 if(!riding10()&&keys.shift&&P.sta>1&&!guard&&Math.abs(x)+Math.abs(z)>0){spd*=1.52;P.sta-=14*dt}else if(!swing&&dodgeT===0)P.sta=Math.min(100,P.sta+((guard?4:17)+(P.profile.rested>time9()?5:0))*race11().recovery*dt);
 focus=actors.find(a=>a.id===lockId&&targetable(a)&&dist(P,a)<24);if(!focus&&lockId&&arena){focus=actors.find(a=>a.trial&&!a.dead);lockId=focus?.id||''}if(!focus)lockId='';
 if(focus&&!swing){playerYaw=bearing(P,focus);yaw+=angleDiff(playerYaw+PI,yaw)*dt*6}
 if(!riding10()&&!swing&&!focus&&!guard&&Math.hypot(wx,wz)>.08)playerYaw+=angleDiff(Math.atan2(wx,wz),playerYaw)*(1-Math.exp(-19*dt));
 if(P.room)spd=Math.min(spd,P.x-room9().x>2.05?2.65:3.5);if(P.voy?.helm){spd=0;dodgeT=0}if(P.ex==="reef")spd*=.78;if(!riding10()&&mass11()>capacity11())spd*=.86;if(water9())spd*=.45;if(guard)spd*=.44;if(swing)spd*=.33;if(stagger>0)spd=0;
 if(dodgeT>0){spd=14;wx=Math.sin(P.rollYaw);wz=Math.cos(P.rollYaw)}
 if(riding10())rideStep10(wx,wz,dt);else{if(work10)spd=0;velX=mix(velX,wx*spd,1-Math.exp(-16*dt));velZ=mix(velZ,wz*spd,1-Math.exp(-16*dt))}
 let px=P.x,pz=P.z;
 if(climbing192)advanceClimb192(dt);else{if(P.road.trip)coachStep10(dt);else if(airborne11())flyStep11(dt);else moveEntity(P,velX*dt,velZ*dt);P.stride=(P.stride||0)+Math.hypot(P.x-px,P.z-pz)*1.92;
 syncHouse15();stepWall19();step191();if(!airborne11()){vy-=19*dt;py+=vy*dt;let h=floorY15();if(P.road.trip||riding10()&&ride10.air===0){py=h;vy=0}if(py<=h){if(riding10())ride10.air=0;if(vy< -3.9){landing=Math.min(1,-vy*.12);let r=bodyCache.get(P)||newBody7(P);r.landV=Math.min(5,-vy*.65)}py=h;vy=0}}}landing=Math.max(0,landing-dt*4.4);simulateFabric(dt);casting=Math.max(0,casting-dt);
 let t=townNear(P.x,P.z);if(t&&!P.visited.includes(t.id)){P.visited.push(t.id);notify('Discovered '+t.name);checkQuest()}
 sweep(dt);updateShots(dt);
 for(let a of [P,...actors]){
 if(a.agent192&&a!==buddy){mind192(a,dt);continue}if(a===buddy&&(a.bank191||a.agent192))a.y15=height(a.x,a.z)+(city191()||region192()?P.lift191:0);if(a.bank191&&a!==buddy){mind191(a,dt);continue}if(a.away)continue;if(a.dead>0){a.dead-=dt;if(a.dead<=0){a.dead=0;a.hp=a.maxHp;a.x=a.homeX;a.z=a.homeZ;a.alert=a.wind=a.stun=a.poise=a.broken=a.brace=a.observed=a.fleeUntil=a.surroundUntil=0;a.fled=false}continue}
 if(a.kx||a.kz)forceStep(a,dt);
 if(a===P)continue;
 a.hit=Math.max(0,a.hit-dt);a.cd-=dt;a.moving=false;let d=dist(P,a);
 if(a.court19){courtMind19(a,dt);continue}
 if(d>64||a.kind==='resource'||a.kind==='relic')continue;
 if(!a.court19&&sameRoom15(a)&&!P.road.trip&&d<.79&&d>.001&&py-height(a.x,a.z)<1.5)moveEntity(P,(P.x-a.x)*(.79-d)/d,(P.z-a.z)*(.79-d)/d);
 if(a.kind==='enemy')tickMind(a,dt);if(a.trial){let r=dist(a,arena.t);if(r>10.7){a.x=arena.t.x+(a.x-arena.t.x)*10.7/r;a.z=arena.t.z+(a.z-arena.t.z)*10.7/r}}if(a.stun>0){a.stun-=dt;a.task='Staggered';continue}
 if(a.kind==='enemy')thinkEnemy(a,dt,d);else if(a.kind==='npc')thinkResident(a,dt,d);
 if(modal)return
 }
 advanceBody7(P,dt);if(!P.room&&!P.ex){if(!city191()&&!place9()&&!water9())ecology8(dt);else scuff8(dt);dog9(dt);updateDungeon8()}
 let district=place9();if(district&&!P.life.seen.includes(district.id)){P.life.seen.push(district.id);train9('Exploration',3);notify('Discovered '+district.name)}
 for(let a of actors)if(!a.away&&!a.dead&&(a.kind==='npc'||a.kind==='enemy'&&a.species!=='beast')&&dist(P,a)<48)advanceBody7(a,dt);
 fx=fx.filter(f=>(f.t-=dt)>0);floaters=floaters.filter(f=>(f.t-=dt)>0);checkQuest()
}
