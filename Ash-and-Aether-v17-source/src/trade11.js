// Each market has a staple and an import. Each guild pays once per local day.
const orders11=[
 ['wood','steel','Repair the Harthaven palisade'],['ore','bread','Supply the ice patrol'],
 ['flax','jar','Restock the lantern festival'],['clay','fish','Provision the oasis kitchens'],
 ['grain','wood','Brace the crown granaries'],['fish','cloth','Replace the harbor sails'],
 ['gem','strap','Bind the jewel cases'],['fish','board','Patch the Azurea piers'],['herb','tea','Send relief to Lotus Bend']
];
function rep11(i,v){let j=P.journey;j.rep[i]=clamp(j.rep[i]+v,0,100);emit11('rep',i)}
function stock11(i,k){
 let id=i+'/'+k,m=P.journey.markets[id]??={day:P.day,qty:k===orders11[i][0]?26:k===orders11[i][1]?4:12};
 if(P.day>m.day){
 let usual=k===orders11[i][0]?26:k===orders11[i][1]?5:12;
 m.qty=usual+Math.trunc((m.qty-usual)*.7**(P.day-m.day));m.day=P.day
 }
 return m.qty
}
function stockChange11(i,k,n){let q=stock11(i,k);P.journey.markets[i+'/'+k].qty=clamp(q+n,0,9999)}
function quote11(k,sell,i=here9()?.k.i??4){
 let n=stock11(i,k),[exported,wanted]=orders11[i],q=stuff9[k][1];
 let season=(date8().s===3&&['grain','wood','herb','bread'].includes(k))?1.17:1;
 let supply=clamp(1+(12-n)*.026,.69,1.46)*(k===exported?.86:k===wanted?1.23:1)*season;
 let trade=level9('Commerce')+rankTool10('Commerce')*2,discount=.008*trade+P.journey.rep[i]*.0006+(race11().home===i?.035:0);
 let mid=q*supply;let tariff=(i===race11().home?0:.06)*(1-P.journey.rep[i]/100);
 return sell?Math.max(1,Math.floor(mid*(.65+discount))):Math.max(2,Math.ceil(mid*(1.13+tariff-discount)))
}
function unitWeight182(k){return ['wood','steel','ore','board'].includes(k)?1.8:.3}
function mass11(){return Object.keys(stuff9).reduce((a,k)=>a+qty9(k)*unitWeight182(k),0)}
function capacity11(){return 120+P.stats.Power*5+(P.road.mounted&&P.journey.saddle===2?65:0)}
function tradeOK11(k,sell){
 if(!sell&&!stock11(here9().k.i,k)){result9('Sold out. Try tomorrow.');return false}
 return true
}
function market11List(){
 let i=here9().k.i;
 return Object.entries(stuff9).map(([k,[name]])=>{
 let q=stock11(i,k),buy=price9(k,false),sell=price9(k,true);
 return `<div class="row9" data-filter="${name.toLowerCase()}" data-have="${+!!qty9(k)}"><div><strong>${name} × ${qty9(k)}</strong><p>${q} on sale · ${orders11[i][0]===k?'local staple':orders11[i][1]===k?'in demand':'market goods'}</p></div><button ${!q||P.gold<buy?'disabled':''} onclick="deal9('${k}',false)">Buy ${buy}g</button><button ${!qty9(k)?'disabled':''} onclick="deal9('${k}',true)">Sell ${sell}g</button></div>`
 }).join('')
}
function market9(){
 if(!storefront9())return '<p>Visit a market to trade.</p>';
 let p=here9(),i=p.k.i;
 return `<div class="where9"><small>${p.name} · ${P.gold} GOLD · RESPECT ${P.journey.rep[i]}/100</small><h3>${stuff9[orders11[i][1]][0]} wanted</h3><p>Caravans replenish stocks. Winter raises food and timber prices. Trade and local standing reduce the spread.</p></div>${msg9()}${filters11('In my pack')}${market11List()}`
}
function commission11(i,desk=false){
 let [,k,name]=orders11[i],n=stuff9[k][1]<12?4:2,wage=36+Math.ceil(stuff9[k][1]*n*1.32),done=P.journey.tasks[i]===P.day;
 return `<div class="where9"><small>${realms9[i].name} · STANDING ${P.journey.rep[i]} / 100</small><h3>${name}</h3><p>${qty9(k)} / ${n} ${stuff9[k][0]} · ${wage} gold · 50 XP · +6 standing</p>${done?'Completed today':desk?`<button class="primary" onclick="deliver11()" ${qty9(k)<n?'disabled':''}>Hand in supplies</button>`:`<button onclick="route9(${i},'shop',0)">Adventurers’ Guild</button>`}</div>`
}
function deliver11(){
 let b=room9();if(b?.u!==0)return;
 let i=b.p.k.i,k=orders11[i][1],n=stuff9[k][1]<12?4:2;if(qty9(k)<n||P.journey.tasks[i]===P.day)return;
 P.journey.tasks[i]=P.day;give9(k,-n);stockChange11(i,k,n);P.gold+=36+Math.ceil(stuff9[k][1]*n*1.32);rep11(i,6);exp(50);result9('Royal delivery complete.')
}
function civil11(a,dt,d){
 if(d<2.7){a.task='Greeting';a.dir+=angleDiff(bearing(a,P),a.dir)*dt*4;return true}
 let p=places9[a.civil];if(!p)return false;
 if(!a.goal11||a.rethink11<worldTime){
 let enemy=queryRegion(a.x,a.z,11).find(o=>o.kind==='enemy'),job=(timetable11.find(e=>P.time<e.to)||timetable11[0]).name;
 let q=stock11(p.k.i,orders11[p.k.i][1]),t=Math.floor(worldTime/9)+Math.floor(a.phase*10);
 if(enemy){let r=bearing(enemy,a);a.goal11={name:'Seeking safety',x:a.x+6*Math.sin(r),z:a.z+6*Math.cos(r)}}
 else{
 if(job==='Working'&&q<6)job=a.role==='Merchant'?'Checking stores':'Seeking supplies';
 let target=job==='Resting'?0:job==='Meeting neighbors'?3:job==='Making deliveries'?6:job==='Visiting the market'||job==='Seeking supplies'?4:2;
 let x=mix(a.homeX,p.x,target*.094)+target*(hash(t,1)-.5),z=a.homeZ+target*(hash(t,2)-.36);
 a.goal11=blocked(x,z)?null:{name:job,x,z};
 if(!a.goal11)a.goal11={name:job,x:a.homeX,z:a.homeZ}
 }
 a.rethink11=worldTime+(enemy?1:3+a.phase*.71)
 }
 let g=a.goal11;a.task=g.name;
 if(g.name==='Meeting neighbors'&&socialPulse(a,d))return true;
 if(dist(g,a)>.5)walk(a,g.x,g.z,g.name==='Seeking safety'?3.8:1.14,dt);return true
}
