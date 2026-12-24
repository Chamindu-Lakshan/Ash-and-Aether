let flight11=null,mounted11=null;
const saddle11=[['Trail saddle',0,1,1],['Racing saddle',32,1.16,1.07],['Pack saddle',22,.97,.72]];
const armor11=[['No barding',0,1,1],['Hide barding',24,.97,.82],['Sunsteel plates',56,.91,.64]];
function tack11(){
 let j=P.journey,a=armor11[j.armor],s=saddle11[j.saddle];
 return {speed:s[2]*a[2],drain:s[3],def:a[3]}
}
function reduce11(n){return n*(P.road.mounted?tack11().def:1)*(buddy?.trait==='Reserved'&&dist(P,buddy)<6?.8:1)}
function fit11(key,i){
 let k=key==='armor'?'plates':'seats',j=P.journey,[name,price]=(key==='armor'?armor11:saddle11)[i];
 if(!(j[k]&(1<<i))){
 if(!yardHere10()||P.gold<price)return notify('Purchase tack at a stable.');
 P.gold-=price;j[k]|=1<<i
 }
 j[key]=i;save(true);renderPanel()
}
function tackMenu11(){
 if(P.road.trip)return '';
 let j=P.journey;
 let options=(key,bits,items)=>items.map(([name,cost],i)=>{
 let own=j[bits]&1<<i;
 return `<button onclick="fit11('${key}',${i})" ${!own&&(!yardHere10()||P.gold<cost)?'disabled':''}>${j[key]===i?'✓ ':''}${name}${own?'':' · '+cost+'g'}</button>`
 }).join('');
 return `<div class="bar9"><button onclick="openPanel('roads11')">Caravans</button><button onclick="openPanel('map')">Atlas</button></div><details class="item6" ${yardHere10()&&P.road.lesson?'open':''}><summary>Armor & saddles · ${P.gold}g</summary><p>Racing adds 16% speed. Pack adds 65 kg and lowers gallop drain by 28%. Hide and steel reduce mounted melee damage by 18% and 36%, at a cost in speed. Buy at any yard. Tack is shared. Horses wear the visible fittings.</p><div class="bar9">${options('saddle','seats',saddle11)}</div><div class="bar9">${options('armor','plates',armor11)}</div></details><p>Use Strike, Power or a class key in the saddle. On griffins and dragons, Space takes off or lands. Hold R to climb or C to descend. Steer with movement keys.</p>`
}
function canFly11(){return !!P.road.mounted&&P.road.active>=6&&land9()&&!arena}
function airborne11(){return !!flight11&&canFly11()}
function startFlight11(h=10){
 flight11={lift:h,landing:false};ride10.air=1;vy=0;P.journey.flight=h;
 if(h>10)py=height(P.x,P.z)+h
}
function flyToggle11(){
 if(!canFly11())return;
 if(!flight11){startFlight11();notify('Taking off · R climb · C descend · Space land')}
 else{flight11.landing=!flight11.landing;notify(flight11.landing?'Landing · find clear ground':'Flying')}
}
function pilot11(x,z,dt){
 let f=flight11,r=ride10;let mag=Math.min(1,Math.hypot(x,z));
 let theta=mag>.04?angleDiff(Math.atan2(x,z),playerYaw):0;
 playerYaw+=clamp(theta,-dt*2.15,dt*2.15);
 r.lean=mix(r.lean,clamp(theta*.62,-.49,.49),1-Math.exp(-dt*5));
 r.step+=dt*4.2;r.speed=mix(r.speed,(f.landing?0:mag*mounts10[P.road.active].speed*(r.fast||keys.shift?1.47:1)*tack11().speed)*clamp(1-Math.abs(theta)/PI,.05,1),1-Math.exp(-dt*2.5));
 velX=Math.sin(playerYaw)*r.speed;velZ=Math.cos(playerYaw)*r.speed;
 if(!f.landing)f.lift=clamp(f.lift+dt*15*((keys.r||f.up?1:0)-(keys.c||f.down?1:0)),4,58)
}
function flyStep11(dt){
 let f=flight11,x=P.x+velX*dt,z=P.z+velZ*dt;
 let safe=!blocked(x,z,.71)&&!water9(x,z);if(f.landing&&!safe){f.landing=false;f.lift=8;notify('Find open dry ground before landing')}
 let ground=height(x,z),goal=ground+(f.landing?0:Math.max(f.lift,place9(x,z)||townNear(x,z)?13:blocked(x,z,2)?10:4));
 if(py>ground+2||safe){P.x=x;P.z=z;P.road.ridden+=ride10.speed*dt}
 vy=clamp(vy+dt*(15*(goal-py)-6.7*vy),-14,21);py=Math.max(height(P.x,P.z)+.01,py+vy*dt);
 P.journey.flight=Math.round(f.lift);
 if(f.landing&&py-ground<.14){flight11=null;py=ground;vy=0;ride10.air=0;P.journey.flight=0;ride10.speed=0;save(true);notify('Landed')}
}
function mountedAttack11(cmd,i){
 if(mounted11||modal||!started||stagger||work10||lastAttack>0)return;
 let heavy=cmd===powerStrike,skill=cmd==='skill',dragon=P.road.active===7;
 let ranged=airborne11()||dragon||P.classId==='Ranger'||P.classId==='Arcanist';
 let cost=heavy?20:7;if(P.sta<cost||skill&&(cool[i]||P.mp<skillCost(i)))return;
 if(skill){P.mp-=skillCost(i);cool[i]=3+2*i}
 P.sta-=cost;let a=target(ranged?38:4.9,1.82);
 let dir=a?bearing(P,a):playerYaw;
 mounted11={age:0,duration:heavy?.81:.56,dir,ranged,heavy,skill,i,a,power:atk()*(heavy?1.77:skill?1.22+i*.38:1)*(1+clamp(ride10.speed/40,0,.43)),seen:new Set()}
}
function attackStep11(dt){
 let s=mounted11;if(!s)return;
 if(!P.road.mounted||stagger){mounted11=null;return}
 let u=s.age/s.duration;s.age+=dt;let t=s.age/s.duration;clipEvents11(s,u,t);
 if(s.release11){
 sound('strike');
 if(s.ranged){
 let a=s.a,l=a?dist(P,a):18,dir=a?bearing(P,a):s.dir,time=Math.max(.15,l/32),dy=(a?height(a.x,a.z):height(P.x,P.z))-py-1.07;
 for(let j of s.skill&&s.i===1?[-1,0,1]:[0])shots.push({x:P.x,z:P.z,y:py+2.24,dir:dir+j*.162,spd:l/time,vy:dy/time+1.8*time,g:3.6,t:time+.28,power:s.power,charged:s.heavy,pierce:s.heavy,fire11:P.road.active===7,seen:new Set()})
 }
 }
 if(s.active11&&!s.ranged){
 for(let a of queryRegion(P.x,P.z,s.skill?4.8:3.6)){
 if(!targetable(a)||s.seen.has(a)||!clearLine(P,a)||Math.abs(py-height(a.x,a.z))>2.51)continue;
 let sweepAngle=s.dir+1.3-2.6*clamp((t-.25)/.48,0,1);
 if(Math.abs(angleDiff(bearing(P,a),sweepAngle))>(s.skill?1.6:.88))continue;
 s.seen.add(a);impact(a,s.power,s.heavy?14:8,bearing(P,a))
 }}
 if(t>=1)mounted11=null
}
function riderPose11(m,hero){
 let s=hero&&mounted11;if(!s)return settle7(m);
 let u=s.age/s.duration,v=Math.sin(u*PI),a=s.ranged?.1:1.7-3.2*smooth(clamp((u-.2)/.54,0,1));
 let arm=pose(m.spine,-.27*m.cfg.wide,.43,0,-1.35-v*.57,a,.14-v*.54),e=pose(arm,0,-.323,0,-.31),w=pose(e,0,-.321,0,.46);
 m.arms[0]=[arm,e,w];m.blade=pose(w,0,0,0,s.ranged?.22:2.13,a*.4,-.33);
 if(s.ranged){arm=pose(m.spine,.25*m.cfg.wide,.44,0,-1.28,.26,.18);e=pose(arm,0,-.323,0,-1.82*v);m.arms[1]=[arm,e,pose(e,0,-.321,0,.67)]}
 return settle7(m)
}
const fittings11=meshFrom(b=>{
 for(let j of [-1,1]){
 b.mat=5;
 for(let i=0;i<8;i++){
 let z=-.79+i*.19,w=.39-.079*Math.abs(z);
 oval8(b,w*j,.012+.022*Math.cos(i),z,.087,.33,.187,i%2?hex(0x74839b):hex(0x576982));
 oval8(b,(w+.079)*j,.09,z,.023,.027,.025,brass)
 }
 cord(b,[[.398*j,.25,-.65],[.448*j,.19,.35],[.31*j,.15,.761],[0,.06,.942]],.032,brass,9)
 }
});
const brow11=meshFrom(b=>{b.mat=5;oval8(b,0,.11,.2,.154,.155,.113,steel);cord(b,[[0,.24,.22],[0,.14,.332],[0,-.18,.416]],[.027,.047,.014],brass)});
const bag11=meshFrom(b=>{for(let j of [-1,1]){b.mat=10;oval8(b,.392*j,.23,-.577,.156,.227,.311,hex(0x995532));cord(b,[[.422*j,.44,-.61],[.551*j,.282,-.61],[.492*j,.057,-.61]],.026,brass)}});
function drawTack11(m,h){
 if(P.journey.armor){let tint=P.journey.armor===1?[1.3,.71,.43]:white;draw(fittings11,m,tint);draw(brow11,h,tint)}
 if(P.journey.saddle===2)draw(bag11,m);
 if(P.journey.saddle===1)draw(horse10.saddle,scaled7(m,1.11,1.04,1.1),[1.98,.46,.37])
}
const plumage11=meshFrom(b=>{
 for(let i=0;i<17;i++){
 let u=i/16,l=.97+1.73*Math.sin(u*2.15);
 let quill=[[.07,-.05,.22],[l*.51,.14,.36-u*.61],[l,.33-u*.32,.55-u*1.9],[l+.16,.24-u*.38,.44-u*2.13]];
 cord(b,quill,[.074,.145,.095,.002],col(i<6?hex(0xd59b51):hex(0x6f4b3c),.87+hash(i,52)*.34),8);
 cord(b,quill,.012,hex(0xf8d492),5)
 }
});
const eagle11=meshFrom(b=>{
 let feathers=hex(0xffecd2);oval8(b,0,.04,0,.295,.304,.35,feathers);
 for(let j of [-1,1]){
 for(let i=0;i<6;i++)cord(b,[[j*.14,.12,.1],[j*.235,.185-i*.05,-.18],[j*(.18+.03*i),.326-i*.136,-.441]],[.093,.12,.002],col(feathers,1-.045*i));
 oval8(b,j*.215,.066,.196,.048,.054,.067,hex(0x241724));oval8(b,j*.25,.061,.205,.014,.025,.017,brass)
 }
 cord(b,[[0,.04,.192],[0,0,.377],[0,-.051,.491],[0,-.2,.503]],[.173,.154,.071,.008],hex(0xe69a26),13)
});
const tail11=meshFrom(b=>{
 cord(b,[[0,0,-.53],[0,-.01,-1.22],[.18,-.19,-1.84],[.46,-.29,-2.53],[.58,.015,-3.17]],[.293,.193,.106,.056,.007],hex(0xa6412d),14);
 for(let i=0;i<9;i++){let u=i/9;cord(b,[[u*.37,.19-.45*u,-.86-u*1.54],[u*.41,.39-.42*u,-1.01-u*1.54]],[.081,.002],brass)}
});
function drawFlyer11(base,m,index,p,s,air,saddle){
 let bird=index===6,t=worldTime,k=bird?[1.29,1.28,1.04]:[1.25,.58,.52];
 draw(horse10.torso,m,k);let neck=pose(m,0,.01,.44,.025+.045*Math.sin(t*3.5));
 draw(horse10.neck,neck,bird?[1.34,1.72,2.07]:k);
 let head=pose(neck,0,.861,.605,.16,.07*Math.sin(t));
 if(bird)draw(eagle11,head);else draw(drakeFace8,scaled7(head,1.7,1.7,1.7),[2.87,.47,.23]);
 draw(bird?horse10.tail:tail11,pose(m,0,.214,bird?-.91:0,.096,Math.sin(t*2.11)*.26));
 for(let j of [-1,1]){
 let flap=air?.17+.56*Math.sin(t*4.9):.6+.074*Math.sin(t*2);
 let wing=pose(m,j*.294,.156,.292,0,j*(air?.09:1.06),flap*j);
 draw(bird?plumage11:wing8,scaled7(wing,j*(bird?1:1.69)*(air?1:.72),1,bird?1:1.55),bird?white:[2.79,.52,.29])
 }
 gaitHorse10(m,p,air?0:s,air,k);if(saddle)draw(horse10.saddle,m)
}
