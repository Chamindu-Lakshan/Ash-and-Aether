// One bit per 20 m cell. A sparse row of 32 cells takes one integer.
function fogAddr11(x,z){let i=Math.floor(x/20);return [Math.floor(i/32)+','+Math.floor(z/20),1<<(i&31)]}
function explored11(x,z){let [k,b]=fogAddr11(x,z);return !!(P.journey.fog[k]&b)}
let chart11,miniCache11=null;
function resetAtlas11(){chart11={x:0,z:0,zoom:0,dx:null,dz:null,label:'',query:'',filter:'all',fog:false,labels:true,routes:false,region:-1,last:'',terrain:null}}
function reveal11(){
 let tag=Math.floor(P.x/10)+','+Math.floor(P.z/10);
 if(chart11.last===tag)return;chart11.last=tag;
 let fog=P.journey.fog,dirty=false;
 for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(i*i+j*j<=5){
 let [k,b]=fogAddr11(P.x+20*i,P.z+20*j);if(!(fog[k]&b))dirty=true;fog[k]=(fog[k]|b)
 }
 if(dirty)chart11.terrain=null
}
function miniTerrain11(){
 let id=[zoneId11(),Math.floor(P.x/4),Math.floor(P.z/4),date8().s].join('/');
 if(miniCache11?.id!==id){
 let c=document.createElement('canvas');c.width=c.height=160;
 let g=c.getContext('2d');for(let i=0;i<20;i++)for(let j=0;j<20;j++){
 let x=P.x+(i-10)*6.4,z=P.z+(j-10)*6.4,h=height(x,z);
 g.fillStyle=P.realm==='abyss'?'#6a4036':onRoad10(x,z)?'#b39469':shore9(x,z)<0?'#28668b':h>7?'#819279':h<1?'#405946':'#58765d';g.fillRect(i*8,j*8,8,8)
 }miniCache11={id,c}
 }
 mini.drawImage(miniCache11.c,0,0)
}
function nautical16(){return !!P.voy||P.ex==='port'}
function location16(){
 if(!nautical16())return P;
 let p=P.voy||ports9[P.life.port];return {x:p.x/seaScale14,z:p.z/seaScale14}
}
function catalog11(){
 if(nautical16())return [...islands16,...realms9.map((p,i)=>({name:p.city+' Harbor',x:p.x,z:p.z,kind:'port',port:i}))];
 let list=[...guides192,...wards191.map(a=>({...a,kind:"district"})),...halls191.map(a=>({...a.entry,kind:"district"})),{x:480,z:-305,name:seat191.label,kind:"palace"},...palaceMap182(),...islands16,...estates17,...journal18(),...stations12.filter(s=>s.realm===P.realm),...places9.map(p=>({...p,kind:p.v?'village':'capital'})),...towns.filter(t=>t.realm==='surface').map(p=>({...p,kind:'town'})),...spots10,...ruins14,...P.journey.marks.map((m,i)=>({...m,kind:'pin',mark:i})),...P.journey.convoys.map((c,i)=>({...c,name:(c.status==='ambush'?'Ambush · ':'Convoy · ')+yards10[c.to].town,kind:'caravan',caravan:i}))];
 for(let a of [{x:0,z:729,name:'Pearl Beach'},{x:-4,z:726,name:'Azurea harbor road'},{x:-117,z:84,name:'Lake Larkfield'},{x:river9(0,1),z:0,name:'Jade River'},{x:river9(0,-1),z:0,name:'Amber River'}])list.push({...a,kind:'water'});
 for(let p of places9){
 if(!p.v)list.push({x:p.x+6,z:p.z+9,name:p.name+' · Harbor access',kind:'port'});
 for(let b of buildings9[p.id])list.push({name:p.name+' · '+b.name+(b.serial>=34&&b.serial<44?(b.x<p.x?' · West quay':' · East quay'):'')+(b.u===12?' '+(1+buildings9[p.id].filter(t=>t.u===12&&t.serial<b.serial).length):''),ward:b.u===13,inn:b.u===12,kind:venue183(b)?'night':'shop',description:venue183(b)?'17:00–02:00 · Lounge upstairs':undefined,x:b.x,z:b.u===13?b.z+9:b.doorZ+2.5})
 }
 return list
}
const kinds16={all:'All places',citadel:'Grand palaces',ward192:'Capital districts',settle192:'Country settlements',district:'Solcourt wards',watch:'Wall stairs',night:'Nightlife',palace:'Royal castles',court:'Palace interiors',frontier:'Wild frontier',farm:'Farms & orchards',hamlet:'Island hamlets',capital:'Capitals',island:'Islands',port:'Harbors',pin:'My pins',village:'Villages',town:'Towns',shop:'Buildings & forges',gate:'Dungeons',trail:'Trails & ruins',stable:'Stables',tame:'Wild mounts',caravan:'Caravans',water:'Waterways'};
const frames16=[[ -2050,80,.157],[ -1080,-2740,.119],[3910,-40,.14],[-510,2770,.129],[0,0,1/12]];
function region16(i){
 let a=chart11;a.region=i;Object.assign(a,{query:'',filter:'all',dx:null,dz:null,label:'',spot:null});
 $('queryMap11').value=$('pinName11').value='';$('typeMap11').value='all';listMap11();
 focus11(...frames16[i<0?4:i])
}
function km16(m){return m<1000?Math.round(m)+' m':(m/1000).toFixed(1)+' km'}
function match16(p){
 let a=chart11;if(a.filter!=='all'&&a.filter!==p.kind)return false;
 let c=continentAt14(p.x,p.z);
 if(a.region>=0&&(c!==a.region||p.kind==='island'))return false;
 if(!a.query)return true;
 let text=[p.name,p.description,kinds16[p.kind],p.kind==='island'?'':continents14[c].name,p.kind==='island'?'':capital9(p.x,p.z).name].join(' ').toLowerCase();
 return a.query.trim().toLowerCase().split(/\s+/).every(t=>text.includes(t))
}
function search16(type){
 let a=chart11;a.filter=type??$('typeMap11').value;a.query=$('queryMap11').value;
 if(a.filter==='island'||a.filter==='pin')a.region=-1;
 a.dx=a.dz=a.spot=null;a.label=$('pinName11').value='';
 $('typeMap11').value=a.filter;listMap11();paintAtlas11()
}
function atlas11(body){
 let sea=nautical16();
 if(!!chart11.sea!==sea)resetAtlas11();
 let a=chart11;a.sea=sea;
 if(sea)$('modalTitle').textContent='Sea chart';
 if(!a.zoom)[a.x,a.z,a.zoom]=frames16[4];
 a.panning=false;
 let section=document.createElement('section');section.id='atlas11';
 body.innerHTML=sea?'<button onclick="openPanel(\'explore9\')">Ship & passage options</button>':'<details class="links16"><summary>Discovered towns & fast travel</summary>'+body.innerHTML+'</details>';
 section.innerHTML=`<nav class="mapBar11" aria-label="Atlas regions">${['World',...continents14.map(c=>c.name)].map((s,i)=>`<button id="region16${i}" onclick="region16(${i-1})">${s}</button>`).join('')}
 ${sea?'':'<button onclick="quick16(\'farm\')">Farms</button>'}<button class="me16"  onclick="findMe16()">◎ Find me</button></nav>
 <div class="carto11"><div>
 <div class="sheet16"><canvas id="chart" width="1100" height="700" tabindex="0" aria-label="World map. Use arrows to move, plus and minus to zoom, Home for the world."></canvas>
 <div class="mag16"><button aria-label="Zoom in" onclick="zoom11(1.65)">+</button><button aria-label="Zoom out" onclick="zoom11(1/1.65)">−</button></div></div>
 <div class="layers16">${[['labels','Names'],['routes','Trade routes'],['fog','Exploration']].filter(([k])=>!sea||k!=='fog').map(([k,s])=>`<label><input type="checkbox" ${a[k]?'checked':''} onchange="chart11.${k}=this.checked;paintAtlas11()">${s}</label>`).join('')}<span id="scale16"></span></div>
 <div class="selection16"><div id="boarding16"></div><div id="readMap11" aria-live="polite"></div>
 <div class="marker11" id="pinbar16"><input placeholder="Name this point" aria-label="Pin name" maxlength="32" id="pinName11"><button onclick="placeMark11()">Save pin</button><button class="primary" onclick="routePoint11()">Track</button><button aria-label="Deselect" onclick="clearSpot16()">×</button></div>
 <div id="route16"></div></div></div>
 <aside class="index11"><div class="query16"><input type="search" placeholder="Place or kingdom" aria-label="Search places" oninput="search16()" onkeydown="if(event.key==='Enter'&&chart11.results.length)selectSpot11(chart11.results[0])" id="queryMap11"><button onclick="region16(-1)">Reset</button></div>
 <select aria-label="Place type" onchange="search16()" id="typeMap11">${Object.entries(kinds16).filter(([v])=>!sea||['all','island','port'].includes(v)).map(([v,s])=>`<option value="${v}">${s}</option>`).join('')}</select>
 <div class="quick16">${['island','port','pin',...(sea?[]:['frontier'])].filter(v=>!sea||v!=='pin').map(v=>`<button id="quick16${v}" onclick="quick16('${v}')">${kinds16[v]}</button>`).join('')}</div>
 <small id="count16"></small><div id="placeList11"></div></aside></div>
 <details class="links16"><summary>Map key & travel tools</summary>
 <p>Gold · Royal gate & capitals &nbsp; ◆ Violet · Palace halls<br>Blue arrow · You &nbsp; ◆ Turquoise · Island landing &nbsp; ◆ Coral · Saved pin<br>Dashed blue · Shipping lane &nbsp; Gold · Coach road &nbsp; Dashed white · Bearing to your destination</p>
 <p>Drag to move. Pinch or scroll to zoom. ${sea?'Select a harbor or island and press Sail to start your crossing. The line shows your bearing. Bellspire and the Sunken Court are available in Ship & passage options.':'Tap a continent name to browse it or tap anywhere to place a pin. Exploration shades unvisited land at local zoom. Track shows a direction and distance. Use a harbor to cross the ocean.'}</p>
 <div class="bar9"><button onclick="openPanel('delves')">Dungeons</button><button onclick="findRuin()">Nearest relic</button><button onclick="openPanel('wilds')">Wildlife</button><button onclick="openPanel('ride10')">Stables</button><button onclick="openPanel('kingdom9')">Kingdoms</button><button onclick="openPanel('explore9')">Sailing & trails</button></div></details>`;
 body.prepend(section);$('pinName11').value=a.label;$('queryMap11').value=a.query;$('typeMap11').value=a.filter;
 bindChart16($('chart'),a);listMap11();paintAtlas11()
}
function farms17(){openPanel('map');if(modal==='map'&&land9())quick16('farm')}
function quick16(v){region16(-1);search16(v)}
function findMe16(){let p=location16();region16(-1);focus11(p.x,p.z,nautical16()?.25:1.65)}
function clearSpot16(){Object.assign(chart11,{dx:null,dz:null,spot:null,label:''});$('pinName11').value='';paintAtlas11()}
function bindChart16(cv,a){
 const touches=new Map();let start,drag=false;
 function pt(e){let b=cv.getBoundingClientRect();return [(e.clientX-b.left)*1100/b.width,(e.clientY-b.top)*700/b.height]}
 function center(){let [[u,v],[x,y]=[u,v]]=touches.values();return [(u+x)/2,(v+y)/2,Math.max(3,Math.hypot(x-u,y-v))]}
 function anchor(){let [u,v,d]=center();start={u,v,d,k:a.zoom,x:a.x+(u-550)/a.zoom,z:a.z+(v-350)/a.zoom}}
 cv.onpointerdown=e=>{if(e.button>0)return;touches.set(e.pointerId,pt(e));drag=touches.size>1;anchor();cv.setPointerCapture?.(e.pointerId)};
 cv.onpointermove=e=>{
  if(!touches.has(e.pointerId))return;touches.set(e.pointerId,pt(e));let [u,v,d]=center(),s=start;
  if(!drag&&Math.hypot(u-s.u,v-s.v)<7)return;drag=a.panning=true;
  let k=clamp(s.k*d/s.d,1/12,6);setView16(s.x-(u-550)/k,s.z-(v-350)/k,k);
  if(!a.pending){a.pending=true;requestAnimationFrame(()=>{a.pending=false;if(modal==='map'&&(land9()||nautical16())&&a.panning)paintAtlas11()})}
 };
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{
  if(!touches.delete(e.pointerId))return;
  if(touches.size){anchor();drag=true;return}
  a.panning=false;if(!drag&&e.type==='pointerup')selectMap11(...pt(e));else paintAtlas11();drag=false
 };
 cv.onwheel=e=>{e.preventDefault();let [u,v]=pt(e),q=a.zoom,n=clamp(q*(e.deltaY<0?1.25:.8),1/12,6);focus11(a.x+(u-550)*(1/q-1/n),a.z+(v-350)*(1/q-1/n),n)};
 cv.onkeydown=e=>{
  let arrows={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]},v=arrows[e.key];
  if(v)focus11(a.x+v[0]*120/a.zoom,a.z+v[1]*120/a.zoom,a.zoom);
  else if(['+','=','-'].includes(e.key))zoom11(e.key==='-'?.7:1/.7);
  else if(e.key==='Home')region16(-1);else return;e.preventDefault();e.stopPropagation()
 }
}
function listMap11(){
 let a=chart11,all=catalog11(),names=all.map((_,i)=>i).filter(i=>match16(all[i]));
 let rank=p=>a.query||a.filter!=='all'?0:({pin:0,capital:1,island:2,town:3,village:4,shop:9}[p.kind]??5);
 names.sort((i,j)=>rank(all[i])-rank(all[j])||dist(location16(),all[i])-dist(location16(),all[j]));
 a.results=names;
 for(let i=0;i<5;i++)$('region16'+i).classList.toggle('chosen16',i===a.region+1);
 for(let v of ['pin','port','island','frontier'])$('quick16'+v)?.classList.toggle('chosen16',a.filter===v);
 $('count16').textContent=(a.region<0?'World':continents14[a.region].name)+' · '+names.length+' found'+(a.filter==='frontier'?' · '+P.journey.surveys.length+'/'+frontier18.length+' surveyed':'');
 $('placeList11').innerHTML=names.map(i=>{let p=all[i];return `<div><button onclick="selectSpot11(${i})"><b>${esc(p.name)}</b><small>${p.description||kinds16[p.kind]} · ${km16(dist(location16(),p))}</small></button>${p.kind==='pin'?`<button aria-label="Remove pin" onclick="removePin11(${p.mark})">×</button>`:''}</div>`}).join('')||'<p>'+(a.filter==='pin'?'Select a point on the map and save your first pin.':'No matches here. Reset to search the whole world.')+'</p>';
 $('placeList11').scrollTop=0
}
function removePin11(i){P.journey.marks.splice(i,1);save(true);listMap11();clearSpot16()}
function pick16(p,x,z){
 let a=chart11;a.dx=p?.x??Math.round(x);a.dz=p?.z??Math.round(z);a.label=p?.name||'';a.spot=p;$('pinName11').value=a.label
}
function selectSpot11(i){
 let p=catalog11()[i];if(!p)return;pick16(p);
 focus11(p.x,p.z,nautical16()?.21:['watch','night','palace','court','farm','hamlet'].includes(p.kind)?5:p.kind==='island'?.49:p.kind==='shop'||p.kind==='port'?4.1:1.7);
 $('chart').scrollIntoView?.({block:'nearest'})
}
function setView16(x,z,k){let a=chart11;k=clamp(k,1/12,6);let u=6600-550/k,v=4200-350/k;Object.assign(a,{x:clamp(x,-u,u),z:clamp(z,-v,v),zoom:k})}
function focus11(x,z,k){setView16(x,z,k);paintAtlas11()}
function zoom11(f){let a=chart11;focus11(a.x,a.z,a.zoom*f)}
function selectMap11(u,v){
 let a=chart11,hit=a.hits.filter(t=>Math.abs(u-t.x)<=t.w&&Math.abs(v-t.y)<=t.h)
 .sort((r,s)=>Math.hypot(r.x-u,r.y-v)-Math.hypot(s.x-u,s.y-v))[0];
 if(hit?.region!=null)return region16(hit.region);
 pick16(hit?.p,a.x+(u-550)/a.zoom,a.z+(v-350)/a.zoom);paintAtlas11()
}
function placeMark11(){
 let a=chart11;if(a.dx==null){$('readMap11').textContent='Select a point on the map first.';return}
 if(P.journey.marks.length>=64){$('readMap11').textContent='Remove an old pin to add another.';return}
 a.label=$('pinName11').value.trim().slice(0,32)||'Camp '+(P.journey.marks.length+1);
 let p={name:a.label,x:a.dx,z:a.dz};P.journey.marks.push(p);a.spot=p;a.region=-1;a.filter='pin';a.query='';$('queryMap11').value='';$('typeMap11').value='pin';listMap11();save(true);paintAtlas11()
}
function routePoint11(){let a=chart11;if(a.dx==null){$('readMap11').textContent='Select a point to track.';return}
 if(a.spot?.caravan!=null)return seekConvoy11(a.spot.caravan);
 guide10(a.spot?.code?a.spot:{name:$('pinName11').value.trim().slice(0,32)||a.label||'Waypoint',x:a.dx,z:a.dz})}
function paintAtlas11(){
 let a=chart11,origin=location16(),g=$('chart').getContext('2d'),k=a.zoom,px=x=>550+(x-a.x)*k,pz=z=>350+(z-a.z)*k;
 const compact=($('chart').clientWidth||1100)<650;
 a.hits=[];g.save();surface16(g,a);if(!a.sea&&k>.43)for(let q of sites192)if(Math.abs(px(q.x)-550)<560+q.r*k&&Math.abs(pz(q.z)-350)<360+q.r*k)map192(g,k,px(0),pz(0),q);if(!a.sea&&k>.43&&Math.abs(px(480)-550)<580+192*k&&Math.abs(pz(48)-350)<380+480*k)plotMap191(g,k,px(0),pz(0));
 if(!a.sea&&k>1.1)for(let f of estates17){
 if(Math.abs(px(f.x)-550)>720||Math.abs(pz(f.z)-350)>510)continue;
 for(let bed of f.beds){g.fillStyle=f.crop==='rice'?'#6cabbc':f.crop==='wheat'?'#dfb756':f.crop==='flower'?'#cb91aa':'#83bc61';g.fillRect(px(bed.x-5),pz(bed.z-4),10*k,8*k)}
 g.fillStyle='#ffdab1';g.fillRect(px(f.x+4),pz(f.z-17),6*k,5*k)
 }
 if(!a.sea&&k>1.1)for(let p of places9){
  if(Math.abs(px(p.x)-550)>550+65*k||Math.abs(pz(p.z+33)-350)>350+97*k)continue;
  streets19(p);g.strokeStyle='#c9ad7c';g.lineWidth=Math.max(1,k*1.66);g.beginPath();
  for(let path of p.paths)for(let i=0;i<path.length;i++){
   const [u,v]=path[i];g[i?'lineTo':'moveTo'](px(p.x+u),pz(p.z+v))
  }
  g.stroke()
 }
 if(!a.sea&&k>.55)for(let p of precincts182){
  let x=px(p.x),y=pz(p.z);
  g.fillStyle='#4899ac';
  for(let ring of banksM(p)){
   g.beginPath();for(let [u,v] of ring)g.lineTo(px(u),pz(v));g.fill()
  }
  g.fillStyle='#b9a17c';g.fillRect(x-36*k,y-28*k,72*k,56*k);
  g.fillStyle='#4e7157';g.fillRect(x-33*k,y-25*k,66*k,50*k);
  g.fillStyle='#e4c998';g.fillRect(x-2.6*k,y-35*k,5.2*k,46*k);
  for(const h of p.halls)g.fillRect(px(h.x)-h.w*k,pz(h.z)-h.l*k,2*h.w*k,2*h.l*k)
 }
 if(!a.sea&&k>1.1)for(let group of buildings9)for(let b of group){
  let x=px(b.x),y=pz(b.z);if(x< -30||y< -30||x>1130||y>730)continue;
  if(b.u===13){
   g.fillStyle='#203e36';g.fillRect(x-6*k,y-4*k,12*k,18*k);
   for(const s of [-1,1]){
    g.fillStyle='#9cb65d';
    for(const v of [6.72,10.56])g.fillRect(x+(s*3.63-1.62)*k,y+(v-1.19)*k,3.24*k,2.38*k);
    g.fillStyle='#e5cd9e';
    for(const v of [-2.75,3.24,13]){g.beginPath();g.arc(x+s*4.65*k,y+v*k,k*1.65,0,TAU);g.fill()}
   }
   g.fillRect(x-4*k,y+12.5*k,8*k,k)
  }
  g.fillStyle=b.u===17?'#9f6998':b.u===16?'#af965b':venue183(b)?'#c75881':b.u===12?'#9b8867':b.u===13?'#cb9451':'#8a6250';g.strokeStyle='#2f453c';g.lineWidth=1.5;
  g.fillRect(x-k*4.3,y-k*4,8.6*k,8*k);g.strokeRect(x-k*4.3,y-k*4,8.6*k,8*k);
  g.fillStyle='#efd295';g.fillRect(x-k,y+k*3.5,2*k,k)
 }
 if(!a.sea&&a.fog&&k>=.36){
  g.fillStyle='#081b317a';
  for(let x=Math.floor((a.x-550/k)/20)*20;x<a.x+550/k;x+=20)for(let z=Math.floor((a.z-350/k)/20)*20;z<a.z+350/k;z+=20)
   if(!explored11(x,z))g.fillRect(Math.floor(px(x)),Math.floor(pz(z)),Math.floor(px(x+20))-Math.floor(px(x)),Math.floor(pz(z+20))-Math.floor(pz(z)))
 }
 g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';
 function line(p,q,color,width){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(px(p.x),pz(p.z));g.lineTo(px(q.x),pz(q.z));g.stroke()}
 if(a.routes){
  if(!a.sea)for(let [i,j] of localRoutes14){let r=coachPath10(yards10[i],yards10[j]);for(let n=1;n<r.length;n++)line(r[n-1],r[n],'#ffd487',k<.15?1.7:3)}
  g.setLineDash([6,5]);for(let [i,j] of seaRoutes14)line(realms9[i],realms9[j],'#9de6ff',2);g.setLineDash([])
 }
 let target=a.dx!=null?{x:a.dx,z:a.dz}:a.sea?(P.voy?catalog11().find(p=>p.port===P.voy.to):null):waypoint;
 if(target){g.setLineDash([6,6]);line(origin,target,'#fff9db',2);g.setLineDash([])}
 let used=[{x:1041,y:62,w:49,h:52},{x:93,y:660,w:95,h:30}],all=catalog11(),specific=a.filter!=='all'||a.query.trim();
 function text16(s,x,y,color,font,outline=4){
  g.font=font;g.strokeStyle='#0b2432e8';g.lineWidth=outline;g.strokeText(s,x,y);g.fillStyle=color;g.fillText(s,x,y)
 }
 function free(x,y,w,h){return x>w&&x<1100-w&&y>h&&y<700-h&&!used.some(t=>Math.abs(x-t.x)<t.w+w+4&&Math.abs(y-t.y)<t.h+h+3)}
 function label(s,x,y,font,c,meta,hh){
  g.font=font;let w=g.measureText(s).width/2+3,h=hh||(compact?18:11);
  if(!free(x,y,w,h))return false;
  text16(s,x,y,c,font,compact?6:4);let t={x,y,w,h,...meta};used.push(t);a.hits.push(t);return true
 }
 let here={x:px(origin.x),y:pz(origin.z),w:11,h:11};used.push(here);
 if(a.labels&&k<.22&&!specific){
  for(let [i,[x,z]] of [[-2010,-30],[-1580,-3050],[4350,125],[-1900,3000]].entries()){
   let name=compact?continents14[i].name:continents14[i].name.toUpperCase().split('').join(' ');
   label(name,px(x),pz(z),compact?'bold 35px Georgia,serif':'bold 25px Georgia,serif','#fff2ca',{region:i},compact?22:17)
  }
 }
 const ranks={palace:0,pin:0,capital:1,island:2,gate:3,town:4,port:5,stable:6,village:7};
 let draw=[],markers=[];
 for(let p of (specific?all.filter(match16):all).sort((p,q)=>(ranks[p.kind]??10)-(ranks[q.kind]??10))){
  let x=px(p.x),y=pz(p.z);if(x<0||x>1100||y<0||y>700)continue;
  if(!a.sea&&!specific&&k<({pin:0,citadel:.14,ward192:1.16,settle192:.38,palace:.12,court:2.2,frontier:.2,capital:0,island:0,farm:.4,hamlet:.23,town:.32,village:.42,gate:.48,shop:2.6,port:1.1,stable:.6}[p.kind]??.88))continue;
  if(markers.some(t=>Math.abs(x-t.x)<14&&Math.abs(y-t.y)<14))continue;
  let t={x,y,p,w:compact?12:8,h:compact?12:8};markers.push(t);used.push(t);a.hits.unshift({...t,w:compact?24:13,h:compact?24:13});
  let color={night:'#fdb9d2',palace:'#ffd781',court:'#f0c9ff',frontier:p.recorded?'#83efc0':'#ffab89',pin:'#ff876c',farm:'#caff76',hamlet:'#f0ab73',gate:'#edb7ff',island:'#6ff5e6',port:'#87dcff',shop:'#e6e9d1'}[p.kind]||'#ffda86';
  g.save();g.translate(x,y);g.rotate(Math.PI*.25);let r=p.kind==='capital'||p.kind==='pin'?6:4.5;if(compact)r*=1.6;
  g.lineWidth=2.5;g.strokeStyle='#112631';g.fillStyle=color;g.fillRect(-r,-r,r*2,r*2);g.strokeRect(-r,-r,r*2,r*2);
  if(p.kind==='capital'){g.fillStyle='#7e4f26';g.fillRect(-2,-2,4,4)}g.restore();
  if(!(target&&target.x===p.x&&target.z===p.z&&a.label)&&a.labels&&(!compact||k>.105||specific||p.kind==='pin')&&(!p.inn||specific||k>5.5)&&(specific||k>.54||p.kind==='pin'||p.kind==='island'||k>.105&&(p.kind==='capital'||p.kind==='port')))draw.push(t)
 }
 for(let {p,x,y} of draw){
  let s=p.kind==='shop'?p.name.split(' · ').at(-1):p.name,isle=p.kind==='island',font=(isle?'italic ':'')+(compact?'bold 31px Georgia,serif':'bold 17px Georgia,serif');
  g.font=font;let w=g.measureText(s).width/2+(compact?25:17),offset=compact?36:22;
  for(let [u,v] of [[0,-offset],[0,offset],[w,0],[-w,0],[0,-offset*1.6],[0,offset*1.6]])if(label(s,x+u,y+v,font,isle?'#dbfff5':'#fff1cd',{p}))break
 }
 if(target){let x=px(target.x),y=pz(target.z);g.beginPath();g.arc(x,y,14,0,TAU);g.strokeStyle='#fff9cb';g.lineWidth=3;g.stroke();
  if(a.label&&x>0&&x<1100&&y>0&&y<700){let s=a.label.slice(0,35);g.font=compact?'bold 29px Georgia':'bold 17px Georgia';let w=g.measureText(s).width/2+10;let u=clamp(x,w,1100-w),v=y<55?y+38:y-38;
   g.fillStyle='#0c2436';g.fillRect(u-w,v-(compact?21:15),2*w,compact?42:30);g.fillStyle='#ffdb8a';g.fillText(s,u,v)}}
 g.save();g.translate(here.x,here.y);if(compact)g.scale(1.6,1.6);g.rotate(a.sea?P.voy?.dir||0:-yaw);g.beginPath();g.moveTo(0,-14);g.lineTo(10,10);g.lineTo(0,6);g.lineTo(-10,10);g.closePath();g.fillStyle='#2ebaff';g.strokeStyle='#fff';g.lineWidth=2.5;g.shadowColor='#001a2f';g.shadowBlur=5;g.fill();g.stroke();g.restore();
 compass16(g);let n=[10,20,50,100,200,500,1000,2000].find(x=>x*k>=68);
 g.fillStyle='#071e2bbf';g.fillRect(13,636,n*k+24,49);
 text16(km16(n),25+n*k/2,653,'#f4e9c8','bold 16px Georgia');
 g.fillStyle='#f4e9c8';g.fillRect(25,671,n*k,2);for(let x of [0,n*k/2,n*k])g.fillRect(25+x,665,2,8);g.restore();
 let has=a.dx!=null; $('pinbar16').hidden=!has||a.sea;
 if(a.sea){
  let q=a.spot,can=q&&q.port!=null&&(!P.voy?q.port!==P.life.port:q.port!==P.voy.to);
  $('boarding16').innerHTML=can?'<button class="primary" onclick="embark9('+q.port+')">Sail to '+esc(q.name)+'</button>':P.voy?.arrived?'<button class="primary" onclick="landShip9()">Disembark</button>':'';
  $('readMap11').textContent=(q?q.name+' · '+km16(dist(origin,q))+' on the atlas. ':P.voy?'Heading to '+ports9[P.voy.to].name+'. ':'At '+ports9[P.life.port].name+' Harbor. ')+'Choose an island or harbor to set a course.';
  $('scale16').textContent='Sea chart';return
 }
 $('boarding16').innerHTML=['farm','hamlet'].includes(a.spot?.kind)?'<p>'+crops17[a.spot.crop][0]+' · '+a.spot.description+'<br>Gather in the rows. Deliver 2 '+stuff9[crops17[a.spot.crop][2]][0]+' at the north stand, 06:00–19:00. The south lanterns start a scenic view.</p>':a.spot?.kind==='island'&&dist(origin,a.spot)>5?'<button onclick="nearestPort16()">Track nearest harbor</button>':'';
 $('readMap11').textContent=has?(a.label||'Map point')+' · '+km16(dist(P,target))+' away · '+Math.round(a.dx)+', '+Math.round(a.dz)+(a.spot?.ward?' · Stand in the courtyard and interact for an aerial view.':a.spot?.kind==='island'?' · Sail here from any capital harbor.':''):'Tap a place or point to save a pin or track it. Drag to pan, pinch or scroll to zoom.';
 $('scale16').textContent=a.fog&&k<.36?'Zoom in for exploration':(k<.105?'World':k<.36?'Region':k<2?'Local':'Street')+' · '+(k*12).toFixed(1)+'×';
 $('route16').innerHTML=waypoint?'<button onclick="focus11(waypoint.x,waypoint.z,1)">Tracking '+esc(waypoint.name)+'</button> <button onclick="waypoint=P.road.pin=null;save(true);paintAtlas11()">Stop tracking</button>':''
}
function compass16(g){
 g.save();g.translate(1041,72);g.strokeStyle='#f4da9a';g.lineWidth=1;
 g.beginPath();g.arc(0,0,28,0,TAU);g.fillStyle='#09263a90';g.fill();g.stroke();
 g.font='bold 17px Georgia';g.fillStyle='#fce7b3';g.fillText('N',0,-48);
 for(let i=0;i<8;i++){
  for(let s of [-1,1]){g.fillStyle=s===1?'#b79356':'#ffebbb';g.beginPath();g.moveTo(0,0);g.lineTo(s*(i%2?3:6),-5);g.lineTo(0,i%2?-21:-37);g.fill()}
  g.rotate(PI/4)
 }
 g.restore()
}

function nearestPort16(){
 let p=catalog11().filter(q=>q.kind==='port').sort((b,c)=>dist(P,b)-dist(P,c))[0];
 if(p)guide10(p)
}
