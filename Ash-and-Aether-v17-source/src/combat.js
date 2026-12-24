function forceStep(a,dt){
 let x=a.x,z=a.z,vx=a.kx||0,vz=a.kz||0;
 moveEntity(a,vx*dt,vz*dt);
 let wall=false;
 if(Math.abs(a.x-x)<.00005&&Math.abs(vx)>.6){wall=Math.abs(vx)>4.1;vx*=-.21}
 if(Math.abs(a.z-z)<.00005&&Math.abs(vz)>.6){wall=wall||Math.abs(vz)>4.1;vz*=-.21}
 let damping=Math.exp(-dt*(a===P?9.6:8.7));
 a.kx=vx*damping;a.kz=vz*damping;
 if(Math.abs(a.kx)+Math.abs(a.kz)<.045)a.kx=a.kz=0;
 if(wall)kick7(a,Math.atan2(vx,vz),5);if(wall&&a.kind==='enemy'&&targetable(a)){
 a.stun=Math.max(a.stun||0,.78);a.wind=0;feedback(a,'Wall impact');hit(a,Math.round(7+P.level*1.5))
 }
}
function feedback(a,text){
 floaters.push({x:a.x,z:a.z,y:height(a.x,a.z)+(a.boss?4.2:2.76),text,t:.86})
}
function impact(a,dmg,force=3,dir=bearing(P,a),source=P){
 if(!targetable(a))return;
 let heavy=force>9,enemy=a.kind==='enemy',ally=source!==P;
 if(enemy){
 if(!ally){
 if(force>=11)sigil6(a);if(P.advanced&&P.classId==='Artificer')dmg+=P.weapon*2;
 P.hp=Math.min(maxHP(),P.hp+bonuses6().drain+(perk(0)?4:0));
 if(perk(1)&&a.hp<a.maxHp*.5)dmg*=1.35
 }
 let behind=Math.abs(angleDiff(a.dir,bearing(a,source)))>2.31;
 if(behind&&!a.alert&&!a.trial){dmg*=1.65;feedback(a,'Ambush')}
 if(a.brace>0&&!behind&&!heavy){dmg*=.42;force*=.67;feedback(a,'Blocked')}
 let m=poiseMax(a);
 a.poise=Math.min(m,(a.poise||0)+force*4.1+dmg*.066);
 a.recover=2.25;
 if(a.poise>=m||heavy&&a.brace>0){
 a.poise=0;a.broken=a.boss?.77:1.25;a.stun=a.broken;a.wind=a.brace=0;feedback(a,'Guard broken');force+=3;burst(a,[.56,.84,1],16)
 }else if(a.broken>0)dmg*=1.4;
 else if(!a.boss&&!a.wind&&a.brace<=0)a.stun=force>6?.31:.094;
 impulse(a,dir,force*(a.trial?.77:1));
 a.alert=6;a.lastX=P.x;a.lastZ=P.z;
 if(!ally){a.lastStyle=heavy?'power':force===5?'ranged':'quick';a.observed=(a.observed||0)+1}
 }
 hit(a,Math.max(1,Math.round(dmg)));burst(a);
 if(!ally&&dist(P,a)<3.1){hitStop=Math.max(hitStop,heavy?.078:.034);shake=heavy?.092:.032}
}
function powerStrike(){if(!modal&&started&&actionBlock10(powerStrike))return;
 if(!started||modal||swing||lastAttack>0||stagger>0||dodgeT>0)return;
 if(P.sta<27){notify('Power strike needs 27 stamina.');return}
 guard=false;let bow=P.classId==='Ranger'||P.classId==='Arcanist';
 let a=target(bow?25:3.9,1.52);if(a)playerYaw=bearing(P,a);
 let span=bow?.92:P.classId==='Artificer'?1.02:.87;
 swing={age:0,duration:span,approach:a&&!bow?clamp(dist(a,P)-1.45,0,1.39):0,side:1,power:atk()*(counter>0?3.22:2.15),seen:new Set(),ranged:bow,heavy:true,charged:true};
 P.sta-=27;chainClock=0;queued=0;counter=0;lastAttack=span;
}
function rangedShot(dir,power,spd=23,pierce=false,charged=false){
 let enemy=target(27,1.6),start=py+1.35,speed=charged?32:spd;
 let life=enemy?dist(P,enemy)/speed:.58,gravity=P.classId==='Ranger'?9.81:1.35;
 let end=enemy?height(enemy.x,enemy.z)+(enemy.boss?1.83:enemy.species==='beast'?.8:1.14):start;
 let vertical=(end-start)/Math.max(.042,life)+gravity*life*.5;
 shots.push({x:P.x,z:P.z,y:start,vy:vertical,g:gravity,dir,power,spd:speed,pierce:pierce||charged,charged,seen:new Set(),t:1.32})
}
function shotStep(s,dt){
 let n=Math.max(1,Math.ceil(s.spd*dt/.16));
 for(let i=0;i<n;i++){
 let step=dt/n;s.t-=step;s.x+=Math.sin(s.dir)*s.spd*step;s.z+=Math.cos(s.dir)*s.spd*step;
 s.y+=s.vy*step-.5*s.g*step*step;s.vy-=s.g*step;
 if((blocked(s.x,s.z,.03)&&s.y-height(s.x,s.z)<4)||s.y<height(s.x,s.z)){s.t=0;return}
 for(let a of actors){
 if(!targetable(a)||s.seen.has(a)||dist(a,s)>(a.boss?.78:a.species==='beast'?.63:.46))continue;
 let y=s.y-height(a.x,a.z),cap=a.kind==='dummy'?2.46:a.boss?3.5:a.species==='beast'?1.48:2.12;
 if(y<-.03||y>cap)continue;
 impact(a,s.power*(y>cap*.83?1.32:1),s.charged?13:5,s.dir);s.seen.add(a);
 if(!s.pierce){s.t=0;return}
 }
 }
}
function adjustStrike(s,a,blade,prev,dir){
 let head=blade[1],velocity=Math.hypot(head[0]-prev[1][0],head[1]-prev[1][1],head[2]-prev[1][2])*60;
 let momentum=clamp((velX*Math.sin(dir)+velZ*Math.cos(dir))*.039,-.15,.26);
 let scale=clamp(.91+velocity*.0077+momentum,.86,1.29);
 let force=(s.charged?14:s.heavy?8:4)*(P.classId==='Artificer'?1.18:1);
 impact(a,s.power*scale,force*scale,dir);
 impulse(P,dir+PI,.062*force);
}
function fightHUD(){
 let a=focus||actors.filter(v=>v.kind==='enemy'&&!v.dead&&dist(P,v)<7).sort((a,b)=>dist(a,P)-dist(b,P))[0];
 let ui=$('balance');ui.classList.toggle('hidden',!a||a.kind!=='enemy');
 if(a?.kind==='enemy'){
 $('balanceBar').style.width=(a.broken>0?100:100*(a.poise||0)/poiseMax(a))+'%';
 $('balanceText').textContent=a.broken>0?'Exposed · +40% damage':a.brace>0?'Blocking · Power strike':a.wind>0?'Incoming · Parry':a.task||'Stability';
 }
 $('heavy').disabled=!!swing||P.sta<27||stagger>0||lastAttack>0;
}
