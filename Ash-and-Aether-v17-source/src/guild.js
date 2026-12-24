const leaves6=[
 ['An unpaid bell','Rowan','Someone stole our warning bell. The bailiff weighed the chain, priced the missing bronze and billed the last apprentice on duty. That would be you. Show me three clean strikes. Then I’ll show you what I found in the ashes.','Train at the straw posts and speak to Rowan.',()=>P.quest>=1,'objective()', 'Track training'],
 ['The ledger under the anvil','Mira','The bailiff called this a book of debts. Warm the pages. See those pale lines? They’re the plans for every bell in the valley, and someone’s changed the casting marks.','Temper the practice weapon to +2. Then craft any Greenwood piece under Gear.',()=>P.weapon>=2&&P.kit.made>0,'firstCraft6()','Go to the workbench'],
 ['A howl instead of a chime','Rowan','When the wolves came I thought we had lost the warning bell for good. But one of them is wearing a little piece of it. Listen when the pack runs.','Win the Dawnwatch camp hunt. Collect the collar from the last wolf.',()=>won('camp'),"goTrial6('camp')",'Hunt the pack'],
 ['The absent maker','Mira','My master stamped his name inside that collar. They struck him off the guild register for refusing a royal order. His last page names two heirs. One hammers the edge. One keeps the hearth. Which craft will bear your name?','Choose a permanent second profession.',()=>!!P.kit.legacy,'',''],
 ['A shop without a sign','Tarin','The palace buys weapons by weight and pays by the year. A miller pays today. Can you fill one small order before the crown hears about you?','Complete one work order, then name your guild.',()=>P.kit.orders>0&&!!P.kit.guild,"openPanel('hall')",'Visit the guild'],
 ['Three false seals','The guild clerk','Three courts, three sworn statements. Each one says the bell was melted in a different city. Bring me their seals. I can prove the same hand signed all three.','Win the three royal trials and advance your combat class at level 5.',()=>seals.every(won)&&P.advanced,'objective()','Follow main quest'],
 ['The city beneath the city','Mira','There was never a theft. Every warning bell in the kingdom is still ringing, under the earth, counting the breaths of the people keeping the furnace alive. Go below. Bring their voices back.','Visit Emberfall, collect three essence and set a rune in your weapon.',()=>P.visited.includes('ash')&&P.essence>=3&&!!P.kit.rune,'runeRoute6()','Track the runes'],
 ['The last shift','Vael','Every king before me kept his hands clean. Someone had to stay below. If you mean to put out my fire, tell me whose children will be cold tonight.','Defeat Vael and choose the fate of the furnace.',()=>!!P.ending,'objective()','Face the king'],
 ['A place on the map','The three councils','A maker should have a place to set down the hammer. Raise a guild hall where the old tollhouse stood. Hire a friend, and send us a weapon with your name on it.','Recruit one resident, claim a workshop, and own a Sunforged weapon.',()=>P.kit.crew.length>0&&P.kit.rank>=2&&has6(0,4),"openPanel('hall')",'Develop the workshop'],
 ['The thirteenth stroke','Rowan','The first twelve notes rang out above the roofs. Then we heard a thirteenth, deep below the stone. The abandoned molds are walking. Bring the guild. This time the yard is ours to defend.','Win the three-wave Bellfoundry raid at Dawnwatch.',()=>P.kit.raid>0,'raid6()','Enter the raid']
];
function firstCraft6(){if(P.weapon<2)openPanel('forge');else inspect6(1,1)}
function runeRoute6(){if(!P.visited.includes('ash')||P.essence<3)objective();else openPanel('forge')}
function goTrial6(id){if(arena)return;if(home()?.id!==id)travel(id);if(home()?.id===id)openPanel('trial')}
function book6(){
 let q=P.kit,n=q.chapter,k=leaves6[n],ready=k?.[4]();
 let current=k?`<article class="page6"><div class="line6">${icon6(12)}<div><small>LEAF ${n+1} / 10 &nbsp; · &nbsp; ${k[1]}</small><h3>${k[0]}</h3></div></div>
 <blockquote>“${k[2]}”</blockquote><p>${k[3]}</p>
 ${ready?`<button class="primary" onclick="read6()">Collect ${25+n*10} gold &amp; ${1+Math.floor(n/3)} shards</button>`:n===3?`<div class="grid"><button onclick="path6('maker')">Edgesmith<br><small>+4 attack</small></button><button onclick="path6('keeper')">Hearthkeeper<br><small>+25 HP</small></button></div>`:`<button class="primary" onclick="${k[5]}" ${arena?'disabled':''}>${k[6]}</button>`}
 </article>`:`<div class="page6"><small>EPILOGUE · BELLMASTER</small><h3>A bell with no owner</h3><p>At sunrise, ${esc(q.crew[0]?P.bonds[q.crew[0]]?.name||'a friend':'Mira')} pulls the rope. Above the new doors of ${esc(q.guild)}, the bronze reads “Made by many hands.” The bailiff arrives with a bill. You hand him an apron.</p><button onclick="raid6()" ${arena?'disabled':''}>Repeat raid · Rank ${q.raid+1}</button></div>`;
 return nav6()+`<p class="caption6">THE SILENT BELL &nbsp; ◆ &nbsp; ${n} / 10 leaves recovered</p><div class="bar"><i style="width:${10*n}%;background:#e6b667"></i></div>`+current+
 `<div class="tools6"><button onclick="openPanel('journal')">Main quests</button><button onclick="openPanel('map')">Travel</button></div>`+
 leaves6.slice(0,n).map((a,i)=>`<details class="leaf6"><summary>${i+1} · ${a[0]}</summary><p>${a[1]} — ${a[2]}</p></details>`).join('')
}
function read6(){
 let q=P.kit,n=q.chapter;if(!leaves6[n]?.[4]())return;
 P.gold+=25+10*n;q.spark+=1+Math.floor(n/3);q.leather+=2;P.ore+=3;q.chapter++;
 q.blueprint=true;if(n===9){P.points+=3;q.token+=3}
 exp(35+7*n);sound('level');done6('Leaf recovered');$('modalbox').scrollTop=0
}
function path6(k){if(P.kit.chapter!==3||P.kit.legacy||!['maker','keeper'].includes(k))return;P.kit.legacy=k;read6()}
function smithTitle6(){let q=P.kit;return (q.legacy==='keeper'?'Hearthkeeper':q.legacy==='maker'?'Edgesmith':'Smith')+' · '+(q.skill>=110?'Grandmaster':q.skill>=65?'Master':q.skill>=30?'Journeyman':'Apprentice')}
function socket6(key){if(!at12(3))return findStation12(3);
 let q=P.kit;if(!['flame','tide','frost'].includes(key)||q.spark<2||!q.legacy||q.rune===key||tempering)return;
 q.spark-=2;q.rune=key;sound('level');done6('Rune set')
}
function runes6(){
 let q=P.kit;
 return `<section class="item6"><div class="line6">${icon6(14)}<div><h3>Rune socket · ${q.rune||'empty'}</h3><p>${q.legacy?'Spend 2 shards to replace the active rune.':'Unlock a second profession in Story, leaf 4.'}</p></div></div><div class="tools6">${[['flame','Flame · +7 ATK'],['frost','Frost · +6% DEF'],['tide','Tide · +18 MP']].map(([key,tag])=>`<button class="small" onclick="socket6('${key}')" ${!q.legacy||q.spark<2||q.rune===key||tempering?'disabled':''}>${tag}</button>`).join('')}</div></section>`
}
function makeOrder6(){
 let q=P.kit,h=P.day%3;
 return [['Miller’s spindle',2,0,46],['Courier’s tack',1,1,56],['Six gate hinges',3,0,62]][h]
}
function order6(){
 let q=P.kit,[name,ore,hides,gold]=makeOrder6();
 if(q.orderDay===P.day||P.ore<ore||q.leather<hides)return;
 P.ore-=ore;q.leather-=hides;q.orders++;q.orderDay=P.day;q.skill+=12;P.gold+=gold+q.rank*12;exp(45);sound('level');done6('Order delivered')
}
function found6(){
 let q=P.kit;if(q.guild||!q.orders)return;
 q.guild=($('guild6').value||'').trim().slice(0,24)||'The Copper Bells';q.rank=1;q.income=P.day;done6('Charter signed')
}
function hire6(i){
 let q=P.kit,id=Object.keys(P.bonds)[i],b=P.bonds[id];
 if(!q.guild||!b||b.value<30||q.crew.includes(id)||q.crew.length>=3||P.gold<30)return;
 q.crew.push(id);P.gold-=30;b.answer='I signed the ledger this morning. Save a place for me by the bellows.';done6('New guild member')
}
function settle6(id){if(arena)return;
 let q=P.kit;
 if(!seals.includes(id)||!won(id)||q.rank!==1||!q.crew.length||P.gold<100)return;
 P.gold-=100;q.town=id;q.rank=2;q.income=P.day;buddy=null;clearWorld();save(true);renderPanel()
}
function collect6(){
 let q=P.kit,days=Math.min(7,P.day-q.income);if(q.rank<2||days<1)return;
 q.income=P.day;P.ore+=days*q.crew.length;P.gold+=days*q.rank*12;q.spark+=days*(q.rank===3?1:0);done6('Workshop earnings collected')
}
function improve6(){if(arena)return;let q=P.kit;if(q.rank!==2||q.token<2)return;q.token-=2;q.rank=3;q.income=P.day;buddy=null;clearWorld();done6('Master foundry built')}
function hall6(){
 let q=P.kit,[name,ore,hides,gold]=makeOrder6(),hired=q.crew.length,paid=P.day===q.orderDay;
 let team=Object.entries(P.bonds).map(([id,b],i)=>`<div class="listitem"><div>${esc(b.name)} · ${esc(b.role)}<p>${b.value} trust</p></div>${q.crew.includes(id)?'<small>MEMBER</small>':`<button onclick="hire6(${i})" ${!q.guild||b.value<30||P.gold<30||hired>=3?'disabled':''}>Hire · 30g</button>`}</div>`).join('');
 return nav6()+supplies6()+`<div class="item6"><div class="line6">${icon6(15)}<div><small>GUILD RANK ${q.rank} · ${q.orders} ORDERS</small><h3>${esc(q.guild)||'Independent smith'}</h3><p>${q.town?city(q.town).name+' · '+(q.rank===3?'Master foundry':'Workshop'):'Complete an order to earn a guild charter.'}</p></div></div>
 ${!q.guild&&q.orders?'<div class="row"><input id="guild6" placeholder="Guild name" maxlength="24"><button onclick="found6()">Found guild</button></div>':''}
 ${q.rank>=2?`<p>Your workshop stands by the south road. Gear recipes cost 20% less gold. Each day yields ${q.rank*12} gold, ${hired} ore${q.rank===3?' and 1 shard':''}. Collect up to seven days at a time.</p><div class="tools6"><button onclick="collect6()" ${q.income>=P.day?'disabled':''}>Collect · ${clamp(P.day-q.income,0,7)} days</button><button onclick="visit6()">Visit</button>${q.rank===2?`<button onclick="improve6()" ${q.token<2||arena?'disabled':''}>Upgrade · 2 cores</button>`:''}</div>`:''}</div>
 <div class="item6"><small>WORK ORDER · DAY ${P.day}</small><h3>${name}</h3><p>${paid?'Delivered. Rest for tomorrow’s request.':ore+' ore'+(hides?' · 1 hide':'')+' for '+(gold+12*q.rank)+' gold and 12 proficiency'}</p><div class="tools6"><button onclick="order6()" ${paid||P.ore<ore||q.leather<hides?'disabled':''}>Deliver</button><button onclick="rest()">Rest until morning</button></div></div>`+buy6()+
 `<h3>Guild members · ${hired} / 3</h3><p>Meet residents and build 30 trust to recruit them.</p>${team}
 ${q.rank===1?`<h3>Claim a workshop</h3><p>Recruit a member and win a seal. Spend 100 gold to establish a permanent home.</p><div class="tools6">${seals.map(id=>`<button onclick="settle6('${id}')" ${arena||!hired||!won(id)||P.gold<100?'disabled':''}>${city(id).name}</button>`).join('')}</div>`:''}
 <div class="item6"><h3>Bellfoundry · Rank ${q.raid+1}</h3><p>${q.token} cores · Complete leaf 9 to unlock the raid. Three waves, no rest. Your crew lends 5 attack per member.</p><button onclick="raid6()" ${q.chapter<9||arena?'disabled':''}>Start raid</button></div>`
}
function raid6(){
 if(P.kit.chapter<9||arena||!started||P.quest<7)return;
 travel('camp');startTrial('camp');if(!arena)return;
 arena.raid=true;arena.wave=0;wave6()
}
function wave6(){
 let i=++arena.wave,rank=P.kit.raid;
 actors=actors.filter(a=>!a.trial);
 let n=[0,3,2,1][i];arena.title='Bellfoundry · Wave '+i+' / 3';danger=[];shots=[];
 for(let j=0;j<n;j++){
 let u=i===3,a={id:'foundry'+i+'-'+j,name:['','Cinder wolf','Brass warden','The Uncast Bell'][i],kind:'enemy',species:i===1?'beast':'humanoid',x:(j-(n-1)*.5)*3.6,z:-4.5,boss:u,quake:i>=2,trial:true,rank:4+i+rank,color:0x6c3844,hp:Math.round([0,145,384,1830][i]*(1+rank*.28))};
 addActor(a);Object.assign(actors.at(-1),{dir:0,alert:14,lastX:P.x,lastZ:P.z,burstCD:2.2+j})
 }
 lockId='foundry'+i+'-'+Math.floor(n/2);notify(arena.title)
}
function bounty6(id,patrol,fresh){
 let q=P.kit;q.spark+=fresh?3:1;q.leather+=2;
 if(patrol)return '1 shard · 2 hide';
 let [i,t]=({camp:[1,1],gold:[1,2],wood:[5,2],snow:[3,3],ash:[0,3]})[id];
 if(!has6(i,t)){q.owned[i]|=1<<t;return item6(i,t)+' added to Gear · '+(fresh?3:1)+' shards · 2 hide'}
 P.ore+=3;return '3 ore · '+(fresh?3:1)+' shards · 2 hide'
}
function guildHouse6(b,t){
 if(t.id!==P.kit.town)return;
 let X=t.x+6,Z=t.z+19;
 house(b,X,Z,5.8,4,3.45,0,0x324372,true);
 for(let i of [-1,1]){
 b.mat=3;b.cone(X+i*2.48,0,Z-2.17,.135,.105,4.47,leather,9);
 banner(b,X+i*2.48,4.31,Z-2.26,hex(P.kit.rank===3?0xd98f26:0x137384),.94);
 lantern(b,X+i*1.56,2.82,Z-2.37,1.29)
 }
 b.mat=3;b.box(X,1.06,Z-2.09,1.34,2.12,.16,leather);
 b.mat=5;b.box(X,2.64,Z-2.13,1.93,.5,.21,brass);
 if(P.kit.rank===3){b.mat=4;b.cone(X-1.44,0,Z,.62,.49,6.06,iron,12);b.mat=6;b.cone(X-1.44,6,Z,.48,.04,.88,sunlit,8)}
 b.mat=0
}
