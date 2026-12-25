function atEast191(a){return nearCourt192(a)||a.court19&&a.civil===8&&a.rank19<3&&guest191()}
function address191(){
 if(inKeep191())return roomName191(P.x-480,P.z+328,floor191())+' · '+(floor191()===0?'G':floor191()<0?'B'+(-floor191()):'L'+floor191());
 let a=lotAt191();if(a)return a.label+' · '+(Math.round(P.lift191/3.6)+1)+'F';
 if(P.z<-189&&P.lift191>0)return 'Lionspire · Wall walk';
 return ward191(P.x,P.z).name+' · Solcourt'
}
function plotMap191(g,s,ox,oz){
 let X=x=>ox+x*s,Z=z=>oz+z*s;
 g.fillStyle='#1c5267';g.fillRect(X(327),Z(-404),18*s,911*s);
 function line(x,z,U,V,w,c){g.beginPath();g.moveTo(X(x),Z(z));g.lineTo(X(U),Z(V));g.strokeStyle=c;g.lineWidth=Math.max(.8,w*s);g.stroke()}
 for(let a of paved191)line(a.x,a.z,a.X,a.Z,a.w,a.rank>1?'#dbb47c':'#90886b');
 for(let a of lots191){
  g.fillStyle=a.w>15?'#e1ae75':'#918574';g.fillRect(X(a.x-a.rx),Z(a.z-a.rz),a.rx*2*s,a.rz*2*s)
 }
 for(let p of walls191)line(480+p.u,p.z,480+p.U,p.Z,3.6,'#f5dda3');
 g.fillStyle='#cc8a60';g.fillRect(X(448),Z(-348),64*s,40*s)
}
function mini191(g){g.save();plotMap191(g,1.25,80-P.x*1.25,80-P.z*1.25);g.restore()}
function prompt191(){if(P.road.trip||riding10()||yardHere10())return near10();let cargo=near11();if(cargo)return cargo;
 let nearest=actors.filter(a=>a.kind==='npc'&&!a.away&&a.dead<=0&&sameRoom15(a)&&dist(a,P)<2.25&&clearLine(a,P)).sort((a,b)=>dist(a,P)-dist(b,P))[0];
 if(nearest)return nearest;
 let a=lotAt191();
 if(a||inKeep191()||stones191.some(([u,z,k])=>k==='stall'&&Math.hypot(P.x-480-u,P.z-z)<3.9))
 return {x:P.x,z:P.z,label:a?a.label+' · Services':inKeep191()?'Lionspire · Room & floor plan':'Browse the stalls',action9:()=>openPanel('shop191')};
 return near10()
}
function path191(a,b){
 const key=a.coach+'/'+b.coach;
 if(routes12.has(key))return routes12.get(key);
 let q=a.coach>b.coach?path191(b,a).slice().reverse():[{x:a.x,z:a.z}];
 if(a.coach<b.coach){
  if(a.coach<10){
   if(a.z!==68)q.push({x:a.x,z:68});
   q.push({x:480,z:68})
  }
  if(b.coach===11)for(let z of [55,20,-48,-81,-183])q.push({x:480+axis191(z),z})
 }
 routes12.set(key,q);return q
}
let tab191='city',page191=0;
function book191(tab,f){
 tab191=tab;page191=f??(city191()&&inKeep191()?floor191():0);openPanel('sol191')
}
const targets191=[...wards191,...halls191.map(a=>a.entry),{x:480,z:-303,name:'Keep entrance'},...rings191.map(([p],i)=>({x:444,z:p[1]-3.3,name:['Outer','Garden','Keep'][i]+' rampart stair'})),...lots191.filter(a=>a.w>=18&&a.z>-160).map(a=>a.entry)];
function seek191(i){
 let t=targets191[i];if(!t)return;
 streetGuide191(t)
}
function planSVG191(){
 const court=tab191==='court',zoom=court?'354 -417 252 238':'278 -438 410 956';
 const path=(a,b,w,c)=>'<path d="M'+a.join(' ')+' L'+b.join(' ')+'" stroke="'+c+'" stroke-width="'+w+'"/>';
 const circle=(x,z,r,c)=>'<circle cx="'+x+'" cy="'+z+'" r="'+r+'" fill="'+c+'"/>';
 let out='<svg viewBox="'+zoom+'" class="sheet191"><rect x="278" y="-438" width="410" height="956" fill="#233c36"/>';
 for(let z of steps191)out+=path([288,z],[672,z],2,'#4c6755');
 out+=path([336,-410],[336,511],18,'#27788e');
 for(let a of paved191)out+=path([a.x,a.z],[a.X,a.Z],a.w,a.rank===3?'#e7c384':'#807662');
 for(let a of lots191)out+='<rect x="'+(a.x-a.rx)+'" y="'+(a.z-a.rz)+'" width="'+2*a.rx+'" height="'+2*a.rz+'" fill="'+(a.w>15?'#cd985d':'#b2a486')+'"><title>'+a.label+'</title></rect>';
 for(let p of walls191)out+=path([480+p.u,p.z],[480+p.U,p.Z],3.55,'#e6d4aa');
 for(let p of spires191)out+=circle(480+p.u,p.z,5.8,'#d59d62');
 for(let [j,[p]] of rings191.entries()){
  let w=[91,74,47][j];out+=path([480-w,p[1]+7],[480+w,p[1]+7],8,'#34859a')
 }
 out+=path([480,-188],[480,-321],8,'#bb9564')+'<rect x="448" y="-348" width="64" height="40" fill="#995838" stroke="#ffe6ad"/>';
 for(let [i,t] of targets191.entries()){
  if(court?(i<18||i>31):i>=18||i===10)continue;
  let r=court?5.5:14;
  out+='<g onclick="seek191('+i+')" style="cursor:pointer"><title>'+t.name+'</title>'+circle(t.x,t.z,r,'#102428')+'<text x="'+t.x+'" y="'+(t.z+r*.37)+'" text-anchor="middle" font-size="'+r+'" fill="#ffdc91">'+(i+1)+'</text></g>'
 }
 if(city191())out+=circle(P.x,P.z,court?3.4:7,'white')+circle(P.x,P.z,court?1.8:4,'#03b7b0');
 return out+'</svg>'
}
function floorPlan191(){
 let f=page191;
 let out='<div class="bar9">'+floorTitles191.map((name,i)=>'<button title="'+name+'" class="'+(f===i-4?'primary':'')+'" onclick="book191(\'inside\','+(i-4)+')">'+(i<4?'B'+(4-i):i===4?'G':i===11?'Roof':i-4)+'</button>').join('')+'</div>';
 out+='<h3>'+floorTitles191[f+4]+'</h3><svg class="sheet191" viewBox="-34 -22 68 44"><rect x="-32" y="-20" width="64" height="40" stroke="#dbca97" stroke-width=".26" fill="#314743"/>';
 if(f!==7)for(let s of [-1,1])for(let u of [13,27])for(let z of [-15.5,-6.5,6.5,15.5]){
  let x=u*s;
  out+='<rect x="'+(x-4.9)+'" y="'+(z-4.38)+'" width="9.8" height="8.76" stroke="#b79463" stroke-width=".18" fill="#675241"/><text x="'+x+'" y="'+z+'" text-anchor="middle" fill="#ffefc2" font-size="1.42">'+(u===13?'A':'B')+(s>0?'E':'W')+'</text>'
 }
 out+='<path d="M0 19V-19" stroke="#b36654" stroke-width="2.8"/><path d="M3.5 6V-6" stroke="#e8bc72" stroke-width="3"/><text x="3.5" y="1" text-anchor="middle" font-size="3">↑</text>';
 if(city191()&&inKeep191()&&floor191()===f)out+='<circle cx="'+(P.x-480)+'" cy="'+(P.z+328)+'" r=".91" fill="cyan"/>';
 out+='</svg>';
 if(f<7)out+='<div class="bar9">'+wings191[f+4].map((a,i)=>'<span><b>'+['AW','BW','AE','BE'][i]+'</b> · '+a+'</span>').join('')+'</div>';
 return out+'<p>North is up. Cross the red gallery to the gold stair. Walk north to climb, south to descend. Use the carpet beside the stair to reach the next flight. Each wing has four chambers from north to south.</p>'
}
function planner191(){
 let y=yardHere10(),inside=tab191==='inside',court=tab191==='court',pick=tab191==='places';
 let out='<div class="bar9">'+[['city','Districts'],['court','Castle'],['inside','Floors'],['places','Services']].map(([k,label])=>'<button class="'+(tab191===k?'primary':'')+'" onclick="book191(\''+k+'\')">'+label+'</button>').join('')+'</div>';
 if(inside)return out+floorPlan191();
 let stop=y&&continentYard14(y.coach)===0;
 out+='<div class="where9"><small>AURELIA · '+clock8()+' · '+Math.floor(P.gold)+' GOLD</small><h3>'+(city191()?address191():'East of Old Solcourt')+'</h3>';
 if(court)out+='<p>Cross the three bridges heading north. Each wall has a stair west of its gate on the courtyard side. The royal family visits the Hall of the Sun from 15:00 to 17:45.</p>';
 else if(pick)out+='<p>Enter a building and press E at the counter. Chat with staff at close range. The original guilds, evening salons and household suites are in Old Solcourt.</p>';
 else out+='<p>Take the east road over the middle bridge to the Grand Exchange. Follow the gold avenue north to Lionspire. Select a numbered destination to set your compass.</p>';
 if(stop)for(let q of [10,11,4]){if(q!==y.coach)out+='<button onclick="board10('+q+',false)" '+(P.gold<4?'disabled':'')+'>Cart to '+yards10[q].town+' · 4 gold</button>'}
 else out+='<button onclick="guide10(nearestYard10())">Track nearest coach stop</button>';
 out+=' <button onclick="openPanel(\'map\')">World atlas</button></div>';
 if(pick)out+='<div class="bar9"><button onclick="guide10(buildingPin191())">Track nearest inn</button><button onclick="guide10(yards10[10])">Exchange stalls</button><button onclick="selectSheet19(8)">Old Solcourt</button>'+(lots191[P.deed191]?'<button onclick="guide10(lots191[P.deed191].entry)">My town house</button>':'')+'</div>';
 return out+'<div class="folio191">'+planSVG191()+'<div>'+targets191.map((q,i)=>{
  if(pick?i<32:court?i<18||i>31:i>=18)return '';
  return '<button onclick="seek191('+i+')"><b>'+(i+1)+' · '+q.name+'</b><small>'+(q.description||Math.round(dist(P,q))+' m')+'</small></button>'
 }).join('')+'</div></div>'
}
function buildingPin191(){return lots191.filter(a=>/inn/i.test(a.label)).sort((a,b)=>dist(a,P)-dist(b,P))[0].entry}
function service191(){
 if(!city191())return null;
 if(inKeep191())return {keep:true};
 let a=lotAt191();if(a)return a;
 if(stones191.some(([u,z,k])=>k==='stall'&&Math.hypot(P.x-480-u,P.z-z)<3.9))return {stall:true,label:'Market stalls'};
 return null
}
function offers191(a){
 let rows=tariff191(a);
 for(let r of rows){
  let [label,cost,k,n]=r;
  if(!k||!stuff9[k]||a.keep)continue;
  r[1]=(n<0?-1:1)*quote11(k,n<0,4)
 }
 return rows
}
function tariff191(a){
 if(!a)return [];
 let own=a.i===P.deed191,inn=/inn/i.test(a.label);
 if(a.keep)return floor191()===-4&&P.x>502&&P.z<-339&&!P.seal191?[['Recover the seal',0,'gem',2]]:[];
 if(own||inn)return [['Sleep until morning',own?0:6]];
 if(['Residence','Townhouse'].includes(a.label))return P.deed191<0?[['Purchase this home',160]]:[];
 if(a.label==='Adventurers’ Guild')return [['Guild contracts',0]];
 if(P.time<7||P.time>=20)return [];
 return a.stall?[['Buy wheat',5,'grain',1],['Sell woven cloth',-12,'cloth',-1],['Buy tonic',14,'tonics',1]]:
 /Smith|Armory|Goldsmith/.test(a.label)?[['Buy ore',10,'ore',1],['Deliver steel',-21,'steel',-1]]:
 /Weaver|Silk|Cloth/.test(a.label)?[['Buy flax',5,'flax',1],['Sell fabric',-12,'cloth',-1]]:
 /Baker|Grain|Produce|granary/.test(a.label)?[['Buy wheat',5,'grain',1],['Deliver honey',-7,'honey',-1]]:
 /Apothecary/.test(a.label)?[['Buy tonic',14,'tonics',1],['Sell herbs',-3,'herb',-1]]:[]
}
function shop191(){
 let a=service191();if(!a)return '<p>Walk up to the counter.</p>';
 let o=offers191(a);
 return '<div class="where9"><small>'+P.gold+' GOLD · '+clock8()+'</small><h3>'+address191()+'</h3><p>'+(a.keep?(P.seal191?'The ancestral seal is safe.':'Find the seal in the far northeast chamber on B4.'):'Shops trade from 07:00 to 20:00. Inns offer a bed at any hour.')+'</p></div>'+
 o.map(([label,price,key,n],i)=>'<button onclick="deal191('+i+')" '+(P.gold<price||n<0&&!qty9(key)||n>0&&!a.keep&&stuff9[key]&&!stock11(4,key)?'disabled':'')+'>'+label+(price?' · '+Math.abs(price)+' gold':'')+'</button>').join('')+
 '<button onclick="book191(\''+(a.keep?'inside':'places')+'\')">'+(a.keep?'Floor plan':'Find services')+'</button>'
}
function deal191(i){
 let a=service191(),o=offers191(a)[i];if(!o||modal!=='shop191')return;
 let [label,price,k,n]=o;
 if(P.gold<price||n<0&&!qty9(k))return;
 if(!a.keep&&k&&stuff9[k]){
  if(n>0&&!stock11(4,k))return;
  stockChange11(4,k,-n);train9('Commerce')
 }
 if(label==='Guild contracts')return openPanel('hall');
 P.gold-=price;
 if(k)give9(k,n);
 if(a.keep){P.seal191=1;P.journey.rep[4]=Math.min(100,P.journey.rep[4]+4)}
 if(label==='Purchase this home')P.deed191=a.i;
 if(label==='Sleep until morning')return rest();
 save(true);renderPanel();notify(label+' · Complete')
}
// The district picker uses short intermediate waypoints on the avenue.
// A free pin or another journey immediately supersedes this guided walk.
let turns191=[],next191=null;
function streetGuide191(target){
 turns191=[];next191=null;
 if(!land9()||P.road.trip||arena||P.lift191||P.room||!bank191(target.x,target.z)||P.z<-190||P.x>660||P.x< -150||P.z>518||P.z< -150&&P.x<288)return guide10(target);
 let row=z=>rows191.reduce((b,n)=>Math.abs(z-n)<Math.abs(z-b)?n:b);
 let start=P.x<346?68:row(P.z),end=target.z<-185?target.z:row(target.z);
 let add=(x,z,name)=>turns191.push({x,z,name});
 if(P.x<346)add(356,68,'Rivergate bridge');
 if(P.z>-149||Math.abs(P.x-480)>14){
  if(P.x>=346&&Math.abs(P.x-axis191(P.z)-480)>14)add(P.x,start,'Cross street');
  add(480+axis191(start),start,'Royal Avenue')
 }else start=P.z;
 for(let z of (start>end?[330,257,226,156,124,55,20,-48,-81]:[-81,-48,20,55,124,156,226,257,330]))
  if((z-start)*(z-end)<0)add(480+axis191(z),z,'Royal Avenue');
 if(end<-185){
  for(let [i,[p]] of rings191.entries())if(end<p[1]&&!(i===2&&Math.abs(target.x-480)>46))add(480,p[1]-2,['Outer gate','Garden gate','Keep gate'][i])
 }else add(480+axis191(end),end,'Turn for '+target.name);
 turns191.push(target);
 turns191=turns191.filter((a,i,A)=>i===A.length-1||dist(a,A[i+1])>5);
 while(turns191.length>1&&dist(P,turns191[0])<5)turns191.shift();
 guide10(turns191.shift());next191=waypoint
}
function direction191(){
 if(!next191||next191!==waypoint||!turns191.length||dist(P,next191)>4.2)return;
 const q=turns191.shift();
 waypoint=next191={x:q.x,z:q.z,name:q.name};P.road.pin={...waypoint};
 notify('Next · '+q.name)
}
