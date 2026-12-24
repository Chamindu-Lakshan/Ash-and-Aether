// The sea chart uses metres in its own coordinate frame. Passenger coordinates stay relative to the deck.
const ports9=realms9.map((r,i)=>({x:r.x*.4,z:r.z*.4,name:r.city})).concat([{x:155,z:164,name:'Bellspire Isle'},{x:-156,z:-160,name:'Sunken Court'}],islands16.map(p=>({x:p.x*.4,z:p.z*.4,name:p.name})));
const exNames9={port:'Harbor',deck:'Upper deck',cabin:'Captain’s quarters',reef:'Sunken Court',isle:'Bellspire Isle',mine:'Lantern Mine',deep:'Singing Depths',cave:'Echo Grotto'};
function sceneName9(){return P.ex==='port'?ports9[P.life.port].name+' Harbor':exNames9[P.ex]}
function underground9(){return ['deep','mine','cave'].includes(P.ex)}
function restoreSea9(s,n,a){
 let l=n.life;
 l.port=realms9[a.port]&&Number.isInteger(a.port)?a.port:4;l.boat=[1,2].includes(a.boat)?a.boat:0;l.docks=a.docks&511;l.wharves=a.wharves&l.docks;
 for(let [k,v] of Object.entries(a.loot||{}))if(/^[a-z0-9]{1,14}$/.test(k)&&Number.isFinite(v))l.loot[k]=v;
 n.ex=n.voy=null;
 if(s.vault||!Object.hasOwn(exNames9,s.ex))return;
 let v=s.voy;
 if(['deck','cabin'].includes(s.ex)){
 if(!v||![v.x,v.z,v.dir].every(Number.isFinite)||!Number.isInteger(v.to)||!ports9[v.to])return;
 n.voy={x:clamp(v.x,-seaExtent14,seaExtent14),z:clamp(v.z,-seaExtent14,seaExtent14),dir:v.dir%TAU,to:v.to,helm:false,auto:!!v.auto,speed:0,own:!!v.own&&!!l.boat,arrived:!!v.arrived&&dist(v,ports9[v.to])<=18}
 }
 n.ex=s.ex;n.realm='surface';n.room=null;
}
function scene9(id,x=0,z=5,v=null){
 if(arena||P.vault)return;
 resetAction();P.ex=id;P.room=null;P.realm='surface';P.x=x;P.z=z;P.voy=v;
 playerYaw=PI;yaw=0;pitch=.095;py=vy=velX=velZ=0;
 closePanel();clearWorld();save(true);updateHUD();notify(sceneName9())
}
function harbor9(i){if(!realms9[i]||arena||P.vault)return;P.life.port=i;scene9('port',0,5)}
function buyShip9(kind){
 if(P.ex!=='port')return;
 let l=P.life,price=kind===1?60:kind===2?145:0;
 if(kind===5){
 if(!(l.docks&1<<l.port)||l.wharves&1<<l.port||qty9('board')<4||qty9('jar')<2||P.gold<25)return;
 give9('board',-4);give9('jar',-2);P.gold-=25;l.wharves|=1<<l.port;clearWorld();return result9('Trading port open. Your daily shipment now earns 24 gold.')
 }
 if(kind===3||kind===4){
 let dock=kind===3;if(dock?(l.docks&1<<l.port):l.boat===2)return;
 let n=dock?3:5;if(qty9('board')<n||qty9('steel')<1||(!dock&&qty9('cloth')<2))return;
 give9('board',-n);give9('steel',-1);
 if(dock){l.docks|=1<<l.port;clearWorld()}else{give9('cloth',-2);l.boat=2}
 }else if(price&&l.boat<kind&&P.gold>=price){P.gold-=price;l.boat=kind}else return;
 sound('level');result9(kind===3?'Private pier built. Collect a shipment here each day.':'Vessel ready. Pick a destination, then take the wheel.')
}
function course9(v,to){let q=ports9[to];return Math.atan2(q.x-v.x,v.z-q.z)}
function embark9(i){
 if(!ports9[i])return;
 let v=P.voy;
 if(!v){
 if(P.ex!=='port'||P.life.port===i)return;
 let q=ports9[P.life.port];v={x:q.x,z:q.z,dir:0,own:!!P.life.boat,speed:0}
 }
 framing12=1;v.to=i;v.dir=course9(v,i);v.arrived=false;v.auto=true;v.helm=false;
 if(!P.voy)scene9('deck',1.36,4.22,v);else{closePanel();save(true)}
 notify('Bound for '+ports9[i].name+' · Walk aft to the cabin or use Ports')
}
function cruise9(dt){
 let v=P.voy;if(!v||v.arrived)return;
 let q=ports9[v.to],h=v.helm,g=h?clamp((keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy[0]+padMove11[0],-1,1):0;
 let u=h?clamp((keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy[1]-padMove11[1],-1,1):0;
 let w=wind12();let target=(w.storm?.88:1)*(1+w.strength*Math.cos(v.dir-w.bearing))*(v.auto?1:u)*(v.own?(P.life.boat===2?20:15):12);
 if(v.auto)v.dir=course9(v,v.to);
 v.dir+=g*dt*1.18;v.speed=mix(v.speed,target,1-Math.exp(-dt*2.5));
 v.x=clamp(v.x+Math.sin(v.dir)*dt*v.speed,-seaExtent14,seaExtent14);v.z=clamp(v.z-Math.cos(v.dir)*dt*v.speed,-seaExtent14,seaExtent14);
 for(let [i,p] of ports9.entries()){
 if(dist(v,p)>13||i!==v.to&&(v.auto||!h||P.life.port===i))continue;
 v.to=i;v.helm=v.auto=false;v.speed=0;v.arrived=true;
 framing12=1;notify('Moored at '+p.name+' · Use Ports to disembark');sound('level');save(true);break
 }
}
function helm9(){
 let v=P.voy;if(!v||!v.own||v.arrived)return;
 if(v.helm){v.helm=false;v.speed=0;closePanel();notify('Anchor down · Walk freely');return}
 v.helm=true;v.auto=false;scene9('deck',0,4.35,v);pitch=.18;notify('W/S throttle · A/D steer · Use to anchor')
}
function landShip9(){
 let v=P.voy;if(!v?.arrived||v.helm||Math.abs(v.speed)>.1||!ports9[v.to]||dist(v,ports9[v.to])>14)return;
 let i=v.to;train9('Exploration',2);
 if(i>=11){let p=islands16[i-11];move9(null,p.x,p.z,0,p.name+' · Use the signal post for passage back')}else if(i<9)harbor9(i);else scene9(i===9?'isle':'reef',0,11.6)
}
function bearingText9(){
 let v=P.voy;if(!v)return '';
 let d=angleDiff(course9(v,v.to),v.dir);
 return v.arrived?'Moored · Land':Math.ceil(dist(v,ports9[v.to])-13)+' m · '+(v.helm?(Math.abs(d)<.08?'Ahead':(d<0?'Left ':'Right ')+Math.round(Math.abs(d)*180/PI)+'°'):v.auto?(wind12().storm?'Squalls':'Fair wind'):'Anchored')
}
function voyHud9(){
 let v=P.voy,e=$('voy9');e.classList.toggle('hidden',!!arena||!!P.vault);
 e.textContent=v?ports9[v.to].name+' · '+bearingText9():P.ex?sceneName9()+' · Menu':'Ports & trails [O]';
 if(!P.ex)return;
 $('questTitle').textContent=sceneName9();$('progress').textContent=v?bearingText9():'Exploration';
 $('questDesc').textContent=v?v.helm?'Steer left and right. Move forward to accelerate. Use to release.':'Use the stern hatch or open the ports menu.':P.ex==='port'?'Choose a route at the pier or visit the capital.':underground9()?'Search the tunnels for minerals and relics.':'Follow the arches to the hoard.';
 $('taskAction').textContent='Ports & trails';
 if(v){
 $('zone').textContent=P.ex==='cabin'?'Below deck':'Sapphire Ocean';
 $('heading').textContent=['N','NE','E','SE','S','SW','W','NW'][Math.round(v.dir*4/PI+8000)%8]+' · '+Math.round(v.speed)+' m/s';
 $('coord').textContent=Math.round(v.x)+' / '+Math.round(v.z);
 mini.fillStyle='#144059';mini.fillRect(0,0,160,160);mini.save();mini.translate(80,80);
 for(let [i,p] of ports9.entries()){mini.fillStyle=i===v.to?'#ffe394':i>=9?'#63ded0':'#b6bcac';mini.beginPath();mini.arc(p.x*.038,p.z*.038,i===v.to?6:3,0,TAU);mini.fill()}
 mini.translate(v.x*.038,v.z*.038);mini.rotate(v.dir);mini.fillStyle='white';mini.beginPath();mini.moveTo(0,-7);mini.lineTo(-5,5);mini.lineTo(0,3);mini.lineTo(5,5);mini.fill();mini.restore()
 }
}
function loot9(id){
 if(P.life.loot[id]===P.day)return notify('Return tomorrow.');
 P.life.loot[id]=P.day;
 let dock=id.startsWith('dock'),hold=id==='cabin';
 if(dock||hold){give9('fish',3);give9('bread',1);let fee=dock&&(P.life.wharves&1<<P.life.port)?24:0;P.gold+=fee;notify('Supplies · 3 fish and honey bread'+(fee?' · +24 gold':''))}
 else{P.gold+=32;give9('gem',2);exp(38);notify('Treasure · 32 gold, 2 gems and 38 XP')}
 train9('Exploration',2);save(true)
}
function exploreMenu9(){
 let l=P.life,v=P.voy,i=l.port,btn=(s,f,a=false,disabled=false)=>`<button class="${a?'primary':''}" onclick="${f}" ${disabled?'disabled':''}>${s}</button>`;
 let back=`<div class="bar9">${btn('Kingdoms [N]',"openPanel('kingdom9')")}${btn('Professions',"openPanel('trades9')")}${btn('Satchel',"openPanel('pack9')")}</div>`;
 let s='';
 if(v){
 s=`<div class="where9"><small>${v.own?(l.boat===1?'COASTAL CUTTER':'TRADE BRIG'):'PUBLIC FERRY'}</small><h3>${ports9[v.to].name} · ${bearingText9()}</h3><p>${v.helm?'Push the stick forward to sail, left or right to turn. Follow the bearing above.':'Walk the deck and cabin during the crossing. Menus pause time.'}</p></div><div class="bar9">`;
 if(v.arrived)s+=btn('Disembark','landShip9()',true);
 else{
 if(v.own)s+=btn(v.helm?'Drop anchor':'Take wheel','helm9()',true);
 if(!v.auto)s+=btn('Auto sail','embark9('+v.to+')',true)
 }
 s+=P.ex==='deck'?btn('Below deck',"cabin9(true)"):btn('Upper deck',"cabin9(false)");
 s+='</div>'
 }else if(P.ex==='port'){
 s=`<div class="where9"><small>${realms9[i].name.toUpperCase()} · ${P.gold} GOLD</small><h3>${sceneName9()}</h3><p>${l.boat?'Your '+(l.boat===1?'cutter':'brig')+' is ready. Set a course, then take the wheel.':'Ferry passage is free. Buy or build a vessel to steer it yourself. A cutter sails at 15 m/s and a brig at 20 m/s.'}</p></div>${msg9()}<div class="bar9">${btn('Enter '+ports9[i].name,'route9('+i+')')}${!l.boat?btn('Cutter · 60 g','buyShip9(1)',false,P.gold<60):''}${l.boat<2?btn('Brig · 145 g','buyShip9(2)',false,P.gold<145):''}</div>`;
 }else{
 let k=P.ex?i:here9()?.k.i??(land9()?province9().i:4);
 s=`<div class="where9"><small>SAPPHIRE OCEAN</small><h3>Sea passage</h3><p>Reach a capital or take a coach to unlock its harbor. Take a ferry between kingdoms or sail to Bellspire Isle and the submerged ruins. Walk to the stern hatch to visit your cabin.</p></div><div class="bar9">${btn('Visit '+ports9[k].name+' Harbor','portPin10('+k+')',true)}${btn('All kingdoms',"openPanel('kingdom9')")}</div>`;
 if(P.ex==='reef'||P.ex==='isle')s+=btn(P.ex==='reef'?'Surface at Bellspire':'Dive to the Court',P.ex==='reef'?"scene9('isle',0,11)":"scene9('reef',0,11)",true)
 }
 if(P.ex==='port'||v){
 s+='<h3>Set a course</h3><button onclick="openPanel(\'map\')">Choose on sea chart</button><div class="routes9">'+ports9.map((p,j)=>btn(`<small>${j<9?realms9[j].dir:j>=11?'ISLAND':'EXPLORE'}</small><br>${p.name}`,'embark9('+j+')',v?.to===j,!v&&j===i)).join('')+'</div>';
 if(!v){
 let dock=l.docks&1<<i;
 s+=`<h3>Shipyard</h3><p>Planks ${qty9('board')} · Steel ${qty9('steel')} · Fabric ${qty9('cloth')}</p><div class="bar9">${dock?btn('Pier supplies','loot9(\'dock'+i+'\')',false,l.loot['dock'+i]===P.day):btn('Build pier · 3 planks + 1 steel','buyShip9(3)',false,qty9('board')<3||!qty9('steel'))}${l.boat===2?'':btn('Build brig · 5 planks + 1 steel + 2 fabric','buyShip9(4)',false,qty9('board')<5||!qty9('steel')||qty9('cloth')<2)}</div>`
 if(dock)s+=(l.wharves&1<<i)?'<p>Trading port · Collect 24 gold with each daily shipment.</p>':btn('Build trading port · 4 planks + 2 jars + 25 g','buyShip9(5)',false,qty9('board')<4||qty9('jar')<2||P.gold<25)
 }
 }
 if(v)s+='<p>Traveling directly to a land destination ends your crossing.</p>';
 s+='<h3>Highland trails</h3><div class="routes9">'+trails9.map(([name],j)=>btn(name,'trailhead9('+j+')')).join('')+'</div>';
 return s+seaPanel14()+roadNav10()+back
}
function cabin9(inside){
 let v=P.voy;if(!v)return;v.helm=false;
 scene9(inside?'cabin':'deck',inside?0:1.53,inside?3.3:5.4,v)
}
function point9(){
 if(!started||arena||P.room||P.vault||door9)return null;
 let a=[],v=P.voy,at=(x,z,label,action9,r=2.55)=>{let d=Math.hypot(P.x-x,P.z-z);if(d<r)a.push({label,name:label,x,z,d,action9})},menu=()=>openPanel('explore9');
 if(P.ex==='port'){at(0,3.7,'Book passage · Shipyard',menu,4);at(0,11.7,'Go to '+ports9[P.life.port].name,()=>route9(P.life.port));if(P.life.docks&1<<P.life.port)at(8,3,'Collect pier supplies',()=>loot9('dock'+P.life.port))}
 if(P.ex==='deck'){
 if(v.arrived)at(P.x,P.z,'Disembark · '+ports9[v.to].name,landShip9);
 else if(v.helm)at(P.x,P.z,'Anchor · Leave wheel',helm9);
 else{at(0,3.55,v.own?'Take wheel':'Check passage',v.own?helm9:menu,1.82);at(1.55,6.78,'Enter cabin',()=>cabin9(true),2.26);at(0,-6.9,'Fish from the bow',()=>gather9({j:6,id:'fish'}))}
 }
 if(P.ex==='cabin'){at(0,5.25,'Return to deck',()=>cabin9(false));at(-2.7,-3,'Open supply chest',()=>loot9('cabin'));at(2.5,-3.4,'Read sea chart',menu)}
 if(P.ex==='reef'||P.ex==='isle'){
 at(0,12.5,P.ex==='reef'?'Swim to Bellspire':'Dive to Sunken Court',()=>scene9(P.ex==='reef'?'isle':'reef',0,11.55));
 at(0,-11.65,'Recover treasure',()=>loot9(P.ex),3.1)
 }
 if(underground9()){
 at(0,14.3,P.ex==='deep'?'Ascend to Lantern Mine':'Return to daylight',()=>P.ex==='deep'?scene9('mine',0,-11):trailhead9(P.ex==='mine'?4:5,true),3.35);
 at(0,-14,P.ex==='mine'?'Descend to Singing Depths':'Search the hoard',()=>P.ex==='mine'?scene9('deep',0,11.5):loot9(P.ex),3.4);
 for(let [i,[x,z]] of deposits9.entries())at(x,z,'Extract ore',()=>gather9({j:1,id:P.ex+i}))
 }
 if(land9()){
 for(let [i,[name,x,z]] of trails9.entries())if(i>=4)at(x,z-2,'Enter '+name,()=>scene9(i===4?'mine':'cave',0,11.6),3.9);
 at(-4,726.4,'Visit Azurea Harbor',()=>harbor9(7),1.5)
 }
 return a.sort((a,b)=>a.d-b.d)[0]
}
// Mainland home port stays valid on both legs. These posts are also usable after a reload.
function islandPrompt16(){
 if(!land9()||arena||riding10())return null;
 let p=islands16.find(p=>dist(P,p)<5);if(!p)return null;
 return {x:p.x,z:p.z,label:'Return ferry · '+ports9[P.life.port].name,action9:()=>{
  if(!land9()||dist(P,p)>5||riding10())return;
  let q=ports9[p.port],v={x:q.x,z:q.z,speed:0,auto:true,own:!!P.life.boat,to:P.life.port,arrived:false,helm:false};
  v.dir=course9(v,v.to);framing12=1;scene9('deck',1.36,4.22,v)
 }}
}
function signalPost16(b,cx,cz){
 for(let p of islands16)if(Math.floor(p.x/SIZE)===cx&&Math.floor(p.z/SIZE)===cz){
  let x=p.x,z=p.z-1.7,y=height(x,z);
  box9(b,3,oak9,x,y+1,z,.21,4.5,.21);box9(b,3,oak9,x,y+2.9,z,2.2,.13,.17);
  for(let s of [-1,1]){
   box9(b,4,hex(0x145470),x+s*.73,y+2.13,z,.53,1.48,.08);
   box9(b,5,gold,x+s*.73,y+1.58,z,.54,.11,.1);
   box9(b,5,gold,x+s*.73,y+2.28,z,.25,.25,.11)
  }
 }
}
