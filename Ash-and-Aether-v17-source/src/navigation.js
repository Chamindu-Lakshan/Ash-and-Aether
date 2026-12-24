function aimRoute(){
 if(!waypoint)return;
 if(modal)closePanel();
 lockId='';yaw=bearing(P,waypoint)+PI;playerYaw=yaw-PI;
 notify('Facing '+waypoint.name+' · '+Math.round(dist(P,waypoint))+' m')
}
function findRuin(){
 waypoint=nearestShrine();if(!waypoint){closePanel();notify('No nearby relics. Travel farther to search.');return}
 aimRoute()
}
function claimRelic(a){
 if(P.relics.includes(a.id))return;
 a.dead=Infinity;P.relics.push(a.id);P['relic'+a.type]++;P.gold+=40;P.ore+=3;P.tonics++;P.kit.spark+=3;exp(90);
 if(waypoint?.id===a.id)waypoint=null;
 sound('level');burst(a,[.3,.9,1],25);save(true);openPanel('discovery');
 $('modalTitle').textContent=relicTypes[a.type][0];
 $('body').innerHTML=`<small>${a.name} · Relic ${P.relics.length}</small><div class="storyline"><p>${relicTypes[a.type][1]}</p><p>40 gold · 3 ore · 1 tonic · 90 XP</p></div><div class="row"><button onclick="findRuin()">Track another ruin</button><button onclick="closePanel()">Continue</button></div>`
}
function routeHUD(){
 let el=$('route');el.classList.toggle('hidden',!waypoint||!!arena);
 if(!waypoint)return;
 let d=dist(P,waypoint),a=angleDiff(bearing(P,waypoint),yaw+PI);
 el.textContent=(Math.abs(a)<.18?'↑':a>0?'←':'→')+' '+waypoint.name+' · '+Math.round(d)+' m';
 let r=Math.min(72,d*1.25),q=bearing(P,waypoint);
 mini.fillStyle='#8ffafa';mini.beginPath();mini.arc(80+Math.sin(q)*r,80+Math.cos(q)*r,4,0,TAU);mini.fill()
}
function showAtlas(body){if((land9()||nautical16())&&!arena)return atlas11(body);if(P.vault){body.innerHTML=vaultPanel8();return}
 const el=document.createElement('div');
 el.innerHTML=(!arena?nav9():'')+`<div class="go8"><button onclick="openPanel('wilds')">Seasons & wildlife</button><button onclick="openPanel('delves')">Dungeons</button></div>${land9()?'<div class="bar9"><button onclick="wide10=!wide10;renderPanel()">Zoom map</button><button onclick="openPanel(\'ride10\')">Wild mounts</button></div>':''}<canvas id="chart" width="900" height="350"></canvas><div class="row"><button class="small" onclick="findRuin()" ${arena?'disabled':''}>Track nearest relic</button>${waypoint?'<button class="small" onclick="waypoint=P.road.pin=null;renderPanel()">Clear route</button>':''}<span class="pill">${P.relics.length} relics found</span></div><p>Tap a symbol or the terrain to set a marker. Purple arches mark dungeons, golden horseshoes mark stables and cyan stars mark wild mounts. Tap the route on your screen to face it. Gold marks settlements, blue diamonds mark ruins and the white dot is you. Fast travel clears your route.</p><div class="sep"></div>`;
 body.prepend(el);
 const map=$('chart'),g=map.getContext('2d'),sx=P.x,sz=P.z,k=wide10?.278:.76;
 let px=x=>(x-sx)*k+450,pz=z=>(z-sz)*k+175;
 for(let j=0;j<350;j+=4)for(let i=0;i<900;i+=4){
  let x=sx+(i-450)/k,z=sz+(j-175)/k,h=height(x,z),light=clamp((h-height(x+3,z+2))*14,-12,16)+hash(i,j,55)*4;
  g.fillStyle=P.realm==='abyss'?'hsl(12 29% '+(23+h*.69+light)+'%)':'hsl('+(h>9?39:145-h*3)+' 18% '+(24+h*.78+light)+'%)';if(land9()&&shore9(x,z)<0)g.fillStyle='#397497';g.fillRect(i,j,4,4)
 }
 g.fillStyle='#88d5ce';for(let i=-14;i<=14;i++)for(let j=-6;j<=6;j++){
 let r=shrineAt(Math.floor(sx/48)+i,Math.floor(sz/48)+j);if(!r||P.relics.includes(r.id))continue;
 let x=px(r.x),z=pz(r.z);g.beginPath();g.moveTo(x,z-5);g.lineTo(x+4,z);g.lineTo(x,z+5);g.lineTo(x-4,z);g.fill()
 }
 g.textAlign='center';g.font='bold 21px Georgia';g.shadowColor='#000';g.shadowBlur=5;
 for(let t of towns.filter(v=>v.realm===P.realm)){
 let x=px(t.x),z=pz(t.z);if(x<0||x>900||z<0||z>350)continue;
 g.fillStyle='#f6cf8c';g.fillRect(x-7,z-7,14,14);g.fillText(t.id==='camp'?'Dawnwatch':t.name,clamp(x,91,809),z<35?z+30:z-16)
 }
 if(land9())for(let p of places9){
 let x=px(p.x),z=pz(p.z);if(x<0||x>900||z<0||z>350)continue;g.fillStyle=p.v?'#cfdeb8':'#a4ffdb';g.font=(p.v?'14':'bold 18')+'px Georgia';g.fillRect(x-5,z-5,10,10);g.fillText(p.name,clamp(x,64,836),z+22)
 }
 if(land9())mapPins10(g,px,pz);if(waypoint){g.strokeStyle='#ffffda';g.setLineDash([5,6]);g.lineWidth=2;g.beginPath();g.moveTo(450,175);g.lineTo(px(waypoint.x),pz(waypoint.z));g.stroke()}
 g.fillStyle='white';g.beginPath();g.arc(450,175,6,0,TAU);g.fill();
 map.onclick=e=>{
  if(arena)return;
  let b=map.getBoundingClientRect(),x=sx+((e.clientX-b.left)/b.width*900-450)/k,z=sz+((e.clientY-b.top)/b.height*350-175)/k;
  let ruin=shrineAt(Math.floor(x/SIZE),Math.floor(z/SIZE));
  if(land9()){
 let pt=closestSpot10(x,z,14/k),r=pt?dist({x,z},pt):14/k;
 for(let a of [...places9,...towns])if((!a.realm||a.realm==='surface')&&dist(a,{x,z})<r){r=dist(a,{x,z});pt=a}
 if(pt)return guide10(pt)
 }waypoint=ruin&&!P.relics.includes(ruin.id)&&dist(ruin,{x,z})<18?ruin:{x,z,name:'Waypoint'};P.road.pin=waypoint.id?null:{x,z};aimRoute()
 }
}
