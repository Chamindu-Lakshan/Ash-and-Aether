const realms=[{id:'surface',name:'The Mortal Realms'},{id:'abyss',name:'The Ember Below'}];
const towns=[{id:'camp',name:'Dawnwatch Training Camp',kingdom:'Aurelian March',x:0,z:0,realm:'surface',desc:'Learn combat, crafting and exploration.'},{id:'gold',name:'Highcrown',kingdom:'Kingdom of Aurelia',x:180,z:-170,realm:'surface',desc:'Royal city, smiths, merchants and scholars.'},{id:'wood',name:'Verdant Reach',kingdom:'Sylvan Dominion',x:-210,z:-150,realm:'surface',desc:'Forest city of rangers and herbalists.'},{id:'snow',name:'Frostgate',kingdom:'Ironpeak Kingdom',x:210,z:220,realm:'surface',desc:'Mountain fortress and elite duels.'},{id:'ash',name:'Emberfall',kingdom:'Nether Dominion',x:0,z:0,realm:'abyss',desc:'Demon realm settlement and greater beasts.'}];
const classDefs={Artificer:{hp:120,mp:85,atk:23,speed:7,skills:['Forge strike','Steel arc','Anvil burst'],icons:['◆','✦','⚒'],adv:'Runesmith'},Vanguard:{hp:175,mp:55,atk:26,speed:6.3,skills:['Shield blow','Cleave','War cry'],icons:['▣','◈','✦'],adv:'Dreadknight'},Ranger:{hp:105,mp:90,atk:22,speed:8.1,skills:['Piercing shot','Volley','Windstep'],icons:['➶','✧','◇'],adv:'Stormwarden'},Arcanist:{hp:95,mp:140,atk:27,speed:6.7,skills:['Ember bolt','Frost nova','Starfall'],icons:['✺','❄','✷'],adv:'Aether Sage'}};
const mkState=()=>({seals192:0,deed192:-1,lift191:0,deed191:-1,seal191:0,walk19:0,profile:profile12(),kit:starter(),life:life9(),road:roadState10(),journey:journey11(),ex:null,voy:null,room:null,name:'Aren',body:'A',race:'Human',vault:null,depths:[],stature:100,muscle:100,hair:'#382a22',skin:'#c7946d',armor:'#d9c7ae',classId:'Artificer',advanced:false,level:1,xp:0,gold:85,ore:4,herb:0,essence:0,weapon:1,hp:120,mp:85,sta:100,x:0,z:12,realm:'surface',quest:0,training:0,kills:0,points:0,stats:{Power:0,Agility:0,Vitality:0,Focus:0},skills:[0,0,0],bonds:{},spouse:null,day:1,time:9.3,visited:['camp'],log:[],claimed:[],deaths:0,ending:'',relics:[],relic0:0,relic1:0,relic2:0,perks:0,craft:0,rematches:0,jobStart:-1,jobNeed:0,jobDay:0,tonics:3,face:0,cut:0,beard:0,helm:'Open',cape:'#8f2031'});
let P=mkState(),started=false,modal='',yaw=0,pitch=.088,camDistance=4.85,playerYaw=PI,velX=0,velZ=0,vy=0,py=0,attackT=0,dodgeT=0,guard=false,cool=[0,0,0],lastAttack=0,worldTime=0,noticeT=0,near=null,activeNpc=null;
const KEY='ash-aether-realms-19.3.6';
if(saved())$('continue').classList.remove('hidden');
const maxHP=()=>classDefs[P.classId].hp+bonuses6().hp+(P.race==='Human'?10:P.race==='Stonekin'?34:0)+(P.depths.includes(0)?15:0)+(P.level-1)*13+P.stats.Vitality*12+8*P.relic0+(perk(4)?45:0)+(P.ending==='light'?70:0),maxMP=()=>classDefs[P.classId].mp+bonuses6().mp+(P.race==='Sylvan'?20:0)+(P.depths.includes(1)?15:0)+(P.level-1)*6+P.stats.Focus*10+5*P.relic1,atk=()=>forgePower12()+classDefs[P.classId].atk+bonuses6().atk+(P.race==='Drakeborn'?5:0)+(P.depths.includes(2)?8:0)+P.weapon*5+(arena?.raid?P.kit.crew.length*5:0)+P.stats.Power*3+(P.level-1)*2+(P.advanced?15:0)+P.craft*3+2*P.relic2+(P.ending==='ember'?22:0),xpGoal=()=>Math.floor(balance11.xp*Math.pow(balance11.growth,P.level-1));
function townNear(x,z,r=P.realm){
 if(P.ex||P.room||P.vault)return null;
 let best=null,limit=42*42;
 for(let town of towns){
 if(town.realm!==r)continue;
 let d=(x-town.x)**2+(z-town.z)**2;
 if(d<limit){best=town;limit=d}
 }
 return best
}
function height(x,z){let q=region192(x,z);if(q)return ground192(q,x,z);if(city191(x,z))return relief191(x,z,x>=312&&x<=648&&z>=-408&&z<=504?0:rawHeight191(x,z));return rawHeight191(x,z)}
function rawHeight191(x,z){if(P.ex||P.vault)return 0;let n=noise(x*.013,z*.013,1),h=(n-.41)*15+(noise(x*.042,z*.042,8)-.5)*2.2+Math.pow(noise(x*.006,z*.006,12),4)*18;for(let t of towns){if(t.realm!==P.realm)continue;let d=(x-t.x)**2+(z-t.z)**2;if(d<54*54)h*=smooth(clamp((Math.sqrt(d)-29)/25,0,1));}return P.realm==='abyss'?h*1.12:oceanCoast14(x,z)<-8?Math.max(-8,oceanCoast14(x,z)*.07):landHeight10(x,z,frontierHeight18(x,z,levelLand9(x,z,h)))}
function biome(x,z){let q=region192(x,z);if(q)return district192(q,x,z);if(city191(x,z))return ward191(x,z).name;if(P.ex)return sceneName9();if(P.room)return room9().name;let site=place9(x,z);if(site)return site.name;if(shore9(x,z)<4)return wetName9(x,z);if(P.vault)return vaults8[P.vault.id].name;return townNear(x,z)?.name||frontierAt18(x,z)?.a.name||zones8[zone8(x,z)][0]}
function terrainColor(x,z,h){let q=region192(x,z);if(q)return fieldFloor192(q,x,z)?hex(0xb69c7c):pigments192[q.k.i][4];if(ready192&&land9()&&linksAt192(x,z)<3.8)return hex(0xb79a77);return soil17(x,z)||roadColor10(x,z)|| frontierColor18(x,z,h)||mountainTint9(x,z,h)||shoreGround9(x,z)||soil12(x,z,h)}

// V18 frontier prototype. Smooth radial envelopes preserve chunk seams.
const frontier18=[
 {name:'Sunsea Downs',x:-145,z:-562,r:148,type:'grass'},
 {name:'Poppy Reach',x:166,z:-562,r:147,type:'flower'},
 {name:'Crown of Ice',x:0,z:-3310,r:255,type:'mountain'},
 {name:'Redwall Cut',x:-1504,z:-62,r:222,type:'canyon'},
 {name:'Wyrm Hollow',x:752,z:165,r:136,type:'pit'}
];
function frontierAt18(x,z){
 if(!land9())return null;
 for(const a of frontier18){const u=x-a.x,v=z-a.z;
  if(u*u+v*v>=a.r*a.r)continue;
  const d=Math.sqrt(u*u+v*v)/a.r;
  return {a,d,w:1-smooth(clamp((d-.55)/.45,0,1))}}
 return null
}
function frontierHeight18(x,z,h){
 const f=frontierAt18(x,z);if(!f||shore9(x,z)<24||place9(x,z,24)||estate17(x,z,20))return h;
 const {a,d,w}=f,u=x-a.x,v=z-a.z;
 let t=h;
 if(a.type==='grass'||a.type==='flower')t=5+2*Math.sin(u*.024)+1.8*Math.cos(v*.019);
 if(a.type==='mountain'){
  // Warp the spine at two scales so the ridge changes direction along the pass.
  const axis=u*.82+v*.57+12*(noise(x*.04,z*.04,31)-.5);
  const crest=1-Math.abs(Math.sin(axis*.031));
  const crags=1-Math.abs(2*noise(x*.084,z*.084,32)-1);
  t=h+83*Math.pow(1-d,1.3)+19*crest+6*crags+8*(noise(x*.03,z*.03,33)-.5);
 }
 if(a.type==='pit')t=h-48*Math.pow(Math.max(0,1-d*d),2);
 if(a.type==='canyon')t=h-32*Math.exp(-Math.pow((v-16*Math.sin(u*.025))/24,2));
 return mix(h,t,w*smooth(clamp((shore9(x,z)-24)/24,0,1)))
}
function frontierColor18(x,z,h){
 const f=frontierAt18(x,z);if(!f||shore9(x,z)<24||place9(x,z,24)||estate17(x,z,20))return;
 const c={grass:0x879b49,flower:0x76934e,mountain:0x838b86,pit:0x927a60,canyon:0xb18060}[f.a.type];
 const base=soil12(x,z,h),t=hex(c),w=f.w;
 if(f.a.type==="mountain"){
  const snow=smooth(clamp((h-50+12*(noise(x*.08,z*.08,18)-.5))/30,0,1));
  hex(0xf2f6fc).forEach((v,i)=>t[i]=mix(t[i],v,snow));
 }
 return base.map((v,i)=>mix(v,t[i],w*.85))
}
