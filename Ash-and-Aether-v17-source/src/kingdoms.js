// The old quest towns remain on their original coordinates. Districts use global metres.
const realms9=[
 ['NW','Pineward','Harthaven','Mosswick',-480,-480,'Stave halls','Pine mantle','Boarhide coat','Axe of Oaks',0x286458,0x9b623d,0xb5e09c,0x5c3f31],
 ['N','Skeld — Dwarven Kingdom','Skyrime','Wolfden',0,-480,'Glacier keeps','Wolf collar','Iceguard plate','Rime cleaver',0x395b8e,0xadc1cb,0xaee7ff,0x354861],
 ['NE','Akebana','Hanami','Plumford',480,-480,'Vermilion pagodas','Crane sash','Petal lamellar','Crane blade',0xa53236,0xf3debe,0xffc198,0x712020],
 ['W','Sahra','Orasun','Claywell',-480,0,'Terraced adobe','Sun wrap','Dune mail','Crescent saber',0xbc7134,0xd9a168,0xffdf80,0x74452b],
 ['C','Aurelia','Solcourt','Larkfield',0,138,'Crown spires','Lion tabard','Crown cuirass','Sun lance',0x467467,0xe6d6ac,0xffce68,0x725143],
 ['E','Haiyun — Elven Kingdom','Jade Quay','Reed Bay',480,0,'Curved jade eaves','Wave tunic','Tide scales','Tide glaive',0x247c83,0xe4d6b2,0x88efd8,0x6d3330],
 ['SW','Serevan','Rosevault','Ochre Hill',-480,480,'Copper cupolas','Saffron shawl','Rose brigandine','Rose khopesh',0xa95542,0xd69774,0xffcd8a,0x773440],
 ['S','Thalassa','Azurea','Saltwind',0,480,'Limewashed domes','Sea linen','Mariner mail','Sea trident',0x2868b1,0xfff4de,0x97e4ff,0x305493],
 ['SE','Veyra','Canopy Rise','Lotus Bend',480,480,'Raised reed halls','Lotus cape','Reed cuirass','Lotus kris',0x6a743b,0xc09454,0xffd678,0x57432f]
].map(([dir,name,city,village,x,z,style,cloth,plate,blade,roof,wall,trim,beam],i)=>({dir,name,city,village,x:x+landShift14[i][0],z:z+landShift14[i][1],style,cloth,plate,blade,roof,wall,trim,beam,i}));
const places9=realms9.flatMap(k=>[0,1].map(v=>({k,v,id:2*k.i+v,name:v?k.village:k.city,x:k.x+v*116,z:k.z+v*9,r:v?29:57})));
const shops9=[
 ['Adventurers’ Guild','Guildmaster',['Exploration','Hunting'],'Earn coin for supplies the caravan needs.'],
 ['Blacksmiths’ Guild','Smith',['Mining','Smithing'],'Turn ore from the quarry into steel.'],
 ['Alchemists’ Guild','Apothecary',['Herbalism','Alchemy'],'Gather herbs for healing tonics.'],
 ['Seed & Furrow','Grower',['Farming'],'Sow seeds at the garden and harvest after they mature.'],
 ['Hearth Kitchen','Cook',['Cooking','Baking'],'Meals restore health, mana and stamina.'],
 ['Silk & Spindle','Tailor',['Weaving','Sewing'],'Spin flax, then stitch a local outfit.'],
 ['Riverside Lodge','Angler',['Fishing'],'Fish at beaches, rivers and lakes.'],
 ['Woodworkers’ Hall','Joiner',['Forestry','Carpentry'],'Fell timber for boards, tools and furniture.'],
 ['Glass & Stone','Lapidary',['Pottery','Jewelry'],'Shape river clay or set a gemstone.'],
 ['Hide House','Tanner',['Leatherworking'],'Turn hides into reinforced straps.'],
 ['Honey Cottage','Beekeeper',['Beekeeping'],'Collect honey from village hives.'],
 ['Market Hall','Merchant',['Commerce'],'Buy materials or sell your finished work.'],
 ['Inn & guest house','Host',[],'Rest here. Furnish a room of your own.'],
 ['Royal castle','Keeper',[],'Discover our court attire and ceremonial arms.'],
 ['Lantern House · Brothel','Courtesan',[],'Adults only · 17:00–02:00'],
 ['Evening salon','Storyteller',[],'Adults only · Private lounge upstairs']
];
const names9=['Una','Iven','Kei','Zahra','Elian','Lian','Jasra','Neri','Dara'],last9=['Farpath','Kiln','Sage','Green','Pepper','Thimble','Reel','Elm','Opal','Flint','Bloom','Penny','Key','Crest','Rose','Evening'];
const site9=(p,u,x,z,serial)=>({p,u,x:p.x+x,z:p.z+z,serial,doorZ:p.z+z+4.06,name:shops9[u][0],teacher:names9[p.k.i]+' '+last9[u]});
const buildings9=places9.map(p=>(p.v?[[3,-11,-10],[12,0,-10],[11,11,-10],[10,13,9],[6,-13,9],[12,0,-23]]:[
 [0,0,-18],[1,-12,-18],[2,12,-18],[3,34,11],[4,-24,-18],[5,24,-18],
 [6,-34,11],[7,-35,-18],[8,35,-18],[9,-23,11],[10,23,11],[11,13,11],[12,-13,11],[13,0,-40],
 ...[-36,-24,-12,12,24,36].flatMap(x=>[[12,x,33],[12,x,-39]]),
 ...[-47,47].flatMap(x=>[-30,-6,17,36].map(z=>[12,x,z])),
 ...[-52,52].flatMap(x=>[56,71,86,101,116].map((z,j)=>[[12,11,5,3,12][j],x,z])),
 [14,20,44],[15,33,44]
]).map(([u,x,z],j)=>site9(p,u,x,z,j)));
function capital9(x,z){
 let c=continents14[continentAt14(x,z)],best=Infinity,result=realms9[c.kingdoms[0]];for(let i of c.kingdoms){let k=realms9[i],d=(k.x-x)**2+(k.z-z)**2;if(d<best){best=d;result=k}}return result
}
function land9(){return !P.ex&&!P.vault&&P.realm==='surface'}
function place9(x=P.x,z=P.z,extra=0){
 if(!land9())return null;
 let k=capital9(x,z),p=places9[2*k.i+(x-k.x>77?1:0)];
 if(!p.v&&Math.abs(x-p.x)<=61+extra&&z-p.z>=40-extra&&z-p.z<=123+extra)return p;
 return Math.abs(x-p.x)<=p.r+extra&&Math.abs(z-p.z)<=p.r+extra?p:null
}
function room9(){return P.room?buildings9[P.room.p][P.room.b]:null}
function here9(){return room9()?.p||place9()}
function province9(){return here9()?.k||capital9(P.x,P.z)}
function river9(z,j=1){return j*334+18*Math.sin(z*.016+j)+9*Math.sin(z*.032)}
function coast9(x){return 729+14*Math.sin(x*.018)+7*Math.sin(x*.056)}
function shore9(x,z){
 if(!land9())return 1e5;
 let d=oceanCoast14(x,z),[lx,lz]=local14(x,z),ax=Math.abs(lx);
 if(ax>278&&ax<403)d=Math.min(d,Math.abs(lx-river9(lz,Math.sign(lx)))-9.6-2*Math.sin(lz*.061));
 let k=capital9(x,z),dx=x-k.x+(k.x-landShift14[k.i][0]===480?94:117),dz=z-k.z-(k.i===4?-54:5);
 if(Math.abs(dx)<74&&Math.abs(dz)<80)d=Math.min(d,Math.hypot(dx*1.13,dz*.83)-31+2.6*Math.sin(.1*dz+.16*dx));
 return d
}
function dock9(x,z){
 if(oceanCoast14(x,z)<8)return false;[x,z]=local14(x,z);if(Math.abs(x)<278||Math.abs(x)>403)return false;
 let u=Math.round(z/240)*240;
 return Math.abs(z-u)<2.24&&Math.abs(x-river9(u,Math.sign(x)))<19
}
function water9(x=P.x,z=P.z){return land9()&&shore9(x,z)<0&&!dock9(x,z)&&!onRoad10(x,z)}
function wetName9(x=P.x,z=P.z){
 if(oceanCoast14(x,z)<25)return shore9(x,z)>0?'Continental coast':'Sapphire Ocean';
 let [lx,lz]=local14(x,z);if(Math.abs(lx)>278&&Math.abs(lx)<403&&Math.abs(lx-river9(lz,Math.sign(lx)))<16)return lx>0?'Jade River':'Amber River';
 return 'Lake '+capital9(x,z).village
}
function levelLand9(x,z,h){
 if(!land9())return h;
 let p=place9(x,z,18);
 if(p){let r=Math.max(Math.abs(x-p.x),Math.abs(z-p.z));if(!p.v&&z>p.z+40)r=Math.min(r,57+Math.max(0,Math.abs(x-p.x)-61,z-p.z-123));return h*smooth(clamp((r-p.r)/18,0,1))}
 if(Math.hypot(x,z)>850)h+=outer12(x,z).elevation*smooth(clamp((Math.hypot(x,z)-850)/560,0,1));h+=range9(x,z);if(mountainZone9(x,z))return h;let d=shore9(x,z);
 if(dock9(x,z))return .48;
 if(d<=0)return Math.max(-1.26,d*.31);
 return mix(.029*d,Math.max(h,.4),smooth(clamp(d/22,0,1)))
}
function route9(i,sort='city',u=0){
 if(P.vault||arena||!realms9[i])return;
 let localPort=P.ex==='port'&&P.life.port===i&&sort==='city';
 if(land9()&&continentAt14(P.x,P.z)!==continentOfKingdom14(i))return portRoute14(i);
 if(P.ex==='port'&&P.life.port!==i)return notify('Book passage to that harbor.');if(P.voy)return notify('Disembark before traveling.');
 if(P.ex&&!localPort&&!P.life.seen.includes(i*2+(sort==='village'?1:0)))return notify('Return to land or sail to that port first.');
 let p=places9[i*2+(sort==='village'?1:0)],b=buildings9[p.id].find(b=>b.u===u);
 let x=p.x,z=p.z+(p.v?4:8),angle=0,msg=p.name;
 if(sort==='shop'&&b){x=b.x;z=b.doorZ+2.5;msg=b.name+' · Use the door'}
 if(sort==='garden'){x=p.x+7;z=p.z+15;msg='Shared garden'}
 if(sort==='river'){let [dx,dz]=landShift14[i];z=Math.round((p.z-dz)/240)*240+8;x=river9(z,1)-11.9-2*Math.sin(z*.061)+dx;z+=dz;angle=-PI/2;msg='Jade River'}
 if(sort==="beach"){let c=continents14[continentOfKingdom14(i)];x=c.x;z=c.z;while(oceanCoast14(x,z)>6)z+=2;angle=PI;msg="Continental beach"}
 if(sort==='lake'){x=p.k.x-(p.k.x-landShift14[i][0]===480?94:117);z=p.k.z+(i===4?-54:5)+36;for(let j=0;j<400&&shore9(x,z)<1.5;j++)z+=.25;angle=0;msg=wetName9(x,z)}
 if(sort==='field'){x=p.x-23;z=p.z+24;msg='Gathering grounds'}
 if(['lake','river','beach','field','garden'].includes(sort)||((land9()||P.room)&&!P.life.seen.includes(p.id)&&(P.room||dist(P,p)>p.r)))return guide10({x,z,name:msg});
 move9(null,x,z,angle,msg)
}
function move9(room,x,z,angle,msg){
 if(room){let d=buildings9[room.p][room.b];room={...room,floor:room.floor||0,elevation:(room.floor||0)*rise15};x=d.x-.65;z=d.z+2.7}
 resetAction();P.ex=P.voy=null;P.room=room;P.realm='surface';P.x=x;P.z=z;
 py=floorY15();velX=velZ=vy=0;playerYaw=angle+PI;yaw=angle;pitch=.105;
 closePanel();clearWorld();
 let p=here9();if(p&&!P.life.seen.includes(p.id))P.life.seen.push(p.id);
 if(blocked(P.x,P.z,.31))for(let i=0;i<80;i++){
 let u=x+Math.sin(i*2.4)*.55*Math.sqrt(i),v=z+Math.cos(i*2.4)*.55*Math.sqrt(i);
 if(!blocked(u,v,.41)&&!water9(u,v)){P.x=u;P.z=v;py=height(u,v);break}
 }
 save(true);updateHUD();notify(msg)
}
let door9=null,shutters9={},sign9='',loc9=4,shopTab9=0;
function travelPanel9(){
 let k=realms9[loc9];
 return `<div class="bar9"><button onclick="openPanel('trades9')">Professions</button><button onclick="openPanel('explore9')">Ports & trails</button><button onclick="openPanel('pack9')">Satchel</button><button onclick="openPanel('map')">Old towns</button></div>
 ${continentPanel14()}<div class="realm9">${realms9.map(t=>`<button class="card9 ${t===k?'select9':''}" style="background-position:${t.i%3*50}% ${Math.floor(t.i/3)*50}%" onclick="loc9=${t.i};renderPanel()"><small>${t.dir}</small><strong>${t.name}</strong></button>`).join('')}</div>
 <div class="where9"><h3>${k.name} · ${k.style}</h3><p>${k.cloth} / ${k.plate} / ${k.blade}</p>
 <div class="bar9"><button class="primary" onclick="route9(${k.i})">Capital · ${k.city}</button><button onclick="route9(${k.i},'village')">Village · ${k.village}</button><button onclick="portPin10(${k.i})">${P.life.seen.includes(k.i*2)?"Port":"Mark port access"}</button></div></div>
 <div class="bar9"><button onclick="route9(${k.i},'lake')">Lake</button><button onclick="route9(${k.i},'river')">River</button><button onclick="route9(7,'beach')">Beach</button></div>
 <h3>Public buildings</h3><p>Explore on foot, ride or take a carriage. After discovering the town, use shortcuts to its doors. All visitors are welcome.</p>
 <div class="grid">${shops9.map(([s,t,a],u)=>`<button class="tile" onclick="route9(${k.i},'shop',${u})"><strong>${s}</strong><p>${a.join(' · ')||t}</p></button>`).join('')}</div>`
}
function nav9(){return '<div class="bar9"><button class="primary" onclick="openPanel(\'kingdom9\')">Kingdoms</button><button onclick="openPanel(\'trades9\')">Professions</button><button onclick="openPanel(\'pack9\')">Satchel</button></div>'}
