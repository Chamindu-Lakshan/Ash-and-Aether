// V14 geography. The central campaign remains at its original coordinates.
// Stable IDs are independent of geography, so town inventories and relationships survive relocation.
const continents14=[
 {name:'Asterfall',title:'The Crownlands',x:-155,z:40,kingdoms:[3,4],climate:'Temperate & desert'},
 {name:'Nivara',title:'The Northern Reach',x:0,z:-2880,kingdoms:[0,1,2],climate:'Boreal forest & alpine'},
 {name:'Elarion',title:'The Sylvan Continent',x:3080,z:240,kingdoms:[5,8],climate:'Subtropical & rainforest'},
 {name:'Kharad',title:'The Southern Isles',x:-240,z:2880,kingdoms:[6,7],climate:'Coastal & volcanic highlands'}
];
const landShift14=[[0,-2400],[0,-2400],[0,-2400],[0,0],[0,0],[2600,0],[0,2400],[0,2400],[2600,0]];
function continentOfKingdom14(i){return continents14.findIndex(c=>c.kingdoms.includes(i));}
function continentYard14(i){if(i>=12)return continentOfKingdom14(yards10[i]?.king192);return i>=9?0:continentOfKingdom14(i)}
function local14(x,z,i=continentAt14(x,z)){let k=continents14[i].kingdoms[0],s=landShift14[k];return [x-s[0],z-s[1]]}
function regionOffset14(i){return landShift14[i]}
function seaLane14(i,j){return i!==j&&!!ports9[i]&&!!ports9[j]}
const seaRoutes14=[[4,1],[1,5],[5,7],[7,4],[3,6],[2,8]];
const localRoutes14=[[9,4],[3,4],[0,1],[1,2],[5,8],[6,7]];
const seaExtent14=4800, seaScale14=.4;
function nextLandRoute14(from,seed){let choices=yards10.filter(q=>q.coach<12&&q.coach!==from&&continentYard14(q.coach)===continentYard14(from));return choices[Math.abs(seed)%choices.length].coach}
function seaTrade14(dt){
 if(!land9()&&!P.voy&&P.ex!=='port')return;
 let list=P.profile.seaTrade14;
 if(!list.length)for(let [i,[from,to]] of seaRoutes14.entries())list.push({from,to,progress:i*.12,deliveries:0});
 for(let t of list){
 let d=dist(ports9[t.from],ports9[t.to]);t.progress+=dt*seasonSpeed12()*14/Math.max(80,d);
 if(t.progress>=1){
  let item=orders11[t.to][1],origin=orders11[t.from][1];stockChange11(t.to,origin,8);stockChange11(t.from,item,2);
  t.deliveries++;[t.from,t.to]=[t.to,t.from];t.progress-=1;
 }
 }
}
function seaPanel14(){
 return '<div class="where9"><h3>Continental shipping network</h3><p>Merchants transport regional cargo between ports. Delivered goods change local market stock. Sea lanes connect the four continents; land coaches stay on local roads.</p></div>'+P.profile.seaTrade14.map(t=>'<div class="row9"><div><strong>'+ports9[t.from].name+' → '+ports9[t.to].name+'</strong><p>'+stuff9[orders11[t.from][1]][0]+' · '+t.deliveries+' deliveries</p></div><span>'+Math.floor(t.progress*100)+'%</span></div>').join('')
}
function continentPanel14(){
 return '<div class="continental14">'+continents14.map((c,i)=>'<section><small>'+c.title+'</small><h3>'+c.name+'</h3><p>'+c.climate+'</p><p>'+c.kingdoms.map(k=>realms9[k].name+' · '+realms9[k].city).join(' / ')+'</p><button onclick="openPanel(\'map\');region16('+i+')">View region</button> <button onclick="loc9='+c.kingdoms[0]+';openPanel(\'kingdom9\');loc9='+c.kingdoms[0]+';renderPanel()">Kingdoms</button></section>').join('')+'</div>'
}
function portRoute14(i){if(!land9()||arena)return notify('Return to the surface first.');let k=capital9(P.x,P.z).i;if(continentOfKingdom14(k)===continentOfKingdom14(i))return route9(i);
 return guide10({name:realms9[k].city+' · Harbor for '+realms9[i].city,x:realms9[k].x+6,z:realms9[k].z+9})}
function migrate14(s){
 if(s.profile?.world14===true)return s;
 const old=realms9.map((k,i)=>({x:k.x-landShift14[i][0],z:k.z-landShift14[i][1],i}));
 function translate(p){if(!p||![p.x,p.z].every(Number.isFinite))return;let b=old.find(k=>Math.abs(p.x-k.x)<85&&Math.abs(p.z-k.z)<82||Math.abs(p.x-k.x-116)<40&&Math.abs(p.z-k.z-9)<40);if(b){let [dx,dz]=landShift14[b.i];p.x+=dx;p.z+=dz}}
 if(!s.ex&&!s.room&&!s.vault&&s.realm==='surface'){
 if(s.road?.trip){let t=s.road.trip;if(yards10[t.from]&&yards10[t.to]&&continentYard14(t.from)!==continentYard14(t.to)){s.x=yards10[t.from].x;s.z=yards10[t.from].z;s.road.trip=null}else {translate(s);if(t.from!==9&&t.to!==9&&continentYard14(t.from)>0){s.x=yards10[t.from].x;s.z=yards10[t.from].z;t.idx=1}}}
 else translate(s)
 }
 if(s.road?.pin&&typeof s.road.pin==='object')translate(s.road.pin);
 for(let p of s.journey?.marks||[])translate(p);
 if(s.journey?.convoys?.length)s.journey.convoys=[];
 if(s.voy&&s.ex&&['deck','cabin'].includes(s.ex)){
  let v=s.voy,k=clamp(s.life?.port??4,0,8),q=ports9[k];if(v.arrived&&ports9[v.to])q=ports9[v.to];v.x=q.x;v.z=q.z;v.auto=!v.arrived;
 }
 s.profile??={};s.profile.world14=true;return s
}
