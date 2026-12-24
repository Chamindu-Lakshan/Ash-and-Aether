// Morph parameters operate on head vertices, independently of the texture preset.
const sculptNames15=['Jaw width','Cheekbones','Nose depth','Eye spacing','Shoulders','Hip width'];
function sculpt15(v){return sculptNames15.map((_,i)=>Number.isFinite(v?.[i])?clamp(Math.round(v[i]),-10,10):0)}
function sculptMenu15(){
 return '<details class="sculpt15"><summary>Face & silhouette</summary>'+sculptNames15.map((t,i)=>'<label>'+t+'<input id="morph15'+i+'" type="range" min="-10" max="10" value="'+P.profile.sculpt[i]+'" oninput="P.profile.sculpt['+i+']=+this.value;this.nextElementSibling.value=this.value" onchange="if(started)save(true)"><output>'+P.profile.sculpt[i]+'</output></label>').join('')+'</details>'
}
function vertex15(v,m,expression,gaze){
 let [p,uv]=v,[x,y,z]=p,side=Math.sign(x),front=clamp((z-.023)*12,0,1),lip=Math.exp(-((x/.048)**4)-(((y+.096)/.026)**2))*front;
 if(m){
 x*=1+.015*m[0]*Math.exp(-(((y+.112)/.041)**2))+.009*m[1]*Math.exp(-(((y+.036)/.039)**2));
 z+=.00105*m[2]*front*Math.exp(-((x/.019)**2)-(((y+.044)/.031)**2));
 x+=.00063*m[3]*front*side*Math.exp(-(((Math.abs(x)-.054)/.026)**2)-((y/.026)**2))
 }
 let eye=front*Math.exp(-(((Math.abs(x)-.054)/.021)**2)-((y/.012)**2));
 x+=gaze*.003*eye;
 if(expression==='smile'||expression==='laugh'||expression==='blush')y+=lip*.012*Math.min(1,Math.abs(x)/.042);
 if(expression==='sad'){y-=lip*.009*Math.min(1,Math.abs(x)/.04);y+=.007*front*Math.exp(-(((Math.abs(x)-.03)/.022)**2)-(((y-.04)/.016)**2))}
 return [[x,y,z],uv]
}
let speakUntil15=0,portraitTick15=0;
function mood15(a,player){
 let b=player?null:P.bonds[a.id],t=worldTime+(a.phase||0),scene=scene12;
 if(scene)return scene.gesture==='dance'?'laugh':scene.gesture==='kiss'||scene.gesture==='hug'?'blush':'smile';
 if(player)return studio6()?'smile':'calm';
 if(a.task==='Sharing a meal'||a.task==='Greeting you')return 'smile';
 if(a.task==='Seeking shelter'||a.task==='Seeking safety'||a.hp<a.maxHp*.55||a.trait==='Reserved'&&P.time>21)return 'sad';
 if((b?.value||0)>=70&&a===activeNpc&&modal==='dialogue')return 'blush';
 if((b?.value||0)>=25&&a.trait!=='Reserved'&&t%7<1.6)return 'laugh';
 return b?.value>=40||a.trait==='Adventurous'&&t%8<3?'smile':'calm'
}
const features15=new Map();
function acting15(a,nx,player,i,gain,mood){
 if(!player&&!adult14(a)||!player&&!scene12&&dist(a,P)>5&&a!==closeup?.person)return;
 let time=worldTime+(a.phase||0),speaking=!player&&modal==='dialogue'&&activeNpc===a&&worldTime<speakUntil15;
 let laugh=mood==='laugh',open=speaking||laugh||scene12&&!player&&scene12.t%3<1.25&&scene12.gesture!=='kiss';
 const cycle=time%(4.1+.16*(i%7)),beat=cycle<.13||i%3===1&&cycle>.29&&cycle<.39;
 let blink=beat||scene12?.gesture==='kiss'&&scene12.t>1.6&&scene12.t<4.1;
 if(blink)draw(expressionMesh14(i,'blink'),nx,player?gain:white);
 if(open){
 let t=clamp(.4+.37*Math.sin(17*time)+.21*Math.sin(33*time+.53),.04,1);
 if(!features15.has('lip'))features15.set('lip',meshFrom(b=>oval(b,0,0,0,.026,.009,.003,hex(0x61333c),20,10)));
 let z=profile(i,0,-.096)[0][2];
 draw(features15.get('lip'),scaled7(pose(nx,0,-.096,z+.001),laugh?1.2:1,t*(laugh?1.38:1),1))
 }
 if(mood==='blush'){
 if(!features15.has(i))features15.set(i,meshFrom(b=>{
 for(let j of [-1,1])for(let n=0;n<4;n++){let t=j*(.55+n*.049),p=profile(i,t,-.037)[0],q=profile(i,t+.019,-.03)[0];p[2]+=.002;q[2]+=.002;cord(b,[p,q],.00125,hex(0xda807c),5)}
 }));
 draw(features15.get(i),nx)
 }
}
// The dialogue portrait is a live close-up of the same rig used in the world.
function conversation15(dt){
 if(!adult14(activeNpc))return;
 worldTime+=dt;portraitTick15-=dt;if(portraitTick15>0)return;
 let panel=document.querySelector('.bio13 canvas');if(!panel||!panel.getContext)return;
 portraitTick15=soft?.125:.055;
 let a=activeNpc,saved=[closeup,yaw,pitch],dir=a.dir;
 try{
 a.dir=bearing(a,P);closeup={person:a};yaw=a.dir+.075;pitch=.004;render();
 let g=panel.getContext('2d'),h=Math.min(canvas.height,canvas.width)*.64;
 g.fillStyle='#334654';g.fillRect(0,0,240,240);
 g.drawImage(canvas,(canvas.width-h)/2,(canvas.height-h)/2,h,h,0,0,240,240)
 }finally{[closeup,yaw,pitch]=saved;a.dir=dir}
}
function hemPose15(a,m){
 let f=motionCloth14(a,a===P||a===scene12?.hero),s=m.cfg.s;
 let spread=Math.max(...m.legs.map(v=>{let p=sub(pt(v[1]),pt(m.hips));return Math.abs((p[0]*m.hips[8]+p[1]*m.hips[9]+p[2]*m.hips[10])/(s*s))}));
 if(scene12?.sit)return pose(scaled7(m.hips,m.cfg.pelvis,1.04,1.2),0,.025,.065,-1.02,0,0);
 let reach=clamp(spread-.09,0,.37);
 const stride=bodyCache.get(a);
 const flutter=.025*Math.sin((stride?.phase||0)*TAU*2)*clamp((stride?.speed||0)/4,0,1);
 reach+=Math.abs(flutter);
 return pose(scaled7(m.hips,m.cfg.pelvis+reach*.16,1,1+reach*.99),0,0,0,-f.back*.27+flutter,0,f.side*.28)
}
function sleeve15(a,player,k,bicep,fitted){
 let f=motionCloth14(a,player),arm=bodyCache.get(a),wave=clamp(f.back*.065+Math.sin((arm?.phase||0)*TAU+k*PI)*.019,-.044,.044);
 return pose(scaled7(bicep,fitted?1.108:1.05,1.035+wave,fitted?1.132:1.09),0,0,0,wave,0,clamp(f.side*.16,-.03,.03))
}
function bedSeat15(){
 let d=room9(),i=bedNear15();if(i<0||!leased15(i))return null;
 let [x,z]=suites15[i];return {x:d.x+x,z:d.z+z+.87,base:py+.9,dir:0}
}
function sitRig15(a,root,m){
 let s=scene12;if(!s?.sit)return m;
 let side=a===s.hero?1:-1,t=s.t,cuddle=s.gesture==='cuddle'||s.bed,lean=cuddle?smooth(clamp(t/1.45,0,1))*smooth(clamp((s.duration-t)/.8,0,1)):0;
 let hp=pose(I,0,.122,0),sp=pose(hp,0,0,0,(s.solo&&!s.bench?.26*smooth(clamp(t/1.3,0,1)):0)-.084+.022*Math.sin(t*1.6),side*lean*.12,-side*lean*.134);
 m.hips=mul(root,hp);m.spine=mul(root,sp);m.neck=pose(m.spine,0,.706,.012,s.solo&&!s.bench?.36:.06,side*.13,-side*lean*.17);
 m.legs=[-1,1].map(j=>{let thigh=pose(m.hips,j*.112,-.02,0,-1.46,j*.1),shin=pose(thigh,0,-.427,0,1.64);return [thigh,shin,pose(shin,0,-.421,0,-.18)]});
 m.arms=[-1,1].map(j=>{
 let reach=cuddle&&j===side&&side===1,u=pose(m.spine,.23*j,.414,0,reach?mix(-.38,.22,lean):-.38,0,reach?mix(j*.16,1.28,lean):j*.16),e=pose(u,0,-.323,0,reach?mix(-1.07,.4,lean):-1.07);
 return [u,e,pose(e,0,-.321,0,.11)]
 });
 return settle7(m)
}
const seatMesh15=meshFrom(b=>{box9(b,3,oak9,0,.47,0,1.88,.13,.66);for(let j of [-1,1])box9(b,3,nightWood9,j*.72,.22,0,.14,.48,.49);box9(b,10,hex(0x3d787d),0,.56,0,1.81,.08,.62)});
function preparePair15(s){
 s.sit=s.gesture==='cuddle'||s.gesture==='sit'||!!s.bed||s.solo;
 if(s.sit){s.seat=s.bed||{x:P.x,z:P.z,base:py+.6,dir:0};if(s.bed&&s.bed.dir===0){let b=room9(),right=s.bed.x>b.x; s.seat={...s.bed,x:s.bed.x+(right?-.57:.57),z:s.bed.z-.83,dir:right?-PI/2:PI/2}}}
 s.angle=0;s.path=0;
 if(s.gesture==='walk'){
 for(let j=0;j<12;j++){
 let angle=j*TAU/12,dx=Math.sin(angle),dz=Math.cos(angle),f=0;
 for(let r=.15;r<=3.2;r+=.15){
 if([-.44,0,.44].some(o=>{let x=P.x+dx*r+dz*o,z=P.z+dz*r-dx*o;return blocked(x,z,.28,true)||building15(x,z)||water9(x,z)||Math.abs(height(x,z)-py)>.32||actors.some(a=>a!==s.a&&!a.dead&&dist(a,{x,z})<.56)}))break;f=r
 }
 if(f>s.path){s.path=f;s.angle=angle}
 }
 }
}
function pair15(s){
 let t=s.t,u=smooth(clamp(t/.94,0,1))*smooth(clamp((s.duration-t)/.84,0,1)),dance=s.gesture==='dance',walk=s.gesture==='walk',side=s.gesture==='hold'||walk||s.sit;
 let angle=s.seat?.dir??(dance?t*.96:s.angle||0),dx=Math.sin(angle),dz=Math.cos(angle);
 let travel=walk?s.path*smooth(clamp(t/s.duration,0,1)):0;
 let x=(s.seat?.x??P.x)+dx*travel,z=(s.seat?.z??P.z)+dz*travel;
 let d=s.solo?0:s.sit?(s.gesture==='sit'?.38:.294):side?.372:dance?.41:s.gesture==='hug'?mix(.58,.318,u):mix(.58,.226,u);
 let hero=s.hero??={...P,stride:0},other=s.partner??={...s.a,moving:false,hit:0,stride:0};
 for(let [j,a] of [[-1,hero],[1,other]]){
 if(j===1&&s.solo)continue;
 a.x=x+j*d*dz;a.z=z-j*d*dx;a.dir=angle+(side?0:-j*PI/2);if(j<0)playerYaw=a.dir;
 a.y15=s.seat?.base??(walk?height(a.x,a.z):py);if(dance)a.y15+=.021*Math.sin(t*5.2);
 if(walk||dance){let o=bodyCache.get(a)||newBody7(a);o.speed=walk?s.path*.37*Math.sin(PI*t/s.duration):.62;o.phase=(walk?travel*.94:t*.83)%1;o.forward=walk?1:0;o.side=dance?j:0;o.angle=a.dir}
 }
 s.center=[x,s.seat?.base??py,z];
 if(s.sit&&!s.bed&&!s.bench)draw(seatMesh15,model(x,py,z,angle));
 drawHuman(hero,true);if(!s.solo)drawHuman(other,false)
}
function link15(s,m,player){
 if(s.sit)return m;
 let angle=s.gesture==='dance'?s.t*.96:s.angle||0,dx=Math.sin(angle),dz=Math.cos(angle),[x,y,z]=s.center;
 let t=smooth(clamp(s.t/.9,0,1))*smooth(clamp((s.duration-s.t)/.75,0,1)),g=s.gesture;
 const scale=Math.min(physique(s.hero,true).s,physique(s.partner,false).s);
 if(g==='hold'||g==='walk'){
  const swing=.12+(g==='walk'?.095:.022)*Math.sin(s.t*4);
  armReach14(m,player?1:0,[x+dx*swing,y+.79*scale+.025*Math.cos(s.t*4),z+dz*swing],t)
 }
 else if(g==='dance'){
 for(let i=0;i<2;i++){let f=(i===0?1:-1)*(player?1:-1)*.37;armReach14(m,i,[x+dx*f,y+1.18*scale+Math.sin(s.t*2.4)*.095,z+dz*f],t)}
 }else return gestureRig14(player?s.hero:s.partner,m,player);
 return settle7(m)
}
function pairCamera15(s){
 let a=s.seat?.dir??(s.gesture==='walk'?s.angle:0),dx=Math.sin(a),dz=Math.cos(a);
 let r=s.gesture==='walk'?s.path*smooth(clamp(s.t/s.duration,0,1)):0,x=(s.seat?.x??P.x)+dx*r,z=(s.seat?.z??P.z)+dz*r;
 let y=s.seat?s.seat.base+.45:py+1.22;
 let d=s.bed?1.69:s.sit?2.18:2.67;
 if(P.room){let b=room9();for(let q=.38;q<d;q+=.08)if(Math.abs(x+dx*q-b.x)>3.9||Math.abs(z+dz*q-b.z)>3.64){d=q-.14;break}}
 return [[x+dx*d+.065*dz,y+.27,z+dz*d-.065*dx],[x,y,z]]
}
function rest15(){
 let bed=bedSeat15();if(!bed||scene12||modal)return;
 clearKeys12();modal='scene12';scene12={solo:true,bed,a:P,t:0,duration:4.5,pose:playerYaw,cam:yaw,drawn:P.road.drawn,grip:swingArm10.value,sceneId:'rest',beats:[[0,'Resting until morning'],[3,'A new day begins.']]};
 preparePair15(scene12);document.body.classList.add('evening');$('hud').inert=true;$('scene12').hidden=false;$('line12').textContent='Resting until morning';$('leave12').focus?.()
}
function morning15(s){
 let r=relation12(s.a),b=getBond(s.a),text=s.a.trait==='Adventurous'?'The morning air feels good. Shall we follow the coast today?':s.a.trait==='Reserved'?'I like these quiet mornings. Will you stay for tea?':'I saved you a seat by the window. How did you sleep?';
 b.answer=text;activeNpc=s.a;openPanel('morning15')
}
function morningPanel15(){
 return '<div class="where9"><h3>'+esc(activeNpc.name)+'</h3><p>'+esc(getBond(activeNpc).answer)+'</p></div><div class="row"><button onclick="breakfast15(true)">Share breakfast</button><button onclick="breakfast15(false)">Plan a walk</button></div>'
}
function breakfast15(food){
 if(modal!=='morning15'||!adult14(activeNpc))return;
 let r=relation12(activeNpc);r.affinity=Math.min(100,r.affinity+1);
 if(food){P.profile.rested+=2;P.hp=maxHP()}else{P.profile.bonded+=2;P.sta=100}
 getBond(activeNpc).answer=food?'Breakfast together was just what I needed.':'Let’s take that walk soon.';closePanel();save(true);notify(food?'Rested · two extra hours':'Bonded · two extra hours')
}
function bench15(b){
 if(scene12||modal||room9()!==b||P.room.floor)return;
 clearKeys12();modal='scene12';scene12={solo:true,bench:true,sit:true,seat:{x:b.x-3.46,z:b.z+1.25,base:py+.65,dir:PI/2},a:P,t:0,duration:12,pose:playerYaw,cam:yaw,drawn:P.road.drawn,grip:swingArm10.value,sceneId:'bench',beats:[[0,'Taking a seat'],[2,'Stand up with Esc or Leave.']]};
 document.body.classList.add('evening');$('hud').inert=true;$('scene12').hidden=false;$('curtain12').style.opacity=0;$('line12').textContent='Taking a seat';$('leave12').focus?.()
}
