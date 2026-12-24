const kit10={
 Forestry:['Felling axe','Crosscut',{wood:2,ore:1}],
 Mining:['Prospector’s pick','Split vein',{wood:1,ore:2}],
 Fishing:['Casting reel','Double catch',{wood:2,flax:1}],
 Farming:['Garden hoe','Deep furrows',{wood:2,ore:1}],
 Herbalism:['Herb sickle','Seed saving',{wood:1,ore:1}],
 Beekeeping:['Bee smoker','Calm hive',{clay:2,wood:1}],
 Pottery:['Clay spade','Fine clay',{wood:2,ore:1}],
 Hunting:['Skinning knife','Clean cut',{wood:1,ore:1}],
 Cooking:['Copper pot','Batch cooking',{clay:2,ore:1}],
 Smithing:['Forge tongs','Efficient smelting',{ore:2,wood:1}],
 Weaving:['Shuttle','Twin weave',{wood:3}],Sewing:['Needle case','Paired patterns',{ore:1,flax:2}],
 Leatherworking:['Awl','Double cut',{ore:1,wood:1}],Carpentry:['Hand saw','Split boards',{ore:2,wood:1}],
 Baking:['Bread tin','Twin loaves',{ore:2}],Jewelry:['Gem loupe','Matching pieces',{gem:1,ore:1}],
 Alchemy:['Still','Distillation',{clay:2,ore:1}],Commerce:['Trade scales','Bargaining',{ore:1,wood:1}],
 Exploration:['Survey lens','Trail sense',{gem:1,wood:1}]
};
function rankTool10(t){return P.road.tools[t]||0}
function bonus10(t){return rankTool10(t)+(level9(t)>=3&&rankTool10(t)?1:0)}
function costTool10(t){return rankTool10(t)?{steel:1,board:1}:kit10[t][2]}
function buildTool10(t){
 if(!level9(t)||!Object.hasOwn(kit10,t)||rankTool10(t)===2)return;
 let c=costTool10(t);if(Object.keys(c).some(k=>qty9(k)<c[k]))return;
 for(let k in c)give9(k,-c[k]);P.road.tools[t]=rankTool10(t)+1;train9(t,1);sound('level');save(true);renderPanel()
}
function benefit10(t){
 return t==='Farming'?'Faster growth and larger harvests':t==='Hunting'?'Extra hides from beasts':t==='Commerce'?'Better market prices':t==='Exploration'?'Wider discovery radius':sources9.some(a=>a[1]===t)?'Faster gathering, lower stamina cost and extra resources':'Save materials at tool tier I. Make extra goods at tier II and trade rank 3.'
}
function toolsMenu10(){
 return `<div class="where9"><small>FIELD KIT · ${Object.keys(kit10).length} TOOLS</small><h3>Trade skills</h3><p>Learn a profession first. Make a tool with supplies from your satchel. Tools equip automatically. Raise your skill with practice and upgrade each tool with a plank and steel.</p></div><div class="bar9"><button onclick="openPanel('trades9')">Find a teacher</button><button onclick="openPanel('pack9')">Satchel</button></div>`+
 Object.entries(kit10).sort(([a],[b])=>level9(b)-level9(a)).map(([t,[name,skill]])=>{
 let rank=rankTool10(t),c=costTool10(t),u=shops9.findIndex(x=>x[2].includes(t));
 return `<div class="row9" data-filter="${(t+' '+name+' '+skill).toLowerCase()}" data-have="${+(rank<2&&level9(t)>0&&Object.keys(c).every(k=>qty9(k)>=c[k]))}"><div><small>${t.toUpperCase()} · ${level9(t)?'RANK '+level9(t):'UNTRAINED'}</small><h3>${name} ${['','I','II'][rank]}</h3><p>${skill} · ${benefit10(t)}</p>${rank<2?`<p>${Object.keys(c).map(k=>stuff9[k][0]+' '+qty9(k)+'/'+c[k]).join(' · ')}</p>`:''}</div>${rank===2?'Equipped':!level9(t)?`<button onclick="route9(${province9().i},'shop',${u})">Teacher</button>`:`<button onclick="buildTool10('${t}')" ${Object.keys(c).some(k=>qty9(k)<c[k])?'disabled':''}>${rank?'Upgrade':'Make'}</button>`}</div>`
 }).join('')
}
function gather9(a){
 if(work10||riding10()||swing||casting||P.voy?.helm)return;
 let [k,t]=sources9[a.j];
 if((a.j===4||a.j===6)&&!level9(t))return openPanel('trades9');
 if(P.life.cool[a.id]>time9())return reward10(a);
 let rank=rankTool10(t),duration=(a.j===6?2.78:a.j<2?1.69:1.06)*(rank===2?.46:rank===1?.65:1)*(1-.022*level9(t));
 work10={a,age:0,duration,rank};guard=false;lockId='';if(a.x!=null)playerYaw=bearing(P,a);
 velX=velZ=0;notify(kit10[t][rank?1:0]+' · '+(rank?'Tier '+rank:'Basic'))
}
function gripping10(){if(P.road.mounted)return !!mounted11;return !riding10()&&!water9()&&(!!work10||swingArm10.value>.51)}
function back10(m){
 let bow=P.classId==='Ranger',u=pose(m.spine,.28,.422,-.248,bow?.07:2.33,bow?-.12:1.49,bow?.67:0);
 if(bow)return pose(m.spine,0,.213,-.268,0,0,.72);
 return pose(m.spine,.25,.398,-.245,.95,-PI/2,.04)
}
function actionBlock10(cmd=attack){
 if(P.road.trip||work10)return true;
 if(P.road.mounted){mountedAttack11(cmd);return true}
 if(!P.road.drawn||swingArm10.value<1){P.road.drawn=true;swingArm10.queued=cmd;return true}
 return false
}
function drawWeapon10(){
 if(!started||modal||work10||swing||casting||guard)return;
 if(riding10()){ride10.fast=!ride10.fast;return}
 P.road.drawn=!P.road.drawn;swingArm10.queued=false;sound('strike')
}
function actionPose10(m,o,strike,guardOn){
 if(strike||casting||guardOn)return;
 let f=swingArm10.value,w=work10;
 if(w){
 let j=w.a.j,u=clamp(w.age/w.duration,0,1),fish=j===6,hit=1-Math.pow(Math.abs(Math.cos(u*2*PI)),3);
 let h=fish?clamp(u*4,0,1)-.3*Math.sin(u*PI):hit;
 for(let n=0;n<2;n++){
 let s=n*2-1;
 let a=pose(m.spine,s*.249*m.cfg.wide,.416,0,-(fish?1.93-h*.92:1.88-h*1.54),s*(n?-.46:-.16),s*.11);
 let b=pose(a,0,-.323,0,-.85+.46*h),c=pose(b,0,-.321,0,.47+.17*h);
 m.arms[n]=[a,b,c]
 }
 m.blade=pose(m.arms[0][2],0,0,0,fish?-1.34+h*1.15:-1.86+2.01*h,.12,0);return
 }
 if(f>0&&f<1){
 let q=Math.sin(f*PI)**1.35;
 let a=pose(m.spine,-.249*m.cfg.wide,.42,0,-.127-2.78*q,-.14,-.124-.34*q);
 let b=pose(a,0,-.323,0,-.37-1.29*q),c=pose(b,0,-.321,0,.22+.86*q);
 m.arms[0]=[a,b,c];m.blade=pose(c,0,0,0,.475-1.47*q,-.19-.59*q);
 }else if(f===1){
 let ranged=P.classId==='Ranger'||P.classId==='Arcanist';
 m.blade=pose(m.arms[0][2],0,0,0,P.classId==='Ranger'?.02:ranged?-.73:.32-.28*m.v,-.26-.17*m.v,-.11)
 }
}
const toolModels10=Array.from({length:9},(_,j)=>meshFrom(b=>{
 b.mat=3;let rod=j===6;
 cord(b,[[0,0,-.17],[0,0,.28],[0,0,rod?1.28:.56],[0,rod?-.13:0,rod?2.41:.76]],[.034,.031,.022,rod?.006:.024],rope9,10);
 b.mat=5;
 if(j===1){cord(b,[[-.42,-.13,.52],[-.26,-.066,.63],[0,0,.67],[.26,-.066,.63],[.42,-.13,.52]],[.008,.058,.079,.055,.005],steel,10)}
 else if(j===0){box9(b,5,steel,0,.05,.659,.098,.29,.189);box9(b,5,brass,0,.21,.661,.063,.107,.31)}
 else if(j===7){box9(b,5,steel,0,-.1,.65,.26,.26,.045)}else if(j===8){b.cone(0,-.11,.32,.164,.178,.27,iron);cord(b,[[0,-.05,.39],[0,.08,.72]],.038,iron)}else if(rod){b.sphere(.076,0,.179,.051,.116,.116,brass);cord(b,[[0,-.13,2.41],[0,-.79,2.96],[0,-2.1,3.37]],.004,chalk9)}
 else b.sphere(0,0,.65,.16,.034,.215,steel)
}));
function drawTool10(m){draw(toolModels10[work10.a.j],m.blade,work10.rank===2?[1.41,1.12,.87]:white)}

function transfer10(m){
 let f=P.road.mounted&&mounted11?1:water9()||riding10()?0:clamp((swingArm10.value-.26)/.36,0,1);
 if(f>=1)return m.blade;
 let a=back10(m);if(f<=0)return a;
 // Rotate from the harness toward the palm, maintaining orthogonal weapon axes.
 let k=smooth(f),b=m.blade;
 let blend=i=>[0,1,2].map(j=>mix(a[i+j],b[i+j],k));
 let z=unit(blend(8)),x=unit(cross(blend(4),z)),y=cross(z,x);
 return new Float32Array([...x,0,...y,0,...z,0,...blend(12),1])
}
