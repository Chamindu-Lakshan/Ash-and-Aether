const questData=[];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let log=[],audio=null;function sound(type){if(muted||!audioGate11(type))return;if(type==='step'&&mix12)return foot12();try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();let t=audio.currentTime,o=audio.createOscillator(),g=voice11(audio);o.type=type==='level'?'sine':'triangle';o.frequency.setValueAtTime(type==='step'?91:type==='warning'?148:type==='strike'?230:type==='level'?520:760,t);o.frequency.exponentialRampToValueAtTime(type==='strike'?65:type==='level'?1040:260,t+.15);g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(type==="step"?.008:.038,t);g.gain.exponentialRampToValueAtTime(.001,t+.23);o.connect(g);o.start(t);o.stop(t+.24)}catch{}}
function notify(msg){$('notice').textContent=msg;noticeT=3.5;P.log.unshift(msg);P.log=P.log.slice(0,35)}
function exp(n){P.xp+=n;while(P.xp>=xpGoal()){P.xp-=xpGoal();P.level++;P.points+=2;P.hp=maxHP();P.mp=maxMP();sound('level');emit11('level',P.level);notify('LEVEL '+P.level+' · 2 mastery points earned')} }
function checkQuest(fromTalk=false){let q=questData[P.quest];if(!q||!q[2]()||P.quest===0&&!fromTalk)return;P.quest++;if(P.quest===1){P.kit.blueprint=true;P.kit.leather+=2;P.ore+=3}P.gold+=P.quest*35;exp(75+P.quest*30);notify('Quest complete · '+q[0]);save(true)}
function targetable(a){return !a.away&&a.dead<=0&&['enemy','dummy'].includes(a.kind)}
function hit(a,dmg){if(a.dead>0)return;emit11('hit',{a,dmg});if(a.kind==='enemy'){let q=P.profile.forgeHistory['0-'+P.kit.worn[0]];P.profile.wear=Math.min(100,P.profile.wear+(q?.finish==='wrap'?.21:.38)*(q?1.3-(q.toughness||5)*.06:1))}a.hit=.24;if(a.kind==='dummy'){P.training++;if(P.training===3){lockId='';notify('Training complete · Rowan will meet you in the yard')}if(P.training<=10)exp(12);floaters.push({x:a.x,z:a.z,y:height(a.x,a.z)+2.5,t:.7,text:String(dmg)});return}a.hp-=dmg;floaters.push({x:a.x,z:a.z,y:height(a.x,a.z)+2.5,t:.8,text:String(dmg)});if(a.hp<=0){a.dead=a.trial||a.bandit11?1e9:28;a.special=null;a.arc=0;a.moving=false;P.kills++;if(a.species==='beast'){P.kit.leather+=1+Math.ceil(level9('Hunting')/4)+bonus10('Hunting');train9('Hunting')}else P.kit.spark++;P.gold+=balance11.kill+a.rank*7;P.ore+=1+Math.floor(hash(a.homeX,a.homeZ,P.kills)*3);if(P.realm==='abyss')P.essence++;exp(40+a.rank*13);notify(a.name+(a.species==='beast'?' · +1 hide':' · +1 shard'));recordKill8(a);checkQuest()}}
let swing=null,guardAge=0,stagger=0,counter=0,chain=0,chainClock=0,queued=0,rollCD=0,track=null,focus=null,shots=[],sparks=[],shake=0,combatClock=0,lockId='',buddy=null;
function resetAction(){climbing192=null;P.lift191=0;P.walk19=0;reset10();resetZone11();door9=null;sign9='';bodyCache.delete(P);fit6=null;gearNote=haul='';if(viewMode)toggleView();clothState=[];landing=casting=hitStop=0;stepState=PI;waypoint=null;endTrial();tonicWait=0;tempering=0;worldCache='';shadeRealm='';fx=[];swing=null;guard=false;guardAge=stagger=counter=chainClock=chain=queued=rollCD=dodgeT=shake=lastAttack=0;shots=[];sparks=[];fx=[];floaters=[];lockId='';buddy=null;playerYaw=PI;P.hit=0;P.stride=0;P.kx=P.kz=0;endJoy();for(let k in keys)keys[k]=false}
const angleDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),bearing=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
function blocked(x,z,r=.26,walk=false,skip=null){
 for(let c of colliders)if(c.climb192&&c!==skip&&touches192(c,x,z,r))return true;
 let q=region192(x,z);
 if(q&&staticHit192(q,x,z,r,walk))return true;
 if(q?.major)return false;
 if(city191(x,z))return hit191(x,z,r,walk);if(walk&&land9()){const p=palaceAt182(x,z);if(p){let w=wallBlock19(p,x,z,r);if(w!==null)return w}}if(land9()&&bridgeBlock182(x,z,r))return true;if(land9()&&blockHouse15(x,z,r,walk))return true;if(P.ex&&edges9(x,z,r))return true;for(let c of colliders){if(c.climb192)continue;if(c.tree12&&P.life.cool[c.tree12]>time9())continue;let dx=Math.abs(x-c.x),dz=Math.abs(z-c.z);if(dx>c.rx+r||dz>c.rz+r)continue;if(c.rx>2||c.rz>2||Math.hypot(dx/(c.rx+r),dz/(c.rz+r))<1)return true}return false}
function clearLine(a,b){let n=Math.ceil(dist(a,b)*2.5);for(let i=1;i<n;i++)if(blocked(mix(a.x,b.x,i/n),mix(a.z,b.z,i/n),.02))return false;return true}
function moveEntity(a,x,z){if(a===P&&land9()&&!airborne11()&&oceanCoast14(a.x+x,a.z+z)<-32&&oceanCoast14(a.x+x,a.z+z)<oceanCoast14(a.x,a.z)&&!(P.road.mounted&&P.road.active===5))return;let r=a===P?race11().radius:.26;if(!blocked(a.x+x,a.z,r,a===P))a.x+=x;if(!blocked(a.x,a.z+z,r,a===P))a.z+=z}
function target(max,arc=PI*.6){
 return actors.filter(a=>targetable(a)&&dist(a,P)<max&&Math.abs(angleDiff(bearing(P,a),playerYaw))<arc&&clearLine(P,a)).sort((a,b)=>dist(a,P)-dist(b,P))[0]
}
function lock(){if(riding10())return;if(lockId){lockId='';return}let a=target(19,PI);if(!a){notify('No target in sight');return}lockId=a.id;playerYaw=bearing(P,a)}
function defend(on){if(climbing192)return;if(!on)buffer11.guard=0;if(on&&(P.road.trip||work10||!interrupt11("guard")))return;if(on&&started&&!modal)P.road.drawn=true;if(!started||modal||stagger>0||dodgeT>0||swing||P.sta<2)on=false;if(on&&!guard){guardAge=0;if(focus)playerYaw=bearing(P,focus)}guard=on}
function burst(a,tint=gold,n=9){shake=.054;for(let i=0;i<n;i++){let p=Math.random()*TAU,r=.5+Math.random()*3;sparks.push({x:a.x,z:a.z,y:height(a.x,a.z)+1.22,vx:Math.cos(p)*r,vz:Math.sin(p)*r,vy:Math.random()*4,t:.18+Math.random()*.22,tint})}}
function attack(){if(climbing192)return;if(!modal&&started&&actionBlock10())return;
 if(!started||modal||stagger>0||dodgeT>0||guard)return;
 if(swing){if(swing.age>swing.duration*.37)queued=.48;return}
 if(lastAttack>0||P.sta<7)return;
 let ranged=P.classId==='Ranger'||P.classId==='Arcanist',a=target(ranged?22:3.2,1.23);
 if(a)playerYaw=bearing(P,a);
 let approach=!ranged&&a?clamp(dist(a,P)-1.73,0,.77):0;
 chain=chainClock>0?(chain+1)%3:0;chainClock=1.22;
 P.sta-=7;let duration=chain===2?.73:.51;
 swing={age:0,duration,approach,side:chain===1?-1:1,power:atk()*[1,1.16,1.63][chain]*(counter>0?1.8:1),seen:new Set(),ranged,heavy:counter>0||chain===2};
 counter=0;lastAttack=duration;queued=0;
}
function bladePose(){let s=physique(P,true).s,r=clamp(Math.hypot(velX,velZ)/5,0,1),m=gait(P,model(P.x,py+floor7(P.x,P.z)-height(P.x,P.z),P.z,playerYaw,s,s,s),r,P.stride||0,true).blade;return [pt(m,0,0,.1),pt(m,0,0,P.classId==='Artificer'?1.16:1.37)]}
function sweep(dt){
 if(!swing){if(queued>0&&lastAttack<=0)attack();return}
 let s=swing,u=s.age/s.duration;s.age+=dt;let f=s.age/s.duration;clipEvents11(s,u,f);
 if(s.approach>0&&u<.31){let lunge=s.approach*(smooth(Math.min(f/.31,1))-smooth(u/.31));moveEntity(P,Math.sin(playerYaw)*lunge,Math.cos(playerYaw)*lunge)}
 if(s.release11){sound('strike');if(s.ranged)rangedShot(playerYaw,s.power,23,false,!!s.charged)}
 if(s.active11&&!s.ranged){
 let blade=bladePose(),prev=s.prev||blade;s.prev=blade;
 for(let a of actors){if(!targetable(a)||s.seen.has(a)||dist(a,P)>3.3*race11().reach||!clearLine(P,a))continue;
 let floor=height(a.x,a.z),h=a.species==='beast'?1.29:2.18;
 for(let i=0;i<=7;i++){
 let x=mix(blade[0][0],blade[1][0],i/7),z=mix(blade[0][2],blade[1][2],i/7),y=mix(blade[0][1],blade[1][1],i/7);
 let ox=mix(prev[0][0],prev[1][0],i/7),oz=mix(prev[0][2],prev[1][2],i/7),dx=x-ox,dz=z-oz;
 let t=clamp(((a.x-ox)*dx+(a.z-oz)*dz)/(dx*dx+dz*dz+.00001),0,1);
 let interpY=mix(mix(prev[0][1],prev[1][1],i/7),y,t);if(Math.hypot(ox+dx*t-a.x,oz+dz*t-a.z,Math.max(floor-interpY,interpY-floor-h,0))<(a.boss?.86:a.species==='beast'?.72:.54*race11().reach)){s.seen.add(a);adjustStrike(s,a,blade,prev,bearing(P,a));break}
 }}
 let p=blade[1];sparks.push({x:p[0],y:p[1],z:p[2],vx:0,vy:.25,vz:0,t:.095,tint:P.kit.rune?aura6():[1,.81,.44]})
 }
 if(f>=1)swing=null;
}
function cast(i){if(climbing192)return;if(P.road.mounted&&!modal)return mountedAttack11('skill',i);if(!modal&&started&&actionBlock10(()=>cast(i)))return;
 if(!started||modal||cool[i]>0||stagger>0||swing||dodgeT>0)return;
 let cost=skillCost(i);if(P.mp<cost){notify('Focus is recovering');return}
 casting=.46;defend(false);P.mp-=cost;if(aug12(i*2))P.mp=Math.min(maxMP(),P.mp+6);cool[i]=(aug12(i*2+1)?.8:1)*(3+i*2)*(perk(7)?.75:1);let pow=atk()*(1.28+i*.5+P.skills[i]*.25),r=[4.6,6.4,8][i],c=P.classId;
 let a=target(21,1.6);if(a)playerYaw=bearing(P,a);sound('level');
 if(c==='Ranger'&&i===2){P.sta=100;rollCD=0;dodge();counter=2;return}
 if(c==='Ranger'||(c==='Arcanist'&&i===0)){for(let j=i===1?-2:0;j<=(i===1?2:0);j++)rangedShot(playerYaw+j*.14,pow,24,i===0);return}
 let center=c==='Arcanist'&&i===2&&a?a:P;
 fx.push({x:center.x,z:center.z,r,t:.45,color:i===0?[1,.6,.2]:i===1?[.39,.84,1]:[1,.5,.35]});
 for(let v of actors)if(targetable(v)&&dist(v,center)<r&&clearLine(center,v)&&(i!==0||Math.abs(angleDiff(bearing(P,v),playerYaw))<1.25)){impact(v,pow,i===0?9:6);if(c==='Arcanist'&&i===1)v.stun=2}
 if(c==='Vanguard'&&i===2){P.hp=Math.min(maxHP(),P.hp+35);counter=2}
}
function dodge(){if(climbing192)return;if(riding10()||work10||!interrupt11("dodge"))return;if(!started||modal||P.sta<(perk(2)?10:18)||rollCD>0||stagger>0)return;guard=false;swing=null;P.sta-=perk(2)?10:18;if(P.advanced&&P.classId==='Ranger')counter=1.4;dodgeT=.34;rollCD=balance11.dodge;P.rollYaw=Math.hypot(velX,velZ)>1?Math.atan2(velX,velZ):playerYaw}
function incoming(a){if(P.road.trip||airborne11()&&py-height(a.x,a.z)>3.4)return;
 if(dodgeT>.056)return;
 let frontal=Math.abs(angleDiff(playerYaw,bearing(P,a)))<1.38,dmg=(1-bonuses6().def/100)*(7+a.rank*3)*(perk(5)?.78:1);
 if(guard&&frontal&&guardAge<balance11.parry){a.stun=1.25;kick7(a,a.dir+PI,7);a.kx=-Math.sin(a.dir)*7;a.kz=-Math.cos(a.dir)*7;counter=1.65;if(perk(3))P.mp=Math.min(maxMP(),P.mp+25);burst(a,[.53,.95,1],20);emit11('parry',a);notify('Parried · strike now for bonus damage');sound('level');return}
 if(guard&&frontal&&P.sta>=10){P.sta-=10;dmg*=P.advanced&&P.classId==='Vanguard'?0:.18}else{if(guard&&frontal){guard=false;stagger=.54*race11().stun}else stagger=.21*race11().stun;swing=null}
 P.hp=Math.max(0,P.hp-Math.ceil(reduce11(dmg)));P.hit=.2;impulse(P,a.dir,dmg*.28);
 burst(P,[1,.34,.14]);floaters.push({x:P.x,z:P.z,y:py+2.48,text:'−'+Math.ceil(dmg),t:.76});
 if(P.hp<=0){openPanel('defeat');save(true)}
}
function updateShots(dt){
 for(let s of shots)shotStep(s,dt);
 shots=shots.filter(s=>s.t>0);for(let s of sparks){s.t-=dt;s.x+=s.vx*dt;s.z+=s.vz*dt;s.y+=s.vy*dt;s.vy-=7*dt}
 sparks=sparks.filter(s=>s.t>0)
}

function jump(){if(tryClimb192())return;if(P.lift191||P.room||P.walk19)return;if(canFly11()&&!modal)return flyToggle11();if(P.road.trip||work10)return;if(riding10()&&started&&!modal&&!ride10.air&&ride10.energy>=12){ride10.air=1;ride10.energy-=12;vy=8.1;return}if(started&&!modal&&vy===0&&Math.abs(py-height(P.x,P.z))<.15){vy=7.2;P.sta=Math.max(0,P.sta-4)}}
