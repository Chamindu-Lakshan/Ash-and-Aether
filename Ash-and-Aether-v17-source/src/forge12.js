const fixtures12=['Furnace','Anvil','Quench trough','Grindstone'];
const stations12=[...towns,...places9.filter(p=>!p.v)].flatMap(t=>fixtures12.map((f,i)=>({
 x:t.x+(t.k?-15:-7)+i*3.15,z:t.z+(t.k?-8:-10),realm:t.realm||'surface',name:(t.city||t.name)+' · '+f,label:f,kind:'shop',station:i
})));
const stations3D12=fixtures12.map((f,i)=>meshFrom(b=>{
 let block=(m,c,x,y,z,w,h,d)=>box9(b,m,c,x,y,z,w,h,d);
 if(i===0){
 b.mat=4;b.cone(0,0,0,.88,.71,1.5,iron,16);b.cone(0,1.5,0,.73,.35,.5,iron,16);b.cone(0,2,0,.36,.31,.85,iron,16);
 for(let j=0;j<7;j++)b.cone(0,j*.24,0,.89-j*.027,.89-j*.027,.04,black,16);
 block(4,black,0,.81,.715,1.02,.81,.25);block(6,hex(0xff6621),0,.77,.852,.86,.6,.03);
 for(let j=0;j<6;j++)block(5,iron,j*.15-.38,.62,.875,.028,.45,.033)
 }else if(i===1){
 b.mat=3;b.cone(0,0,0,.48,.39,.61,oak9,14);block(5,iron,0,.8,0,.55,.46,.37);block(5,steel,0,1.03,0,1.15,.19,.53);
 cord(b,[[.5,1,0],[.82,1,0],[1.04,1.06,0]],[.16,.104,.01],steel)
 }else if(i===2){
 block(3,oak9,0,.33,0,1.8,.59,.88);block(.37,hex(0x4ab1be),0,.64,0,1.65,.04,.72);
 for(let j of [-1,1]){block(3,hide,0,.67,j*.42,1.81,.15,.08);block(5,iron,j*.62,.36,0,.093,.73,.91)}
 }else{
 b.sphere(0,.82,0,.53,.53,.15,hex(0xb3ad9e),20,18);
 for(let j of [-1,1])block(3,oak9,0,.45,j*.24,.16,.9,.14);
 block(5,iron,0,.83,0,.11,.11,.9);block(3,oak9,.15,.82,.44,.37,.1,.12)
 }
}));
function fixturesNear12(){return P.room||P.ex||P.vault||arena?[]:stations12.filter(t=>t.realm===P.realm&&dist(t,P)<48)}
function at12(i){return !riding10()&&fixturesNear12().some(t=>t.station===i&&dist(t,P)<2.34)}
function near12(){
 if(!started||riding10()||work10||arena)return;
 let a=fixturesNear12().sort((a,b)=>dist(P,a)-dist(P,b))[0];
 if(a&&dist(P,a)<2.25)return {...a,kind:'station',name:a.label,action9:()=>openPanel('forge')}
}
function nextStation12(){
 let b=P.profile.billet;if(!b)return 0;
 return b.stage==='shape'&&b.peak>=625&&b.temp>=460?1:b.stage==='quench'&&b.temp>=430?2:b.stage==='finish'?3:0
}
function findStation12(i=nextStation12()){
 if(P.room||P.ex||P.vault||arena)return notify('Return to the overworld to track a smithy.');
 let s=stations12.filter(q=>q.realm===P.realm&&q.station===i).sort((a,b)=>dist(P,a)-dist(P,b))[0];
 closePanel();waypoint=P.road.pin={x:s.x,z:s.z+1.1,name:s.label};aimRoute();save(true);notify('Tracking '+s.name)
}
function restoreForge12(v,p){
 function valid(b){return b&&['shape','quench','draw','finish'].includes(b.stage)&&[b.temp,b.peak,b.slag,b.carbon,b.flaws,b.tier,b.slot].every(x=>Number.isFinite(x)&&x>=0&&x<=1000)&&Number.isInteger(b.tier)&&b.tier<=4&&[0,1].includes(b.slot)&&['','oil','water','brine'].includes(b.medium)&&Array.isArray(b.strikes)&&b.strikes.length<=4&&b.strikes.every(x=>[0,1,2].includes(x))}
 if(valid(v.billet))p.billet=v.billet;
 for(let [k,b] of Object.entries(v.forgeHistory||{}))if(/^[01]-[0-4]$/.test(k)&&valid(b)&&Number.isFinite(b.quality))p.forgeHistory[k]=b
}
function charge12(slot=0,tier=0){
 let p=P.profile,c=tier?recipe6(slot,tier):{ore:3+P.weapon,gold:15+P.weapon*12};
 if(p.billet||!canPay6(c)||tier&&(!access6(tier)||has6(slot,tier)))return;
 if(!at12(0)){gearNote='Start this piece at a furnace. Open F to track the nearest one.';return openPanel('forge')}
 let name=String($('signature6')?.value||'').trim().slice(0,24);
 spend6(c);p.billet={slot,tier,name,stage:'shape',temp:270,peak:270,carbon:.45,flaws:0,slag:4,strikes:[],medium:'',flux:false};
 openPanel('forge');save(true)
}
function hammerBeat12(){return .5+.49*Math.sin(performance.now()*.0045)}
function meter12(){
 let el=$('forgeBeat12');if(!el?.isConnected)return;
 function tick(){if(!el.isConnected||modal!=='forge')return;el.style.left=hammerBeat12()*100+'%';requestAnimationFrame(tick)}tick()
}
function workForge12(op,key){
 let p=P.profile,b=p.billet;if(!b||modal!=='forge'||!at12(nextStation12()))return;
 let i=nextStation12(),ok=Math.abs(hammerBeat12()-.5)<.145;
 if(i===0&&op==='flux'&&!b.flux&&qty9('clay')){give9('clay',-1);b.flux=true;b.slag=0}
 else if(i===0&&op==='stoke'&&b.stage!=='draw'){
 b.temp=Math.min(1000,b.temp+(ok?350:212));b.peak=Math.max(b.temp,b.peak);b.slag=Math.max(0,b.slag-1);b.carbon+=.025
 }else if(i===1&&op==='shape'&&[0,1,2].includes(key)){
 if(!ok||key!==[0,1,2,1][b.strikes.length])b.flaws++;
 b.strikes.push(key);if(b.strikes.length===4)b.stage='quench'
 }else if(i===2&&op==='quench'&&['water','oil','brine'].includes(key)){
 b.medium=key;b.hardness=({water:7,oil:5,brine:9})[key];b.brittleness=({water:3,oil:1,brine:5})[key];b.temp=66;b.stage='draw'
 }else if(i===0&&op==='draw'&&b.stage==='draw'){
 b.toughness=10-b.brittleness+(ok?2:0);b.stability=clamp(6-b.slag+(ok?3:0),1,10);b.stage='finish'
 }else if(i===3&&op==='finish'&&['bevel','wrap'].includes(key)){
 b.finish=key;b.quality=clamp(7-b.flaws-b.slag+Math.floor((b.peak-500)/200),1,9);
 let t=b.tier||P.kit.worn[0];p.forgeHistory[b.slot+'-'+t]=b;p.billet=null;p.wear=0;
 if(b.tier){let q=P.kit;q.owned[b.slot]|=1<<t;q.worn[b.slot]=t;q.made++;q.skill+=t*6;if(!b.slot&&t===4)q.name=String(b.name||'').slice(0,24);exp(10*t)}
 else{P.weapon++;P.kit.skill+=8;exp(20);if(b.quality>=7)P.craft++}
 checkQuest();emit11('craft','Forge');notify('Finished · quality '+b.quality+'/9')
 }else return;
 sound('strike');save(true);renderPanel()
}
function repair12(){let p=P.profile,c=Math.ceil(p.wear*.33);if(!at12(3)||!p.wear||P.gold<c||!P.ore)return;P.gold-=c;P.ore--;p.wear=0;save(true);renderPanel()}
function forgePanel(){
 let p=P.profile,b=p.billet,i=nextStation12(),q=p.forgeHistory['0-'+P.kit.worn[0]],cost=15+12*P.weapon;
 let title=b?(b.tier?item6(b.slot,b.tier):'Weapon temper'):'Weapon +'+P.weapon;
 let next=`<button class="primary" onclick="findStation12()">Track ${fixtures12[i]}</button>`;
 let act=(op,label,key='')=>`<button onclick="workForge12('${op}',${JSON.stringify(key).replaceAll('"','&quot;')})">${label}</button>`;
 let ui=!at12(i)?next:!b?`<button class="primary" onclick="charge12()" ${P.ore<3+P.weapon||P.gold<cost?'disabled':''}>Charge · ${3+P.weapon} ore + ${cost}g</button><button onclick="openPanel('inventory')">Forge new gear</button>`:i===0?(b.stage==='draw'?act('draw','Draw temper'):act('stoke','Work bellows')+(!b.flux&&qty9('clay')?act('flux','Add clay flux · 1'):'')):i===1?['Base','Middle','Tip'].map((v,j)=>act('shape',v,j)).join(''):i===2?['oil','water','brine'].map(v=>act('quench',v,v)).join(''):act('finish','Hone bevel · power','bevel')+act('finish','Wrap grip · endurance','wrap');
 return `<section class="hearth"><small>STATION · ${fixtures12[i].toUpperCase()}</small><h3>${esc(title)}</h3><p>${P.ore} ore · ${P.gold} gold · ${Math.ceil(100-p.wear)}% condition</p>
 ${b?`<p>${Math.round(b.temp)}°C · Peak ${b.peak}°C · Slag ${b.slag} · Flaws ${b.flaws}</p><progress max="1000" value="${b.temp}"></progress><p>${['Heat above 625°C. The billet cools during travel.','Strike '+['base','middle','tip','middle'][b.strikes.length]+' · '+b.strikes.length+'/4','Oil favors toughness. Brine gives hardness. Water balances both.','Choose a finish to complete the piece.'][i]}</p>${at12(i)&&i<2?'<div class="beat12"><i id="forgeBeat12"></i></div><p>Time your action inside the gold band.</p>':''}`:'<p>Charge ore with house fuel, then shape, quench, draw temper and finish. Follow the station markers. Select new weapons and armor in Gear at the furnace.</p>'}
 <div class="row">${ui}</div>${p.wear?`<button onclick="${at12(3)?'repair12()':'findStation12(3)'}">Grindstone · repair ${Math.ceil(p.wear*.33)}g + 1 ore</button>`:''}
 ${q?`<p>Provenance · ${q.peak}°C · ${q.medium} · ${q.strikes.length} strikes · socket stability ${q.stability|0} · quality ${q.quality}/9</p>`:''}</section><button onclick="buyOre()">2 ore · 15g</button>${apothecary()}`
}
function forgePower12(){
 let p=P.profile,q=p.forgeHistory['0-'+P.kit.worn[0]];
 return (q?Math.floor(q.quality/3)+(q.finish==='bevel'?2:0)+(q.hardness>=8?1:0):0)-(p.wear>85?4:0)
}
