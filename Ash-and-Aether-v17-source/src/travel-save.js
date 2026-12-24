function roadState10(){return {owned:0,active:0,mounted:false,ridden:0,lesson:false,drawn:true,found:[],tools:{},pin:null,trip:null,tamed:0}}
function load10(s,n){
 let a=s.road||{},b=n.road=roadState10();b.owned=a.owned&255;b.active=Number.isInteger(a.active)&&mounts10[a.active]&&(b.owned&1<<a.active)?a.active:0;
 b.lesson=!!a.lesson;b.drawn=a.drawn!==false;
 b.ridden=clamp(+a.ridden||0,0,1e7);b.tamed=a.tamed&255;
 b.found=spots10.filter(q=>a.found?.includes?.(q.code)).map(q=>q.code);
 for(let k of trades9)b.tools[k]=[1,2].includes(a.tools?.[k])?a.tools[k]:0;
 if(n.vault||n.ex||n.realm!=='surface')return;
 if(spots10.some(q=>q.code===a.pin))b.pin=a.pin;
 else if(Number.isFinite(a.pin?.x)&&Number.isFinite(a.pin?.z))b.pin={x:a.pin.x,z:a.pin.z,name:typeof a.pin.name==='string'?a.pin.name.slice(0,40):'Waypoint',convoy:Number.isInteger(a.pin.convoy)&&a.pin.convoy>=0&&a.pin.convoy<6?a.pin.convoy:null};
 if(n.room)return;
 b.mounted=!!(a.mounted&&b.lesson&&b.owned&1<<b.active);
 let t=a.trip;
 if(t&&Number.isInteger(t.from)&&Number.isInteger(t.to)&&yards10[t.from]&&yards10[t.to]&&t.to!==t.from&&continentYard14(t.from)===continentYard14(t.to)&&Number.isInteger(t.idx)&&t.idx>0&&t.idx<coachPath10(yards10[t.from],yards10[t.to]).length){
 b.trip={idx:t.idx,from:t.from,to:t.to,covered:!!t.covered,miles:clamp(+t.miles||0,0,1e4)};b.mounted=false
 }
}
let ride10,swingArm10,work10=null,taming10=null,stableView10=0;
function reset10(){
 ride10={air:0,energy:100,speed:0,step:0,lean:0,fast:false};
 swingArm10={value:P.road?.drawn===false?0:1,queued:false};work10=null;taming10=null;
 if(P.road){P.road.trip=null;P.road.mounted=false;P.road.pin=null}
}
function recover10(){
 let a=P.road;if(a.pin){let q=spots10.find(t=>t.code===a.pin)||a.pin;waypoint={x:q.x,z:q.z,name:q.name||'Waypoint',convoy:q.convoy}}
 if(a.trip)playerYaw=bearing(P,coachPath10(yards10[a.trip.from],yards10[a.trip.to])[a.trip.idx])
}
function tick10(dt){
 let r=P.road;
 if(land9()&&!arena){
 for(let q of spots10)if(Math.abs(P.x-q.x)<25&&dist(q,P)<(q.kind==='tame'?8:6)+rankTool10('Exploration')*7)discover10(q);
 for(let a of wild10){
 if(dist(a,P)>50)continue;
 let q=pastures10[a.type-1],t=worldTime*.37+a.type*2,d=dist(P,a),pace=clamp(Math.hypot(velX,velZ)/8,0,1);
 let b={x:q.x+3.44*Math.sin(t),z:q.z+2.6*Math.cos(t*.89)};
 if(d<6&&pace>.76&&dist(q,a)<4.52){b.x=a.x+(a.x-P.x);b.z=a.z+(a.z-P.z)}
 a.pace=d<4.3&&pace<.76?0:Math.min(dist(a,b),d<6&&pace>.76?4.1:1.2);
 a.angle+=angleDiff(bearing(a,a.pace?b:P),a.angle)*Math.min(1,dt*3);
 if(a.pace){a.x+=Math.sin(a.angle)*dt*a.pace;a.z+=Math.cos(a.angle)*dt*a.pace;a.step+=dt*a.pace*2.36}
 }
 }
 if(work10){work10.age+=dt;if(work10.age>=work10.duration){
 let {a,done12}=work10;work10=null;if(done12)done12();else reward10(a);if(a.rock)a.rock.dead=rankTool10('Mining')?12:27
 }}
 swingArm10.value=clamp(swingArm10.value+(r.drawn?1:-1)*dt*2.55,0,1);
 if(swingArm10.queued&&swingArm10.value>=1){let cmd=swingArm10.queued;swingArm10.queued=false;cmd()}
}
function near10(){
 if(!started||!land9()||arena||door9)return null;
 function item(label,action9){return {x:P.x,z:P.z,d:0,name:label,label,action9}}
 if(work10)return item('Cancel work',()=>{work10=null});
 if(P.road.trip)return item('Get off · '+yards10[P.road.trip.to].town,()=>stop10(false));
 if(airborne11())return item(flight11.landing?'Cancel landing':'Land · '+mounts10[P.road.active].name,flyToggle11);
 if(riding10())return item('Dismount · '+mounts10[P.road.active].name,()=>dismount10());
 let y=yardHere10();if(y)return item('Riding lessons & coaches · '+y.town,()=>openPanel('ride10'));
 for(let q of doors10)if(dist(q,P)<4.21)return item('Enter '+q.name,()=>enter8(q.dungeon));
 for(let a of wild10)if(dist(a,P)<4.3&&!(P.road.owned&1<<a.type))return item('Tame '+a.name,()=>{taming10={i:a.type,stage:0};openPanel('tame10')});
 return null
}
function hud10(){
 let l=P.road,ui=$('road10'),r=riding10();
 ui.classList.toggle('hidden',!!arena||!!P.vault||!!P.room||!!P.ex);
 $('ride10').textContent=l.trip?'Get off':l.mounted?'Dismount [Z]':l.lesson?'Ride [Z]':'Stables [Z]';
 $('draw10').textContent=r?(ride10.fast?'Slow down':'Faster'):l.drawn?'Stow [X]':'Draw [X]';
 if(r)$('combat').textContent=l.trip?yards10[l.trip.to].town+'   ·   '+Math.round(ride10.speed)+' m/s':mounts10[l.active].name+'   ·   '+Math.round(ride10.speed)+' m/s   ·   '+Math.ceil(ride10.energy)+'%';
 if(work10)$('combat').textContent=(work10.a.field!=null?'Harvesting':sources9[work10.a.j]?.[2]||toolData12[work10.a.j].animSet)+'   '+Math.round(work10.age*100/work10.duration)+'%';
 if(land9())for(let a of spots10)if(dist(a,P)<62){
 mini.fillStyle=a.kind==='tame'?'#57ffe6':a.kind==='gate'?'#ee95ff':'#ffcb77';mini.fillRect(77+(a.x-P.x)*1.25,77+(a.z-P.z)*1.25,6,6)
 }
}
function tags10(out){
 if(!land9()||arena)return;
 for(let a of [...yards10,...doors10,...wild10]){
 if(dist(a,P)>26||a.type&&P.road.owned&1<<a.type)continue;
 let u=project(a.x,height(a.x,a.z)+(a.kind==='stable'?4.7:a.kind==='gate'?6.53:2.74),a.z);
 if(u&&u[0]>52&&u[0]<innerWidth-52&&u[1]>40&&u[1]<innerHeight-48)out.push(`<span class="label9" style="left:${u[0]}px;top:${u[1]}px">${a.name}</span>`)
 }
}
function roadNav10(){return `<div class="bar9"><button onclick="openPanel('ride10')">Mounts & coaches</button><button onclick="openPanel('tools10')">Work tools</button></div>`}
