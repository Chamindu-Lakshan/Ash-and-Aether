function life9(){return {boat:0,docks:0,wharves:0,loot:{},port:4,bag:{seed:6,grain:2,flax:2,wood:3,herb:2,clay:2},xp:{},seen:[],plots:{},cool:{},outfits:[0,0,0],wear:[-1,-1,-1],orders:{},furn:0,dog:false}}
const stuff9={seed:['Seeds',2],wood:['Timber',4],grain:['Wheat',4],flax:['Flax',4],clay:['River clay',5],ore:['Iron ore',9],herb:['Herbs',4],fish:['Fresh fish',7],honey:['Wild honey',9],leather:['Hide',10],gem:['Rough gem',16],board:['Plank',14],cloth:['Woven fabric',14],steel:['Steel',25],strap:['Leather strap',19],jar:['Clay jar',17],ring:['Star ring',67],bread:['Honey bread',24],stew:['Fish stew',29],tea:['Herbal tea',15],tonics:['Healing tonic',21],scarf:['Silk scarf',41],box:['Cedar chest',43],rod:['Reed rod',35]};
const trades9=shops9.flatMap(a=>a[2]);
const dishes9={bread:[45,0],stew:[80,28],tea:[0,55]};
const recipes9=[
 ['Smithing','steel',{ore:2,wood:1}],['Alchemy','tonics',{herb:3}],['Alchemy','tea',{herb:2}],
 ['Cooking','stew',{fish:1,herb:1,grain:1}],['Baking','bread',{grain:2,honey:1}],
 ['Weaving','cloth',{flax:2}],['Sewing','scarf',{cloth:2}],['Carpentry','board',{wood:2}],['Carpentry','box',{board:2}],
 ['Carpentry','rod',{board:1,flax:2}],['Pottery','jar',{clay:2}],['Jewelry','ring',{gem:1,steel:1}],
 ['Leatherworking','strap',{leather:1,herb:1}],['Sewing',0,{cloth:2}],['Smithing',1,{steel:2,strap:1}],['Smithing',2,{steel:2,board:1}]
];
function load9(s,n){
 let l=n.life=life9(),a=s.life||{};
 const integer=x=>Math.floor(clamp(Number(x)||0,0,1e7));
 if(a.bag)for(let k in stuff9)l.bag[k]=integer(a.bag[k]);
 for(let k of trades9)l.xp[k]=integer(a.xp?.[k]);
 for(let i=0;i<3;i++){
 l.outfits[i]=integer(a.outfits?.[i])&511;
 let w=a.wear?.[i];if(realms9[w]&&Number.isInteger(w)&&l.outfits[i]&(1<<w))l.wear[i]=w
 }
 l.seen=places9.filter(p=>a.seen?.includes?.(p.id)).map(p=>p.id);
 for(let [id,plot] of Object.entries(a.plots||{}))if(/^\d{1,2}-[0-3]$/.test(id)&&['grain','herb','flax'].includes(plot?.type))l.plots[id]={type:plot.type,ready:+plot.ready||0,water:!!plot.water};
 for(let key of ['cool','orders'])for(let [id,v] of Object.entries(a[key]||{}))if(/^[\w,.:-]{1,40}$/.test(id)&&Number.isFinite(v))l[key][id]=v;
 l.furn=integer(a.furn);l.dog=!!a.dog;
 n.room=null;restoreSea9(s,n,a);
 if(!n.ex&&!n.vault&&s.room&&Number.isInteger(s.room.p)&&Number.isInteger(s.room.b)&&buildings9[s.room.p]?.[s.room.b]){
 n.room={p:s.room.p,b:s.room.b,floor:floors14(buildings9[s.room.p][s.room.b]).includes(s.room.floor)?s.room.floor:0};let d=buildings9[n.room.p][n.room.b],old=!Number.isFinite(s.room.elevation)||Math.abs(n.x-d.x)>4.1||Math.abs(n.z-d.z)>4.1;
 if(old){n.x=d.x-.7;n.z=d.z+2.63}
 n.room.elevation=support15(d,n.x,n.z,old?n.room.floor*rise15:s.room.elevation)
 }
}
function stock9(k){return k==='ore'||k==='tonics'?P:k==='leather'?P.kit:P.life.bag}
const qty9=k=>stock9(k)[k]||0, give9=(k,n)=>stock9(k)[k]=Math.max(0,qty9(k)+n);
const time9=()=>24*(P.day-1)+P.time, level9=t=>!P.life.xp[t]?0:Math.min(10,1+Math.floor((P.life.xp[t]-1)/5));
function train9(t,n=1){if(level9(t)){P.life.xp[t]+=n;exp(n*3)}}
function result9(text,p=modal){
 sign9=text;save(true);if(p)openPanel(p);else notify(text)
}
function msg9(){return sign9?`<p class="success9">${esc(sign9)}</p>`:''}
function study9(i){
 let b=room9(),t=trades9[i];if(!b||!shops9[b.u][2].includes(t)||level9(t))return;
 P.life.xp[t]=1;
 let goods={Farming:['seed',5],Baking:['honey',1],Fishing:['fish',1],Weaving:['flax',4],Leatherworking:['leather',1],Jewelry:['gem',1],Alchemy:['herb',3],Smithing:['ore',2]}[t];
 if(goods)give9(...goods);
 sound('level');result9('Learned '+t+(goods?' · '+goods[1]+' '+stuff9[goods[0]][0]+' received':''))
}
function tradePanel9(){
 let p=province9();
 return nav9()+roadNav10()+`<div class="where9"><small>APPRENTICESHIP · ${p.name}</small><h3>${trades9.filter(level9).length} of ${trades9.length} trades learned</h3><p>Visit a teacher and use the front door. First lessons are free. Five practice points raise your rank, up to rank 10.</p></div>
 <div class="grid">${shops9.map(([s,t,a],u)=>!a.length?'':`<button class="tile" onclick="route9(${p.i},'shop',${u})"><small>${s}</small><h3>${a.map(k=>k+(level9(k)?' · '+level9(k):'')).join(' / ')}</h3><p>${names9[p.i]} ${last9[u]} →</p></button>`).join('')}</div>`
}
function outName9(k,i){return [k.cloth,k.plate,k.blade][i]}
function piece9(i,k){
 if(!Number.isInteger(i)||i<0||i>2||k>=0&&!(P.life.outfits[i]&(1<<k)))return;
 P.life.wear[i]=k;P.hp=Math.min(P.hp,maxHP());P.mp=Math.min(P.mp,maxMP());result9(k<0?'Removed regional piece':'Equipped '+outName9(realms9[k],i))
}
function make9(i){
 let b=room9(),[t,k,c]=recipes9[i],l=P.life;
 if(!b||!shops9[b.u][2].includes(t)||!level9(t)||Object.keys(c).some(x=>qty9(x)<c[x]))return;
 let reg=typeof k==='number',r=b.p.k;if(reg&&l.outfits[k]&(1<<r.i))return;
 for(let x in c)give9(x,-c[x]+(rankTool10(t)&&c[x]>1&&Object.keys(c)[0]===x?1:0));
 if(reg){l.outfits[k]|=1<<r.i;l.wear[k]=r.i}
 else give9(k,1+(typeof k==='string'&&rankTool10(t)===2&&level9(t)>=3?1:0));
 let name=reg?outName9(r,k):stuff9[k][0];train9(t,reg?5:2);sound('level');result9(name+(reg?' made and equipped':' crafted')+' · '+t+' rank '+level9(t))
}
function eat9(k){
 if(!dishes9[k]||!qty9(k))return;
 let [hp,mp]=dishes9[k];give9(k,-1);P.hp=Math.min(maxHP(),P.hp+hp);P.mp=Math.min(maxMP(),P.mp+mp);P.sta=100;
 result9('Enjoyed '+stuff9[k][0]+' · stamina restored')
}
function purse9(){
 return nav9()+msg9()+`<h3>Satchel · ${P.gold} gold</h3><div class="grid">${Object.entries(stuff9).map(([k,[label]])=>qty9(k)?`<div class="row9">${label} × ${qty9(k)} ${dishes9[k]?`<button onclick="eat9('${k}')">Use</button>`:''}</div>`:'').join('')}</div>
 <p>A rod improves each catch. Star rings add 8 maximum mana while carried. Bring a cedar chest to a guest house to furnish your room.</p>
 <h3>Kingdom clothing & arms</h3><p>Craft garments with a tailor, armor and weapon fittings with a smith. Each uses the local design. Wear these over your regular equipment.</p>${[0,1,2].map(i=>realms9.map(r=>!(P.life.outfits[i]&(1<<r.i))?'':`<div class="row9">${outName9(r,i)}<button onclick="piece9(${i},${P.life.wear[i]===r.i?-1:r.i})">${P.life.wear[i]===r.i?'Remove':'Equip'}</button></div>`).join('')).join('')}
 <div class="bar9"><button onclick="openPanel('inventory')">View gear</button><button onclick="openPanel('market9')" ${!storefront9()?'disabled':''}>Trade</button></div>`
}
function storeHome9(){let b=room9();return b?.u===11||!P.room&&here9()&&near9()?.type==='stall'}
function storefront9(){return !!storeHome9()}
function price9(k,sell){return quote11(k,sell)}
function deal9(k,sell){
 if(!storefront9()||!Object.hasOwn(stuff9,k))return;
 let cost=price9(k,sell);if(!tradeOK11(k,sell))return;
 if(sell?!qty9(k):P.gold<cost)return;
 stockChange11(here9().k.i,k,sell?1:-1);P.gold+=sell?cost:-cost;give9(k,sell?-1:1);if(sell)train9('Commerce');
 P.mp=Math.min(maxMP(),P.mp);result9((sell?'Sold ':'Bought ')+stuff9[k][0]+' · '+cost+' gold')
}
function oldMarket9(){
 if(!storefront9())return '<p>Visit a market stall or Market Hall to trade.</p>';
 return `<h3>${here9().name} · ${P.gold} gold</h3>${msg9()}<div class="bar9"><button onclick="openPanel('pack9')">Satchel</button>${P.room?'<button onclick="openPanel(\'lesson9\')">Teacher</button>':''}</div>${Object.keys(stuff9).map(k=>`<div class="row9"><span>${stuff9[k][0]} · ${qty9(k)}</span><button ${P.gold<price9(k,false)?'disabled':''} onclick="deal9('${k}',false)">Buy ${price9(k,false)}</button><button ${!qty9(k)?'disabled':''} onclick="deal9('${k}',true)">Sell ${price9(k,true)}</button></div>`).join('')}`
}
function order9(){
 let p=here9(),k=['wood','herb','grain','clay','flax','fish','honey','ore','cloth'][(p.k.i+P.day-1)%9];
 return {k,wage:stuff9[k][1]*3+25,key:'job'+p.k.i}
}
function deliver9(){
 if(room9()?.u!==0||!level9('Exploration'))return;
 let {key,k,wage}=order9();if(P.life.orders[key]===P.day||qty9(k)<3)return;
 give9(k,-3);P.gold+=wage;rep11(p.k.i,1);P.life.orders[key]=P.day;train9('Exploration',4);exp(32);result9('Contract delivered · '+wage+' gold')
}
function furnish9(){if(room9()?.u!==12||!qty9('box')||P.life.furn)return;give9('box',-1);P.life.furn=1;result9('Your cedar chest is now available in guest houses.')}
function lesson9(){
 let b=room9();if(!b)return '';
 let [name,t,a,desc]=shops9[b.u],r=b.p.k,u=b.u,h=`<div class="where9"><small>${b.p.name.toUpperCase()} · ${t.toUpperCase()}</small><h3>${b.teacher}</h3><p>“${desc}”</p></div>${msg9()}`;
 for(let k of a)h+=`<div class="row9"><strong>${k}</strong>${level9(k)?'<span>Rank '+level9(k)+' · '+(P.life.xp[k]-1)+' practice</span>':`<button class="primary" onclick="study9(${trades9.indexOf(k)})">Learn free</button>`}</div>`;
 if(u===0){
 let {key,k,wage}=order9();h+=`<h3>Daily caravan contract</h3><p>Deliver 3 × ${stuff9[k][0]} · ${wage} gold and experience</p><button onclick="deliver9()" ${!level9('Exploration')||qty9(k)<3||P.life.orders[key]===P.day?'disabled':''}>${P.life.orders[key]===P.day?'Delivered today':'Deliver ('+qty9(k)+'/3)'}</button><p>Hunting increases hide yields. Exploration awards practice when you discover new settlements.</p>`
 }
 if(u===11)h+='<button class="primary" onclick="openPanel(\'market9\')">Browse wares</button>';
 if(u===12)h+=`<div class="bar9"><button onclick="rest()">Sleep until morning</button><button onclick="furnish9()" ${!qty9('box')||P.life.furn?'disabled':''}>${P.life.furn?'Furnished':'Place cedar chest'}</button></div>`;
 if(u===13)h+=`<h3>${r.name} traditions</h3><p>${r.style} overlook the roads to ${r.village}. Our tailors sew the ${r.cloth}. Our smiths forge the ${r.plate} and the ${r.blade}.</p>`;
 for(let [i,[k,out,c]] of recipes9.entries())if(a.includes(k)){
 let regional=typeof out==='number',done=regional&&P.life.outfits[out]&(1<<r.i);
 h+=`<div class="row9"><div><strong>${regional?outName9(r,out):stuff9[out][0]}</strong>${regional?'<small> · '+['+10 HP','+5% defense','+6 attack'][out]+'</small>':''}<p>${Object.entries(c).map(([x,v])=>stuff9[x][0]+' '+qty9(x)+'/'+v).join(' · ')}</p></div><button onclick="make9(${i})" ${done||!level9(k)||Object.keys(c).some(x=>qty9(x)<c[x])?'disabled':''}>${done?'Owned':!level9(k)?'Learn first':'Make'}</button></div>`
 }
 if([1,2,3,7,8,10].includes(u))h+=`<div class="bar9"><button onclick="route9(${r.i},'field')">Gathering grounds</button><button onclick="route9(${r.i},'garden')">Garden</button></div>`;
 if(u===6)h+=`<div class="bar9"><button onclick="route9(${r.i},'lake')">Lake</button><button onclick="route9(${r.i},'river')">River</button></div>`;
 if(u===1)h+='<button onclick="openPanel(\'forge\')">Equipment forge</button>';
 h+=roadNav10()+nav9()+'<button onclick="enter9(room9())">Open front door</button>';return h
}
const sources9=[
 ['wood','Forestry','Chop timber'],['ore','Mining','Mine the outcrop'],['herb','Herbalism','Pick wild herbs'],['clay','Pottery','Dig for clay'],['honey','Beekeeping','Collect honey'],['flax','Farming','Pull wild flax'],['fish','Fishing','Cast a line']
];
const sites9=places9.map(p=>sources9.slice(0,6).map(([item,t,label],j)=>({x:p.x+(p.v?-7:-23)+(j%3-1)*3.4,z:p.z+(p.v?17:24)-Math.floor(j/3)*4,type:'gather',j,label,id:p.id+':'+j})));
const beds9=places9.map(p=>Array.from({length:4},(_,j)=>({x:p.x+(p.v?6:7)+(j%2-.5)*2.38,z:p.z+(p.v?6:16)-Math.floor(j/2)*2.54,type:'bed',label:'Tend plot '+(j+1),id:p.id+'-'+j})));
let bed9=null;
function garden9(){
 let a=P.life.plots[bed9],left=a?Math.max(0,a.ready-time9()):0;
 if(level9('Farming')&&(!a&&!P.profile.tilled?.[bed9]||a&&time9()-a.ready>48))return `<p>${a?'Withered':'Wild soil'} · Prepare this plot before planting.</p><button onclick="farm12('till')">Till soil</button>`;
 return msg9()+`<p>${qty9('seed')} seeds · Plots grow while you travel. Water once to shorten the wait by 3 hours.</p>`+(!level9('Farming')?`<button onclick="route9(${province9().i},'shop',3)">Learn farming at Seed & Furrow</button>`:!a?['grain','flax','herb'].map((t,i)=>`<div class="row9">${stuff9[t][0]} · ${[7,9,6][i]} hours<button onclick="farm12('${t}')" ${qty9('seed')?'':'disabled'}>Plant</button></div>`).join(''):`<h3>${stuff9[a.type][0]} · ${left?left.toFixed(1)+' hours left':'Ripe'}</h3><button onclick="farm12('water')" ${!left||a.water?'disabled':''}>${a.water?'Watered':'Water'}</button> <button class="primary" onclick="farm12('take')" ${left?'disabled':''}>Harvest</button>`)+'<div class="bar9"><button onclick="openPanel(\'wilds\')">Wait for daylight</button><button onclick="openPanel(\'pack9\')">Satchel</button></div>'
}
function grow9(op){
 if(!level9('Farming')||!bed9)return;
 let plots=P.life.plots,a=plots[bed9],t=time9(),hrs={grain:7,flax:9,herb:6};
 if(!a&&Object.hasOwn(hrs,op)&&qty9('seed')){give9('seed',-1);plots[bed9]={type:op,ready:t+hrs[op]*(phen8(zone8())===3?1.6:1)*(rankTool10('Farming')?.7:1),water:false};train9('Farming');result9('Planted '+stuff9[op][0]);return}
 if(!a)return;
 if(op==='water'&&!a.water&&t<a.ready){a.water=true;a.ready-=3;result9('Watered · 3 hours saved')}
 if(op==='take'&&a.ready<=t){let n=3+Number(a.water)+Math.floor(level9('Farming')/3)+bonus10('Farming');give9(a.type,n);give9('seed',1);delete plots[bed9];train9('Farming',2);result9('Harvested '+n+' × '+stuff9[a.type][0]+' and 1 seed')}
}
function reward10(a){
 let [k,t]=sources9[a.j],l=P.life,st=level9(t),now=time9();
 if(!st&&a.j===6||!st&&a.j===4){sign9='First learn '+t+' from a teacher.';openPanel('trades9');notify(sign9);return}
 for(let [u,v] of Object.entries(l.cool))if(v<=now)delete l.cool[u];let id=a.id;if(l.cool[id]>now){notify('Ready again in '+(l.cool[id]-now).toFixed(1)+' hours');return}
 let n=1+Math.ceil(st/3)+(a.j===6&&qty9('rod')?1:0)+bonus10(t);
 if(a.j===0){falls12.set(id,worldTime);if(falls12.size>64)falls12.delete(falls12.keys().next().value)}if(a.j===1&&underground9()){n+=P.profile.depth;if(P.profile.depth===3)P.kit.spark++}give9(k,n);l.cool[id]=now+(a.j===6?.12:1)*(rankTool10(t)?.57:1);train9(t,rankTool10(t)?2:1);P.sta=Math.max(0,P.sta-(rankTool10(t)?1:3));
 let bonus='';if(a.j===1&&st){give9('gem',1);bonus=' · 1 gem'}
 if(a.j===2||a.j===5){give9('seed',1);bonus=' · 1 seed'}
 sound('strike');result9('+'+n+' '+stuff9[k][0]+bonus,null)
}
