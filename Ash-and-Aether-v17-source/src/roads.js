// Trailheads and stable yards occupy persistent surface coordinates.
const yards10=[...realms9.map(k=>({x:k.x+68,z:k.z+33,name:k.city+' Stables',town:k.city,coach:k.i})),{x:34,z:31,name:'Dawnwatch Stables',town:'Dawnwatch',coach:9},{x:480,z:68,name:'Exchange stop',town:'Grand Exchange',coach:10},{x:480,z:-183,name:'Castle stop',town:'Lionspire',coach:11}].map((q,i)=>({...q,code:'s'+i,kind:'stable'}));
const doors10=vaults8.map((v,i)=>({x:[-63,177,-188][i],z:[-26,273,101][i],name:v.name,code:'d'+i,kind:'gate',dungeon:i}));
const trailSpots10=trails9.map(([name,x,z],i)=>({name,x,z,code:'t'+i,kind:'trail'}));
const wildSpots10=routes8.slice(0,5).map(([name,x,z],i)=>({name,x,z,code:'w'+i,kind:'trail'}));
const pastures10=[[-43,39,1],[94,-63,2],[-144,-86,3],[123,181,4],[235,-241,5],[45,74,6],[-67,-93,7]].map(([x,z,type],i)=>({x,z,type,code:'p'+i,name:['Bay mustang','Ivory elk','Moonhorn','Ash wolf','Tide drake','Sun griffin','Cinder dragon'][i],kind:'tame'}));
const spots10=[...yards10,...doors10,...trailSpots10,...wildSpots10,...pastures10],wild10=pastures10.map(p=>({...p,angle:0,step:0,pace:0}));
let wide10=false;
function closestSpot10(x,z,range){
 let pick=null;for(let a of spots10){let d=Math.hypot(x-a.x,z-a.z);if(d<range){range=d;pick=a}}
 return pick
}
function discover10(q){
 let r=P.road;if(r.found.includes(q.code))return;
 r.found.push(q.code);train9('Exploration',2);notify('Discovered '+q.name);save(true)
}
function guide10(q){
 if(!q||arena||P.vault||P.road.trip)return notify('Finish your current journey first.');
 if(!land9()){
 if(P.room){let b=room9();move9(null,b.x,b.doorZ+2.9,PI,b.p.name)}
 else return notify('Return to the surface to start tracking.')
 }
 waypoint={name:q.name,x:q.x,z:q.z};P.road.pin=q.code||{x:q.x,z:q.z,name:q.name};
 aimRoute();save(true)
}
function mapPins10(g,x,z){
 g.save();g.shadowBlur=0;g.lineWidth=2.6;g.strokeStyle='#e3b47494';
 for(let [a,b,c,d] of lines10){g.beginPath();g.moveTo(x(a),z(b));g.lineTo(x(c),z(d));g.stroke()}
 for(let q of spots10){
 let u=x(q.x),v=z(q.z);if(u<7||v<7||u>894||v>345)continue;
 let big=q.kind==='gate'||q.kind==='stable',k=q.kind==='gate'?'#e6abff':q.kind==='stable'?'#fdd17b':q.kind==='tame'?'#87fff4':'#c2d9ef';
 g.beginPath();g.arc(u,v,big?10:7,0,TAU);g.fillStyle='#0b1c2c';g.fill();g.lineWidth=1.3;g.strokeStyle=k;g.stroke();
 g.fillStyle=k;g.font=big?'bold 16px Georgia':'bold 12px Georgia';g.fillText(q.kind==='gate'?'∩':q.kind==='stable'?'U':q.kind==='tame'?'✦':'▲',u,v+(big?5:4));
 if(q.kind==='gate'&&P.road.found.includes(q.code)){g.font='bold 14px Georgia';g.fillText(q.name,clamp(u,64,836),v+26)}
 }
 if(waypoint){g.beginPath();g.arc(x(waypoint.x),z(waypoint.z),9,0,TAU);g.strokeStyle='white';g.lineWidth=3;g.stroke()}
 g.restore()
}
const lines10=[[-412,68,548,68],[34,31,34,68],...[-412,68,548].map(x=>[x,-447,x,513])];
function roadDist10(x,z){
 let d=100;
 if(continentAt14(x,z)!==0){for(let [a,b] of localRoutes14.slice(2)){let p=yards10[a],q=yards10[b],dx=q.x-p.x,dz=q.z-p.z,t=clamp(((x-p.x)*dx+(z-p.z)*dz)/(dx*dx+dz*dz||1),0,1);d=Math.min(d,Math.hypot(x-p.x-t*dx,z-p.z-t*dz))}return d;}
 if(z>32&&z<104&&x>-448&&x<584)d=Math.max(Math.abs(z-68-bend12(x)*smooth(clamp(Math.abs(x-34)/28,0,1))),-412-x,x-548);
 if(x>0&&x<68&&z>0&&z<102)d=Math.min(d,Math.max(Math.abs(x-34),31-z,z-68));
 if(z>=-484&&z<=550)d=Math.min(d,Math.max(Math.abs(x-68-bend12(z)*smooth(clamp(Math.min(Math.abs(z+447),Math.abs(z-33),Math.abs(z-171),Math.abs(z-513))/34,0,1))-480*clamp(Math.round((x-68)/480),-1,1)), -447-z,z-513));
 return d
}
function onRoad10(x,z){return roadDist10(x,z)<3.31}
function roadColor10(x,z){
 if(!land9())return;
 let r=roadDist10(x,z);
 if(r<2.89)return col(hex(Math.abs(r-1)<.4?0x957052:0xb79a74),.82+hash(x,z)*.24)
}
function pad10(x,z){
 if(Math.abs(x)>900||Math.abs(z)>950)for(let a of islands16)if(Math.abs(x-a.x)<16&&Math.abs(z-a.z)<16)return a;
 if(Math.abs(x-34)<15&&Math.abs(z-31)<15)return yards10[9];
 for(let a of yards10)if(Math.abs(x-a.x)<16&&Math.abs(z-a.z)<16)return a
 if(Math.abs(x)<207&&z> -45&&z<291)for(let q of doors10)if(Math.abs(x-q.x)<16&&Math.abs(z-q.z)<16)return q
}
function landHeight10(x,z,h){if(!started)return h;
 let city=place9(x,z,0);if(city)return terrace19(city,x,z);
 if(land9()){h=valley17(x,z,h);let estate=estate17(x,z,17);if(estate)return fieldHeight17(estate,x,z,h)}
 let site=pad10(x,z),d=roadDist10(x,z);
 if(d<34){
 let flat=1.15+.37*Math.sin(z*.024)+.21*Math.cos(x*.03);
 let influence=1-smooth(clamp((d-3.35)/30.6,0,1));
 let k=capital9(x,z);
 if(k)influence*=clamp((Math.max(Math.abs(x-k.x),Math.abs(z-k.z))-57)/7,0,1);
 if(shore9(x,z)<0)influence*=1-smooth(clamp((d-3.35)/3,0,1));
 h=mix(h,flat,influence)
 }
 if(site){let u=Math.max(Math.abs(x-site.x),Math.abs(z-site.z));h=mix(1.15+.37*Math.sin(site.z*.024)+.21*Math.cos(site.x*.03),h,smooth(clamp((u-10)/5,0,1)))}
 return h
}
function clear10(x,z,extra=0){if(ready192&&land9()&&clearSite192(x,z))return true;
 if(land9()&&estate17(x,z,extra+2))return true;
 if(!land9())return false;
 if(x>2&&x<35&&Math.abs(z-12-19*x/34)<3.65+extra)return true;
 if(roadDist10(x,z)<4+extra||pad10(x,z))return true;
 for(let q of pastures10)if(Math.abs(q.x-x)<8+extra&&Math.abs(q.z-z)<8+extra)return true;
 return false
}
function landmark10(b,cx,cz,key){
 if(!land9())return;
 const inside=a=>Math.floor(a.x/SIZE)===cx&&Math.floor(a.z/SIZE)===cz;
 for(let q of doors10)if(inside(q)){
 let {x,z,dungeon:i}=q,y=height(x,z),k=hex(vaults8[i].stone),c=vaults8[i].glow;
 for(let j of [-1,1]){
 for(let t=0;t<3;t++)heavyRock9(b,x+j*(4+t*1.94),z-3.77-t,y+1.6,2.34,3.4+hash(i,t)*3,3.22,i+t,k);
 block9(b,4,k,x+2.31*j,y+1.91,z-.88,.99,4.1,1.99);
 for(let h of [.31,3.59])box9(b,4,col(k,1.31),x+2.31*j,y+h,z-.88,1.41,.53,2.16);
 crystal9(b,x+j*3.28,y,z+.17,c,1.42)
 }
 arch9(b,x,y+3.37,z-.37,2.34,2.45,k,.529);arch9(b,x,y+3.37,z+.149,2.36,2.46,c,.051);
 b.mat=0;b.sphere(x,y+1.42,z-1.13,2.43,4.37,.68,hex(0x111427),22,16);
 block9(b,4,nightWood9,x,y+.04,z-1.3,4.21,.13,.31);b.mat=6;b.sphere(x,y+5.79,z+.22,.36,.43,.16,c,12,7)
 }
 for(let q of yards10)if(inside(q)){
 let x=q.x+8,z=q.z-4.23,y=height(x,z),k=realms9[q.coach]||realms9[4],r=hex(k.roof);
 for(let j of [-1,1]){
 for(let i=0;i<10;i++)box9(b,3,col(r,1+i%2*.12),x,y+4.63-i*.149,z+j*(.2+i*.365),10.45,.22,.49);
 for(let s of [-1,1])block9(b,3,oak9,x+j*4.69,y+1.86,z+s*2.95,.28,3.77,.29);
 box9(b,3,pale9,x,y+3.38,z+3.23*j,10.53,.22,.25);
 for(let h of [.51,1.12])box9(b,3,oak9,x+j*4.68,y+h,z,.18,.149,6.16);
 obstacle9(x+j*4.69,z,.16,2.97);lantern(b,x+j*4.5,y+3.23,z+3.2,1.45);
 for(let s=0;s<4;s++)b.sphere(x+3.83*j,y+.53,z-2.24+s*.921,.66,.545,.74,hex(0xd8b267),10,7)
 }
 for(let h=0;h<12;h++)box9(b,3,col(rope9,.87+hash(h,3)*.21),x,y+.14+h*.27,z-3.1,9.5,.266,.16);
 obstacle9(x,z-3.1,4.8,.19);box9(b,3,nightWood9,x,y+3.29,z+3.39,2.42,1.11,.149);
 cord(b,Array.from({length:16},(_,i)=>[x+.344*Math.cos(i*PI/15),y+3.46-.46*Math.sin(i*PI/15),z+3.5]),.061,gold9,9);
 addActor({id:'groom'+q.coach,name:['Juno','Rolf','Tara','Enno','Sela','Miko','Raya','Siren','Lalo','Nadia'][q.coach],role:'Riding instructor',kind:'npc',groom10:true,civil:2*k.i,x:q.x+2.11,z:q.z+.8,chunk:key,color:k.roof,line:'The road runs between the stable yards.'})
 }
}
function nearestYard10(){
 let best=yards10[9];for(let q of yards10)if(dist(P,q)<dist(P,best))best=q;return best
}
function yardHere10(){if(!land9())return null;let q=nearestYard10();return dist(P,q)<7?q:null}
function coachPath10(a,b){if(a.coach>=12||b.coach>=12)return path192(a,b);if(a.coach>=10||b.coach>=10)return path191(a,b);
 let path=[{x:a.x,z:a.z}];if(continentYard14(a.coach)===0&&continentYard14(b.coach)===0&&a.x!==b.x)path.push({x:a.x,z:68},{x:b.x,z:68});path.push({x:b.x,z:b.z});
 return curvePath12(a,b,path)
}
function board10(i,covered){
 let a=yardHere10(),b=yards10[i],price=covered?9:4;
 if(!a||!b||a===b||P.gold<price||arena||P.road.trip)return;
 if(continentYard14(a.coach)!==continentYard14(i))return notify("Take a ferry for overseas destinations.");
 framing12=1;closePanel();P.gold-=price;P.road.mounted=false;P.road.trip={from:a.coach,to:i,covered,idx:1,miles:0};
 let first=coachPath10(a,b)[1];P.x=a.x;P.z=a.z;py=height(P.x,P.z);vy=velX=velZ=0;playerYaw=bearing(P,first);yaw=playerYaw+PI;pitch=.23;
 ride10.speed=0;waypoint=P.road.pin=null;save(true);notify('Bound for '+b.town+' · Use to get off')
}
function stop10(arrival){
 let t=P.road.trip;if(!t)return;
 if(!arrival&&(blocked(P.x,P.z,.38)||water9()))return notify('Wait for a clear stretch of road.');framing12=1;let q=yards10[t.to];P.road.trip=null;ride10.speed=velX=velZ=0;
 if(arrival){
 if(q.coach<9&&!P.life.seen.includes(q.coach*2))P.life.seen.push(q.coach*2);
 discover10(q);notify('Arrived at '+q.town)
 }else notify('Left the coach');
 py=height(P.x,P.z);vy=0;closePanel();save(true)
}
function coachStep10(dt){
 let t=P.road.trip,path=coachPath10(yards10[t.from],yards10[t.to]),q=path[t.idx];
 if(!q)return stop10(true);
 let d=dist(P,q),goal=seasonSpeed12()*(t.covered?20:14)*(ride10.fast?1.5:1);
 ride10.speed=mix(ride10.speed,Math.min(goal,3+d*1.35),1-Math.exp(-dt*3));
 let step=Math.min(d,ride10.speed*dt),a=bearing(P,q),turn=angleDiff(a,playerYaw)*(1-Math.exp(-dt*5));
 playerYaw+=turn;yaw+=turn;
 P.x+=step*Math.sin(a);P.z+=step*Math.cos(a);t.miles+=step;ride10.step+=step*1.29;
 if(step>=d-.001&&++t.idx>=path.length)stop10(true)
}

function townPin10(id){
 let t=towns.find(t=>t.id===id);if(!t)return;
 if(t.realm==='surface'&&!P.visited.includes(id)&&P.realm==='surface')return guide10(t);
 travel(id)
}
function portPin10(i){
 if(land9()&&continentAt14(P.x,P.z)!==continentOfKingdom14(i))return portRoute14(i);
 if(P.ex==='port'&&P.life.port!==i)return notify('Book a ferry at this harbor.');
 if(P.voy)return notify('Disembark before traveling.');
 if(P.life.seen.includes(i*2)||here9()?.k.i===i&&!here9().v||P.ex==='port'&&P.life.port===i)return harbor9(i);
 let p=places9[i*2];guide10({name:p.name+' · Harbor access',x:p.x,z:p.z+8})
}
