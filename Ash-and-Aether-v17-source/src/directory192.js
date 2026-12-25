// A shared projection for the compass inset and atlas. Streets use the same
// vertices as the walkable surfaces, including directional house frontages.
function map192(g,s,ox,oz,q){
 g.save();g.translate(ox,oz);g.scale(s,s);
 function stroke(points,c,w,close=false){
  g.beginPath();for(let [x,z] of points)g.lineTo(x,z);
  if(close)g.closePath();g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 if(q.major)stroke(q.approach.map(p=>[p.x,p.z]),'#d7a35d',3.5);
 g.translate(q.x,q.z);
 g.fillStyle='rgba(17,42,42,.62)';g.fillRect(-q.r,-q.r,2*q.r,2*q.r);
 for(let l of q.lanes)stroke([[l.x,l.z],[l.X,l.Z]],l.kind===1?'#9c8c70':'#dab574',l.w*.63);
 if(q.major){
  g.save();g.translate(q.cx-q.x,q.cz-q.z);
  for(let r of q.rings)stroke(r,'#eac480',3.9,true);
  stroke([[0,96],[0,18]],'#e7d399',6.1);
  g.fillStyle='#ba6f53';g.fillRect(-32,-20,64,40);
  g.fillStyle='#ffde8c';
  for(let t of q.towers){g.beginPath();g.arc(t.u,t.z,5,0,TAU);g.fill()}
  g.restore()
 }
 if(s>.76)for(let a of q.houses){
  g.save();g.translate(a.x-q.x,a.z-q.z);g.rotate(-Math.atan2(a.side,a.face));
  g.fillStyle=/Inn|Merchant|Smith|Apothecary/.test(a.label)?'#7ad8c3':'#bca078';g.fillRect(-a.w/2,-a.d/2,a.w,a.d);
  g.fillStyle='#fff0c4';g.fillRect(-1.2,a.d/2-1,2.4,1.5);g.restore()
 }
 g.restore()
}
function address192(){
 let q=region192(),a=house192();
 if(inSeat192(q))return q.floorNames[Math.round(P.lift191/5)-q.bottom]+' · '+q.name;
 if(a)return a.label+' · '+q.name;
 return q.major?district192(q)+' · '+q.name:q.name+' · '+q.industry
}
function hint192(){
 if(climbing192){$('combat').textContent=climbing192.h>1.46?'CLIMBING':'VAULTING';return}
 if(!land9()||modal||near||P.room||P.road.trip||riding10()||vy||P.lift191||P.walk19)return;
 let ray=aim192();if(!ray)return;
 let h=ray.c.top192-py;if(h>1.88*physique(P,true).s+.66)return;
 $('prompt').classList.remove('hidden');$('prompt').textContent='[Space] '+(h>1.46?'Climb over':'Vault')
}
function prompt192(){
 if(P.road.trip||riding10()||yardHere10())return near10();
 let q=region192(),a=house192();
 let closest=actors.filter(b=>b.kind==='npc'&&!b.away&&b.dead<=0&&b.task!=='Sleeping'&&sameRoom15(b)&&dist(b,P)<2.19&&clearLine(b,P)).sort((a,b)=>dist(P,a)-dist(P,b))[0];
 if(closest)return closest;
 if(a||inSeat192(q)||q.kind==='camp'&&dist(q,P)<5.1)return {x:P.x,z:P.z,label:a?a.label+' · Services':q.kind==='camp'?'Campfire':q.palace+' · Floor guide',action9:()=>openPanel('local192')};
 return near10()
}
let selected192=-1,category192=0;
function choose192(i,n=0){selected192=i;category192=n;openPanel(i===4?'sol191':'nine192')}
function view192(i){
 let q=sites192[i];resetAtlas11();setView16(q.x,q.z,q.major?1.34:3.1);openPanel('map')
}
function track192(i,j){
 let q=sites192[i];
 guide10(j===-1?q.stop:j===-2?{x:q.cx,z:q.cz+24,name:q.palace}:j===-3?{x:q.x,z:q.z+2,name:q.name}:j===-4?yards10[q.k.i]:j>=100?plots192[j-100].entry:q.districts[j])
}
function badge192(q){
 let out='<svg class="seal192" viewBox="-245 -245 490 490" role="img" aria-label="'+q.name+' street plan, north up">';
 let d=q.lanes.map(a=>'M'+a.x+' '+a.z+'L'+a.X+' '+a.Z).join('');
 out+='<path d="'+d+'" fill="none" stroke="#8b9f91" stroke-width="4"/><g transform="translate('+(q.cx-q.x)+' '+(q.cz-q.z)+')">';
 for(let r of q.rings)out+='<polygon points="'+r.join(' ')+'" fill="#234541" stroke="#e8c584" stroke-width="5"/>';
 out+='<rect x="-32" y="-20" width="64" height="40" fill="#cb7960"/><path d="M0 20V96" stroke="#fbe4ad" stroke-width="7"/></g>';
 for(let [n,p] of q.districts.entries())out+='<g transform="translate('+(p.x-q.x)+' '+(p.z-q.z)+')"><circle r="17" fill="#193139" stroke="#e0bb7b" stroke-width="2"/><text y="8" text-anchor="middle" font-size="24" fill="#ffe4aa">'+(n+1)+'</text></g>';
 if(region192()===q)out+='<circle cx="'+(P.x-q.x)+'" cy="'+(P.z-q.z)+'" r="9" fill="#56f6dd" stroke="white" stroke-width="3"/>';
 return out+'</svg>'
}
function directory192(){
 let here=region192(),i=selected192<0?(here?.k.i??capital9(P.x,P.z).i):selected192;
 if(i===4)i=3;
 const q=cities192[i],a=yardHere10(),same=continentAt14(P.x,P.z)===continentOfKingdom14(i);
 let out='<div class="bar9 nav192">'+realms9.map(k=>'<button class="'+(k.i===i?'primary':'')+'" onclick="choose192('+k.i+')">'+k.city+'</button>').join('')+'</div>';
 if(here)out+='<button class="primary" onclick="openPanel(\'local192\')">Here · '+address192()+'</button>';
 let regional=sites192.filter(t=>!t.major&&t.k.i===i);
 out+='<div class="plan192">'+badge192(q)+'<div><small>'+continents14[continentOfKingdom14(i)].name+' / '+q.k.name+'</small><h3>'+q.palace+'</h3><p>'+q.k.style+' · '+q.houses.length+' buildings · '+q.towers.length+' towers<br>'+q.bottom*-1+' underground levels · '+q.top+' interior floors and rooftop</p>';
 out+='<div class="bar9"><button onclick="view192('+q.id+')">Atlas</button><button onclick="track192('+q.id+',-2)">Track palace</button>';
 if(same&&a&&a!==q.stop)out+='<button class="primary" onclick="board10('+q.stop.coach+',false)">Coach · 4 gold</button>';
 else if(same&&!a)out+='<button onclick="guide10(nearestYard10())">Nearest stables</button>';
 if(!same)out+='<button onclick="openPanel(\'explore9\')">Overseas · Ports</button>';
 out+='</div></div></div><div class="bar9 nav192">'+['Districts','Inside the castle','Inns & trade','Countryside'].map((k,n)=>'<button class="'+(category192===n?'primary':'')+'" onclick="choose192('+i+','+n+')">'+k+'</button>').join('')+'</div>';
 if(!category192)out+='<div class="grid192">'+q.districts.map((p,n)=>'<button onclick="track192('+q.id+','+n+')">'+(n+1)+' · '+p.name+'</button>').join('')+'</div><p>Choose a district to set a compass marker. Coaches stop at the south gate. Approach a low wall or fence on foot and press Space to climb across.</p>';
 if(category192===1)out+=floorGuide192(q);
 if(category192===2){
  let list=['Inn','Merchant','Smithy','Apothecary',q.landmark,'Residence','Baker','Weavers’ hall'];
  out+='<p>Pick a service to mark the closest matching entrance. Walk inside and press E. Shops open 07:00–20:00.</p><div class="grid192">';
  for(let label of list){
   let p=q.houses.filter(a=>a.label===label).sort((a,b)=>dist(P,a)-dist(P,b))[0];if(!p)continue;
   out+='<button onclick="track192('+q.id+','+(p.i+100)+')">'+label+' · '+km16(dist(P,p))+'</button>'
  }
  out+='</div><button onclick="track192('+q.id+',-4)">Old city stables · guilds and workshops</button>'
 }
 if(category192===3)out+=country192(i);
 return out
}
function country192(i){
 let out='<div class="bar9">'+realms9.map(k=>'<button class="'+(i===k.i?'primary':'')+'" onclick="countryPage192('+k.i+')">'+roots192[k.i]+'</button>').join('')+'</div>';
 for(let type of class192){
  let group=sites192.filter(a=>a.kind===type&&a.k.i===i);
  out+='<details class="fold182"><summary>'+type.toUpperCase()+' · '+group.length+'</summary><div class="grid192">'+group.map(q=>'<button onclick="track192('+q.id+',-3)">'+q.name+' · '+km16(dist(P,q))+'<br><small>'+q.industry+'</small></button>').join('')+'</div></details>'
 }
 return out
}
function countryPage192(i){$('body').innerHTML='<button onclick="openPanel(\'nine192\')">Back to capitals</button><h3>'+realms9[i].name+'</h3>'+country192(i)}
function inspectFloor192(id,f){
 let q=sites192[id];if(!q?.major||!Number.isInteger(f)||f<q.bottom||f>q.top)return;
 $('planFloor192').innerHTML='<h3>'+q.floorNames[f-q.bottom]+'</h3>'+interiorPlan192(q,f)
}
function floorGuide192(q){
 let f=inSeat192(q)?clamp(Math.round(P.lift191/5),q.bottom,q.top):0;
 let out='<p>Enter from the south. The stairs just east of the red carpet go north to ascend and south to descend. Use the carpet to return for another flight. Each gate has a rampart stair to its west.</p><div id="planFloor192"><h3>'+q.floorNames[f-q.bottom]+'</h3>'+interiorPlan192(q,f)+'</div><div class="grid192">';
 for(let i=q.top;i>=q.bottom;i--)out+='<button onclick="inspectFloor192('+q.id+','+i+')">'+(inSeat192(q)&&Math.round(P.lift191/5)===i?'◆ ':'')+(i<0?'B'+(-i):i||'G')+' · '+q.floorNames[i-q.bottom]+'</button>';
 return out+'</div><p>Royal audience 15:00–17:45 · Look in the southeast chamber of the deepest floor for a royal seal.</p>'
}
function offers192(){
 let q=region192(),a=house192();
 if(!q)return [];
 if(inSeat192(q)){
  if(Math.round(P.lift191/5)===q.bottom&&P.x-q.cx>22&&P.z-q.cz>11&&!(P.seals192&1<<q.k.i))return [['Recover royal seal',0,'gem',2]];
  return []
 }
 if(q.kind==='camp'&&dist(q,P)<5.1)return [['Sleep until morning',0]];
 if(!a)return [];
 if(a.i===P.deed192||a.label==='Inn')return [['Sleep until morning',a.i===P.deed192?0:6]];
 if(a.label==='Residence'||a.label==='Townhouse')return P.deed192<0?[['Purchase this home',160]]:[];
 if(a.label===q.landmark)return [['Guild contracts',0]];
 if(P.time<7||P.time>=20)return [];
 let [local,need]=orders11[q.k.i],list=a.label==='Merchant'||a.label===q.industry?[['Buy '+local,0,local,1],['Deliver '+need,0,need,-1]]:tariff191({label:a.label,i:-222});
 for(let r of list)if(stuff9[r[2]])r[1]=Math.sign(r[3])*quote11(r[2],r[3]<0,q.k.i);
 return list
}
function services192(){
 let q=region192();if(!q)return '';
 let out='<small>'+q.k.name+' / '+P.gold+' gold</small><h3>'+address192()+'</h3>';
 let rows=offers192();
 for(let [i,[label,price,k,n]] of rows.entries()){
  let off=price>P.gold||n<0&&qty9(k)<1||price>0&&n>0&&stuff9[k]&&!stock11(q.k.i,k);
  out+='<button '+(off?'disabled':'')+' onclick="deal192('+i+')">'+label+(price?' · '+(price<0?'+':'−')+Math.abs(price)+' gold':'')+'</button>'
 }
 if(inSeat192(q))out+=floorGuide192(q);
 else if(!rows.length)out+='<p>Step into a shop during business hours (07:00–20:00), a vacant residence or an inn. Camps offer free rest beside the fire.</p>';
 return out+'<div class="bar9"><button onclick="view192('+q.id+')">Local map</button><button onclick="choose192('+q.k.i+',2)">Find services</button><button onclick="countryPage192('+q.k.i+')">Countryside</button></div>'
}
function deal192(index){
 let q=region192(),row=offers192()[index];if(modal!=='local192'||!q||!row)return;
 let [label,price,k,n]=row,i=q.k.i;
 if(P.gold<price||n<0&&qty9(k)<1)return;
 if(label==='Guild contracts')return openPanel('hall');
 if(label==='Recover royal seal'){P.seals192|=1<<i;rep11(i,4)}
 else if(label==='Purchase this home')P.deed192=house192().i;
 else if(k&&stuff9[k]){
  if(n>0&&!stock11(i,k))return;
  stockChange11(i,k,-n);train9('Commerce')
 }
 P.gold-=price;if(k)give9(k,n);
 if(label==='Sleep until morning')return rest();
 save(true);renderPanel();notify(label+' · Complete')
}
