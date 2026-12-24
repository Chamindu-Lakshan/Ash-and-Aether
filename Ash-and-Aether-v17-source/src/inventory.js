function starter(){
 return {worn:[0,0,0,0,0,0],owned:[1,1,1,1,1,1],made:0,skill:0,spark:0,leather:0,chapter:0,orders:0,orderDay:0,legacy:'',name:'',rune:'',guild:'',rank:0,town:'',crew:[],income:1,raid:0,token:0,blueprint:false}
}
function restoreKit(s,next){setupSave8(s,next);load9(s,next);load10(s,next);next.journey=cleanJourney11(s.journey);restore12(s,next);
 next.body=['A','B','C','D'].includes(s.body)?s.body:'A';
 next.stature=clamp(Number(s.stature)||100,90,112);
 next.muscle=clamp(Number(s.muscle)||100,80,122);
 let q=starter(),src=s.kit;
 if(!src){
 q.worn=[Math.min(2,Math.max(0,(s.weapon||1)-1)),2,2,2,s.helm==='Crown'?4:0,2];
 q.owned=q.worn.map(n=>1|1<<n);q.blueprint=s.quest>0;q.skill=Math.min(50,Math.max(0,(s.weapon-1)*10)||0);
 }else{
 for(let k in q)if(typeof q[k]==='number'&&Number.isInteger(src[k]))q[k]=clamp(src[k],0,10000000);
 for(let k of ['name','guild'])q[k]=String(src[k]||'').trim().slice(0,24);
 q.worn=q.worn.map((n,i)=>[0,1,2,3,4].includes(src.worn?.[i])?src.worn[i]:0);
 q.owned=q.owned.map((n,i)=>1|1<<q.worn[i]|(src.owned?.[i]&31));
 q.chapter=Math.min(q.chapter,10);q.rank=Math.min(q.rank,3);q.blueprint=!!src.blueprint;
 q.legacy=['maker','keeper'].includes(src.legacy)?src.legacy:'';
 q.rune=['frost','flame','tide'].includes(src.rune)?src.rune:'';
 q.town=['wood','snow','gold'].includes(src.town)?src.town:'';
 q.crew=Object.keys(next.bonds||{}).filter(id=>Array.isArray(src.crew)&&src.crew.includes(id)).slice(0,3)
 }
 next.kit=q;
}
const slots6=['Weapon','Outfit','Hands','Boots','Head','Cloak'],grades6=['Beginner','Uncommon','Rare','Epic','Legendary'],sets6=['Apprentice','Greenwood','Kingsguard','Nightfall','Sunforged'];
const colors6=['#d7cbbb','#8bdfb0','#83caff','#e0a3ff','#ffd375'];
const basics6=['Practice','Linen shirt','Bare hands','Work boots','Uncovered','No cloak'];
const names6=[['Mallet','Oak sword','Elm bow','Ash branch'],['Trailbreaker','Fang','Windstring','Briar rod'],['Anvil of Oaths','Blueguard','Hawkeye','Moonstone'],['Riftbreaker','Crimson Fang','Wyrmspine','Ash Oracle'],['Dawn Bell','Daybreak','Sky Piercer','Solstice']];
let slot6=1,fit6=null,gearNote='',forgeNote='',haul='',forgePage=0;
function icon6(i){return '<i class="art6" aria-hidden="true" style="background-position:'+((i%4)*100/3)+'% '+(Math.floor(i/4)*100/3)+'%"></i>'}
function item6(i,t){
 if(i===4&&!t&&P.helm==='Knight'&&fit6===null)return 'Knight helm';if(!i)return t===4&&P.kit.name?esc(P.kit.name):names6[t][['Artificer','Vanguard','Ranger','Arcanist'].indexOf(P.classId)];
 if(!t)return basics6[i];
 return sets6[t]+' '+['',t===1?'jacket':'plate',t===1?'wraps':'gauntlets','boots',t===1?'band':'diadem','cape'][i]
}
function image6(i,t){return icon6(i===0?{Artificer:4,Vanguard:5,Ranger:6,Arcanist:7}[P.classId]:i===1?Math.min(t,3):[0,0,9,8,10,11][i])}
function has6(i,t){return !!(P.kit.owned[i]&(1<<t))}
function lookSlots(){let a=P.kit.worn;if(modal==='inventory'&&fit6!==null){a=a.slice();a[slot6]=fit6}return a}
function set6(a){let t=0,n=0;for(let i=1;i<=4;i++){let k=a.filter(v=>v===i).length;if(k>=n){n=k;t=i}}return {t,n}}
function bonuses6(a=P.kit.worn){
 let [w,o,g,f,h,c]=a,{n,t}=set6(a),k=P.kit;
 return {atk:(P.life.wear[2]>=0?6:0)+w*6+g*2+(n>=4?6:0)+(k.rune==='flame'?7:0)+(k.legacy==='maker'?4:0),hp:(P.life.wear[0]>=0?10:0)+o*8+c*4+(n>=2?18:0)+(k.legacy==='keeper'?25:0),mp:(qty9('ring')?8:0)+h*6+(k.rune==='tide'?18:0),def:Math.min(50,(P.life.wear[1]>=0?5:0)+o*5+h*2+g+(n===6?5:0)+(k.rune==='frost'?6:0)),speed:f*.14,drain:n===6?2:0}
}
function stat6(i,t){return !t?'No gear bonus':['+'+t*6+' attack','+'+t*8+' HP · '+t*5+'% defense','+'+t*2+' attack · '+t+'% defense','+'+(t*.14).toFixed(2)+' speed','+'+t*6+' MP · '+t*2+'% defense','+'+t*4+' HP'][i]}
function access6(t){let q=P.kit;return [true,q.blueprint||P.quest>0,won('camp')||P.quest>=2,seals.some(won),!!q.legacy&&P.advanced&&P.visited.includes('ash')][t]}
function recipe6(i,t){
 let q=P.kit,factor=i<2?1:.63;
 return {ore:Math.ceil([0,2,4,7,10][t]*factor),leather:i?[0,1,1,2,2][t]:0,spark:[0,0,1,2,3][t],gold:Math.round([0,12,28,55,90][t]*factor*(q.rank>=2?.8:1))}
}
function cost6(c){return Object.entries(c).filter(([,v])=>v>0).map(([k,v])=>v+' '+({ore:'ore',leather:'hide',spark:'shards',gold:'gold'})[k]).join(' · ')}
function canPay6(c){return Object.entries(c).every(([k,v])=>(k in P.kit?P.kit:P)[k]>=v)}
function spend6(c){for(let [k,v] of Object.entries(c))(k in P.kit?P.kit:P)[k]-=v}
function done6(msg){
 P.hp=Math.min(P.hp,maxHP());P.mp=Math.min(P.mp,maxMP());gearNote=msg;save(true);renderPanel();updateHUD()
}
function inspect6(i,t=null){
 if(modal!=='inventory')openPanel('inventory');
 slot6=i;fit6=t;gearNote='';portrait=i===4;spin=i===5?PI-.42:i===0?.74:.24;
 $('inspect').querySelector('button:nth-child(2)').textContent=portrait?'Full body':'Portrait';renderPanel()
}
function equip6(i,t){
 if(!has6(i,t))return;
 if(i===4)P.helm='Open';
 P.kit.worn[i]=t;fit6=null;sound('level');done6('Equipped '+item6(i,t))
}
function craft6(i,t){if(i<2&&t)return charge12(i,t);
 if(!t||has6(i,t)||!access6(t))return;
 let c=recipe6(i,t),q=P.kit;if(!canPay6(c))return;
 spend6(c);q.owned[i]|=1<<t;q.made++;emit11('craft',item6(i,t));q.skill+=6*t;
 if(t===4&&!i)q.name=String($('signature6')?.value||'').trim().slice(0,24);
 exp(10*t);equip6(i,t)
}
function unmake6(i,t){
 let q=P.kit;if(!t||q.worn[i]===t||!has6(i,t))return;
 q.owned[i]&=~(1<<t);let n=Math.ceil(recipe6(i,t).ore*.5);P.ore+=n;q.spark+=t>=2?1:0;if(!i&&t===4)q.name='';
 fit6=null;done6('Reclaimed '+n+' ore'+(t>=2?' and 1 shard':''))
}
function dye6(key,color){if(['armor','cape'].includes(key)&&/^#[a-f0-9]{6}$/i.test(color)){P[key]=color;save(true)}}
function bundle6(key){
 if(tempering)return;
 let price={leather:12,spark:32,ore:15}[key];if(!price||P.gold<price)return;
 P.gold-=price;if(key==='ore')P.ore+=2;else P.kit[key]++;done6('Materials added')
}
function supplies6(){
 return '<div class="resources6">'+P.gold+' gold &nbsp; · &nbsp; '+P.ore+' ore &nbsp; · &nbsp; '+P.kit.leather+' hide &nbsp; · &nbsp; '+P.kit.spark+' shards</div>'
}
function buy6(){return '<div class="tools6">'+[['ore','2 ore',15],['leather','1 hide',12],['spark','1 shard',32]].map(([k,s,n])=>`<button class="small" onclick="bundle6('${k}')" ${P.gold<n||tempering?'disabled':''}>Buy ${s} · ${n}g</button>`).join('')+'</div>'}
function nav6(){
 return '<div class="tools6">'+[['inventory','Gear'],['forge','Forge'],['book','Story'],['hall','Guild']].map(([k,n])=>`<button class="small ${k===modal?'active':''}" onclick="openPanel('${k}')">${n}</button>`).join('')+'</div>'
}
function kitPanel(){
 let q=P.kit,i=slot6,w=q.worn,t=fit6??w[i],a=lookSlots(),z=bonuses6(a),old=bonuses6(),set=set6(a),cost=recipe6(i,t);
 let why=['','Finish training and speak to Rowan.','Win the camp hunt or reach Three broken oaths.','Win a royal seal.','Choose a smith path in Story, advance your class and visit Emberfall.'][t];
 let diff=(n,k)=>n===k?'':(n>k?' +':' ')+(n-k);
 return packHead182()+`<div class="stats6"><span>ATK <b>${atk()}${diff(z.atk,old.atk)}</b></span><span>DEF <b>${old.def}${diff(z.def,old.def)}%</b></span><span>HP <b>${maxHP()}${diff(z.hp,old.hp)}</b></span><span>MP <b>${maxMP()}${diff(z.mp,old.mp)}</b></span></div>
 <details class="edit7"><summary>Body settings</summary>
 <div class="row physique7">${shapeMenu12()}<label class="field">Build<select onchange="P.body=this.value;save(true)">${['Athletic','Slender','Powerful','Balanced'].map((label,i)=>`<option value="${'ABCD'[i]}" ${P.body==='ABCD'[i]?'selected':''}>${label}</option>`).join('')}</select></label>
 ${['stature','muscle'].map((key,i)=>`<label class="field"><span>${i?'Muscle':'Height'} <output>${P[key]}%</output></span><input type="range" min="${i?80:90}" max="${i?122:112}" value="${P[key]}" oninput="P.${key}=+this.value;this.previousElementSibling.querySelector('output').textContent=this.value+'%'" onchange="save(true)"></label>`).join('')}</div></details>
 <h4 class="hint182">1 &nbsp; Choose an equipment slot</h4><div class="slots6">${slots6.map((s,j)=>`<button title="${item6(j,w[j])}" onclick="inspect6(${j})" class="${i===j?'picked':''}" style="--r:${colors6[w[j]]}">${image6(j,w[j])}<span>${s}</span></button>`).join('')}</div>
 <h4 class="hint182">2 &nbsp; Preview a tier</h4><div class="rank6">${sets6.map((s,k)=>`<button style="--r:${colors6[k]}" onclick="inspect6(${i},${k})" class="${t===k?'picked':''}">${['Base','I','II','III','IV'][k]}<small>${w[i]===k?'Worn':has6(i,k)?'Owned':access6(k)?'Recipe':'Locked'}</small></button>`).join('')}</div>
 <article class="item6" style="--r:${colors6[t]}"><div class="line6">${image6(i,t)}<div><small>${grades6[t]} · ${w[i]===t?'EQUIPPED':has6(i,t)?'OWNED':'PREVIEW'}</small><h3>${item6(i,t)}${i===0?' +'+P.weapon:''}</h3><p>${stat6(i,t)}</p></div></div>
 ${t===w[i]&&!(i===4&&P.helm==='Knight'&&!t)?`<p>${t?sets6[t]+' set · '+a.filter(v=>v===t).length+'/6':'Choose a rank above to try it on.'}</p>`:has6(i,t)?`<div class="row"><button class="primary" onclick="equip6(${i},${t})">Equip</button>${t?`<button onclick="this.textContent='Confirm salvage';this.onclick=()=>unmake6(${i},${t})">Salvage</button>`:''}</div>`:access6(t)?`<p>${cost6(cost)}</p>${t===4&&i===0?'<input id="signature6" placeholder="Name your masterpiece" maxlength="24">':''}<button class="primary" onclick="craft6(${i},${t})" ${canPay6(cost)?'':'disabled'}>Craft & equip</button>`:`<p>Recipe locked · ${why}</p>`}
 ${gearNote?'<p class="gold6">'+gearNote+'</p>':''}
 </article>${supplies6()}${buy6()}
 <div class="tools6"><button class="small" onclick="wearBest6()">Best owned</button><button class="small" onclick="changeKit6(${t})" ${q.owned.every((_,j)=>has6(j,t))?'':'disabled'}>Full set</button><button class="small" onclick="changeKit6(0)">Beginner</button></div>
 <p class="caption6">Matching pieces · 2 grant 18 HP, 4 add 6 attack, 6 add 5% defense and heal 2 HP per hit.</p>
 <div class="tools6"><label>Cloth <input type="color" value="${P.armor}" oninput="dye6('armor',this.value)"></label><label>Cape <input type="color" value="${P.cape}" oninput="dye6('cape',this.value)"></label><button class="small" onclick="resetDye6()">Reset dye</button><button class="small" onclick="openPanel('system')">Stats</button></div>
 ${nav6()}`
}
function studio6(){return modal==='creation'||modal==='inventory'}
function enterFit6(){resetLab7();
 slot6=1;fit6=null;portrait=false;spin=.24;gearNote='';
 $('inspect').querySelector('button:nth-child(2)').textContent='Portrait';
 document.body.classList.add('creating');$('modal').classList.add('creation');resize()
}
function leaveFit6(){fit6=null;clearCreation()}
function wearBest6(){
 P.kit.worn=P.kit.owned.map((n,i)=>[4,3,2,1,0].find(t=>has6(i,t)));P.helm='Open';fit6=null;done6('Highest owned ranks equipped')
}
function changeKit6(t){
 if(![0,1,2,3,4].includes(t)||!P.kit.owned.every((_,i)=>has6(i,t)))return;
 P.helm='Open';P.kit.worn.fill(t);fit6=null;sound('level');done6(t?'Wearing the full '+sets6[t]+' set':'Back in your beginner clothes')
}
function resetDye6(){
 P.armor='#d9c7ae';P.cape='#8f2031';done6('Dyes restored')
}
function visit6(){
 let t=city(P.kit.town);if(!t)return;
 travel(t.id);P.x=t.x+6;P.z=t.z+13;py=height(P.x,P.z);yaw=PI;playerYaw=0;save(true);notify(P.kit.guild+' · Workshop')
}
function aura6(){
 return ({tide:[.4,1,.72],flame:[1,.32,.11],frost:[.41,.77,1]})[P.kit.rune]||finishes[P.kit.worn[0]][4]
}
function echo6(){
 return P.kit.skill>=65&&P.relics.length>0&&!!P.kit.rune
}
function sigil6(a){
 let k=P.kit.rune;
 if(!k)return;
 let color=aura6();
 burst(a,color,14);
 if(!echo6())return;
 if(k==='tide'){P.hp=Math.min(maxHP(),P.hp+15);P.mp=Math.min(maxMP(),P.mp+8);feedback(a,'Lifebloom')}
 else if(k==='frost'){a.stun=Math.max(a.stun||0,a.boss?.38:1.42);a.wind=0;feedback(a,'Stillwater')}
 else{
 fx.push({x:a.x,z:a.z,t:.47,color,r:3.8});
 for(let v of actors)if(v!==a&&v.kind==='enemy'&&targetable(v)&&dist(a,v)<3.8&&clearLine(a,v))hit(v,Math.round(atk()*.62));
 feedback(a,'Wildfire')
 }
}
function hidden6(){
 let q=P.kit;
 return `<div class="item6"><div class="line6">${icon6(12)}<div><small>SECRET TECHNIQUE · ${echo6()?'ACTIVE':'LOCKED'}</small><h3>Echo of the first smith</h3></div></div><p>Reach 65 proficiency, recover a ruin relic and socket a rune. Power strikes then trigger Wildfire (nearby damage), Stillwater (stun), or Lifebloom (+15 HP and +8 MP).</p><p>${Math.min(65,q.skill)} / 65 proficiency · ${P.relics.length?'Relic recovered':'Find a relic'} · ${q.rune||'No rune'}</p><button class="small" onclick="findRuin()" ${arena?'disabled':''}>Track relic</button></div>`
}
