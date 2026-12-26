// V19.2. Metres relative to each settlement. Old addresses, quests and leases
// keep their V19 keys. The atlas and simulation read the same street records.
var ready192;
const realms192=[
 [-480,-3216,0,0,1.58,6,13,'Hartwood High Fort','Fell Gate|Antler Fair|Sawmill Reach|Hearth Circle|Oak Shrine|Bowyers’ Walk|Pine Lodge|Mead Square','Hunting hall','Northern oak','Furrows|Lumber camps|Trappers|Rangers','wood'],
 [0,-2448,0,-120,0,0,29,'Ironfrost Deep Citadel','Hammer Steps|Rune School|Anvil Row|Ore Exchange|Underway|Silver Lift|Quarry Gate|Steam Baths','Great smelter','Heart of the mountain','Quarry|Mine|Ironworks|Stonecutters','ore'],
 [480,-3216,0,0,5,8,6,'Imperial Crane Palace','Silk Walk|Lantern Bridge|Crane Dojo|Imperial Gardens|Shrine Way|Tea Row|Blossom Bank|Lotus Canal','Imperial dojo','Crane sanctuary','Rice paddies|Bamboo|Swordsmiths|Tea gardens','flax'],
 [-816,0,0,0,2,12,4,'Golden Sun Seraglio','Caravan Court|Carpet Bazaar|Spice Crescent|Date Gardens|Mirror Baths|Jewellers|Wind Towers|Oasis Wells','Spice exchange','Well of the sun','Oasis|Glassworks|Caravans|Gem mine','gem'],
 null,
 [3072,-336,0,0,1.74,8,17,'Jadeheart Palace','Root Market|Orchid Steps|Whisper Walk|Canopy School|Silver Spring|Tea Heights|Moon Grove|Gryphon Perch','Canopy college','Living archives','Herbalists|Tree folk|Tea gardens|Crystal mines','herb'],
 [-816,2880,-120,0,0,0,20,'Rose Crown Acropolis','Marble Gate|Wine Merchants|Senate Steps|Cypress Baths|Theatre Row|Laurel Villas|Cliff Gardens|Vintners','Senate house','Rose vaults','Vineyards|Marble quarry|Orchards|Potters','clay'],
 [0,2544,0,0,3.05,8,3,'Pearlwater Island Palace','Ferry Steps|Salt Market|Shipwrights|Navy Yard|Coral Walk|Spice Pier|Beacon Isle|Netmakers','Admiralty','Drowned treasury','Fisherfolk|Salt pans|Shipyard|Pearl divers','fish'],
 [3072,912,0,-120,0,0,24,'Emerald Falls Citadel','River Steps|Canopy Walk|Monsoon Gate|Medicinal Gardens|Orchid Fair|Beast Pens|Sun Temple|Explorer Lodge','Rain temple','Temple of echoes','River folk|Healers|Fruit farms|Expeditions','herb']
];
const cities192=[],sites192=[],tiles192=new Map(),plots192=[],stop192=[],guides192=[];
const levels192=[6,8,7,6,7,7,6,6,7],depths192=[3,5,3,4,4,4,3,4,4];
const occupations192=['Residence','Baker','Inn','Smithy','Apothecary','Weavers’ hall','Produce','Townhouse','Merchant','Residence','Residence','Residence'];
function tile192(x,z){return tiles192.get(Math.floor(x/48)*1024+Math.floor(z/48))}
function region192(x=P.x,z=P.z){
 if(!ready192||!land9())return null;
 let group=tile192(x,z);if(group)for(let q of group)if(Math.abs(q.x-x)<=q.r&&Math.abs(q.z-z)<=q.r)return q;
 return null
}
function addZone192(k,x,z,r,name,kind){
 let q={k,x,z,r,name,kind,id:sites192.length,houses:[],lanes:[],props:[],districts:[],water:[],blocks:[],ground:1.2};
 sites192.push(q);
 for(let i=Math.floor((x-r-14)/48);i<=Math.floor((x+r+14)/48);i++)for(let j=Math.floor((z-r-14)/48);j<=Math.floor((z+r+14)/48);j++){
  let index=i*1024+j;if(!tiles192.has(index))tiles192.set(index,[]);tiles192.get(index).push(q)
 }
 return q
}
function polar192(q,theta,r){
 let c=Math.cos(theta),s=Math.sin(theta),n=q.shape;
 let t=r/Math.pow(Math.abs(c)**n+Math.abs(s)**n,1/n);
 return [s*t,c*t]
}
function ringR192(q,u,v){return Math.pow(Math.abs(u)**q.shape+Math.abs(v)**q.shape,1/q.shape)}
function hill192(q,u,v){
 if(!q.major)return q.ground;
 let a=q.k.i;
 if(q.shape){
  let d=ringR192(q,u,v);
  return q.ground+q.hill*smooth(clamp(([2,3,7].includes(a)?(113-d)/7:(108-d)/12),0,1))
 }
 let t=a===6?u:v;
 return q.ground+q.hill*smooth(clamp((-t-11)/15,0,1))
}
function ground192(q,x,z){
 let u=x-q.x,v=z-q.z,L=q.r-Math.max(Math.abs(u),Math.abs(v)),h=hill192(q,u,v),margin=q.major?20:Math.min(10,q.r*.22);
 return L>=margin?h:mix(rawHeight191(x,z),h,smooth(clamp(L/margin,0,1)))
}
function road192(q,x,z,X,Z,w=6,kind=0){q.lanes.push({x,z,X,Z,w,kind})}
function plot192(q,u,v,w,d,theta,n,label){
 let i=q.houses.length,s=Math.round(hash(q.id,i,772)*1e7);
 let a={x:q.x+u,z:q.z+v,face:Math.cos(theta),side:Math.sin(theta),seed:s,w,d,n,i:plots192.length,serial:i,q,label:label||occupations192[s%occupations192.length]};
 a.entry={...from191(a,0,d/2+1.8),name:q.name+' · '+a.label};
 a.rx=(Math.abs(a.face)*w+Math.abs(a.side)*d)/2;a.rz=(Math.abs(a.face)*d+Math.abs(a.side)*w)/2;
 plots192.push(a);q.houses.push(a);
 for(let X=Math.floor((a.x-a.rx-4)/16);X<=Math.floor((a.x+a.rx+4)/16);X++)for(let Z=Math.floor((a.z-a.rz-4)/16);Z<=Math.floor((a.z+a.rz+4)/16);Z++){
  let key=X+','+Z;if(!blocks192.has(key))blocks192.set(key,[]);blocks192.get(key).push(a)
 }
 return a
}
const blocks192=new Map();
function house192(x=P.x,z=P.z,r=.24){
 let group=blocks192.get(cell191(x,z));if(!group)return null;
 for(let a of group){
  let [u,v]=local191(a,x,z);
  if(Math.abs(u)<=a.w/2+r&&Math.abs(v)<=a.d/2+r)return a
 }
 return null
}
function spokePlan192(q){
 let count=q.spokes,i=q.k.i;
 for(let j=0;j<count;j++){
  let a=j*TAU/count,[x,z]=polar192(q,a,94),[X,Z]=polar192(q,a,228);
  road192(q,x,z,X,Z,j%2?8:13,2)
 }
 for(let [idx,r] of [124,161,199].entries()){
  let points=Array.from({length:121},(_,j)=>polar192(q,j*TAU/120,r));
  for(let j=0;j<120;j++)road192(q,...points[j],...points[j+1],idx===1?11:8,1);
  for(let side of [-1,1]){
   let R=r+side*10.3;
   for(let sector=0;sector<count;sector++){
    let delta=TAU/count,base=delta*sector;
    let pts=Array.from({length:49},(_,j)=>polar192(q,base+delta*j/48,R));
    let length=0,distances=pts.map(([x,z],j)=>j?length+=Math.hypot(x-pts[j-1][0],z-pts[j-1][1]):0);
    let N=Math.floor((length-19)/11.35);
    for(let j=0;j<N;j++){
     let d=9.5+(j+.5)*(length-19)/N,l=distances.findIndex(h=>h>=d);
     let t=base+delta*(l-1+(d-distances[l-1])/(distances[l]-distances[l-1]))/48;
     let [x,z]=polar192(q,t,R),[X,Z]=polar192(q,t,r);
     let yaw=Math.atan2(X-x,Z-z),f=hash(sector*30+j,idx,i+side);
     // Align even the curved streets to their local tangent.
     let p=polar192(q,t-.001,R),e=polar192(q,t+.001,R);
     yaw=Math.atan2(p[1]-e[1],e[0]-p[0])+(side===1?PI:0);
     if(idx===1&&side===-1&&j===0){
      q.props.push([x,z,'garden']);continue
     }
     plot192(q,x,z,7.3+f*1.32,7.55+f*.75,yaw,1+Math.floor(f*3),idx===0&&sector===1&&j===1&&side===1?q.landmark:null)
    }
   }
  }
 }
 for(let j=0;j<8;j++){
  let [u,v]=polar192(q,j*PI/4,161);q.districts.push({name:q.names[j],x:q.x+u,z:q.z+v})
 }
}
function terracePlan192(q){
 const a=q.k.i,west=a===6;
 let pair=(u,v)=>west?[v,u]:[u,v];
 for(let [index,v] of [-198,-158,-118,-78,-21,19,59,99,139,179].entries()){
  const narrow=v< -30;
  for(let s of [-1,1]){
   let l=narrow?100:0;
   road192(q,...pair(l*s,v),...pair(222*s,v),index===5?13:8,1);
   let columns=narrow?[[110,155],[173,215]]:[[13,82],[106,155],[175,215]];
   for(let [A,B] of columns){
    let n=Math.floor((B-A)/11);
    for(let j=0;j<n;j++)for(let side of [-1,1]){
     if(v===-21&&side<0)continue;
     let f=hash(index*7+j,s,side+a*3),u=s*(A+(j+.5)*(B-A)/n);
     if(a===8&&s<0&&v>0&&A===106&&j===1)continue;
     let [x,z]=pair(u,v+side*(10.9+f*1.09));
     let dir=west?-side*PI/2:side<0?0:PI;
     plot192(q,x,z,8+f*1.5,8.33+f,dir,1+Math.floor((a===1?4:3)*f),index===5&&A===13&&j===0&&side===1&&s===1?q.landmark:null)
    }
   }
  }
 }
 for(let u of [-165,-94,0,94,165]){
  road192(q,...pair(u,u?-220:-38),...pair(u,228),u?9:16,2)
 }
 for(let [j,[u,v]] of [[0,179],[-94,99],[94,99],[165,19],[-165,-78],[-165,-158],[165,-158],[0,19]].entries()){
  let [x,z]=pair(u,v);q.districts.push({name:q.names[j],x:q.x+x,z:q.z+z})
 }
}
function district192(q,x=P.x,z=P.z){
 if(!q.major)return q.name;
 if(Math.max(Math.abs(x-q.cx),Math.abs(z-q.cz))<88)return q.palace;
 let closest=q.districts.reduce((a,b)=>Math.hypot(x-a.x,z-a.z)<Math.hypot(x-b.x,z-b.z)?a:b);
 return closest.name
}
function makeRegions192(){
 for(let k of realms9){
  let d=realms192[k.i];if(!d)continue;
  let [x,z,u,v,shape,spokes,hill,palace,names,landmark,deep,raw,goods]=d;
  let q=addZone192(k,x,z,240,k.city,'metropolis');
  Object.assign(q,{major:true,cx:x+u,cz:z+v,shape,spokes,hill,palace,names:names.split('|'),landmark,deep,raw:raw.split('|'),goods,ground:k.i===7?1.2:4});
  cities192[k.i]=q;
  if(shape)spokePlan192(q);else terracePlan192(q);
  courtPlan192(q);
  let stop={x:q.cx,z:q.cz+92,name:k.city+' · Royal approach',town:k.city+' · New districts',coach:yards10.length,king192:k.i,kind:'stable',code:'royal'+k.i};
  q.stop=stop;stop192.push(stop);yards10.push(stop);spots10.push(stop);
  guides192.push({x:q.cx+blueprints193[k.i].rooms[3][1],z:q.cz+25,name:palace,kind:'citadel',description:k.city+' · Main entrance'},...q.districts.map(p=>({...p,name:k.city+' · '+p.name,kind:'ward192'})))
 }
}

