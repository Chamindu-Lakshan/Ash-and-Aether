const boons={Artificer:'Gain 2 extra damage per weapon tier.',Vanguard:'A successful guard absorbs all damage.',Ranger:'Dodging primes a counterattack for 1.4 seconds.',Arcanist:'Skills cost 25% less focus.'};
const skillDetails={Artificer:['hammer blow','radial shockwave','heavy eruption'],Vanguard:['shield bash','sweeping strike','restore 35 health and prime a counter'],Ranger:['piercing arrow','five arrows','evade, refill stamina and prime a counter'],Arcanist:['piercing bolt','freeze for 2 seconds','burst around a target']};
const skillCost=i=>Math.ceil((12+i*9)*(P.advanced&&P.classId==='Arcanist'?.75:1));
const paths=[
 [['Bloodsteel','Recover 4 vitality on a hit.'],['Executioner','Deal 35% more damage to wounded foes.']],
 [['Fleet foot','Dodging costs 8 less stamina.'],['Night watch','A parry restores 25 focus.']],
 [['Second wind','Gain 45 maximum vitality.'],['Iron will','All incoming damage falls by 22%.']],
 [['Well of stars','Recover 3 more focus each second.'],['Quickening','Skills cool down 25% faster.']]
];
const perk=i=>!!(P.perks&(1<<i));
function acquire(i){
 if(P.points<=0||perk(i)||i%2&&(!perk(i-1)||P.level<4))return;
 P.perks|=1<<i;P.points--;if(i===4)P.hp+=45;sound('level');save(true);renderPanel()
}
function pathUI(){
 return `<div class="sep"></div><h3>Passive talents</h3><p>Spend one point per talent. Learn the first talent in a path to open its second at level 4.</p><div class="talents">${paths.map((branch,j)=>`<div>${branch.map(([title,desc],k)=>{let i=2*j+k;return `<button class="tile ${perk(i)?'selected':''}" onclick="acquire(${i})" ${perk(i)||!P.points||k&&(!perk(i-1)||P.level<4)?'disabled':''}><small>${perk(i)?'◆ Learned':k?'Lv 4 · 1 pt':'Lv 1 · 1 pt'}</small><strong>${title}</strong><p>${desc}</p></button>`}).join('<div class="link">↓</div>')}</div>`).join('')}</div>`
}
const weapons={Artificer:'forge hammer',Vanguard:'longsword',Ranger:'recurve bow',Arcanist:'sun staff'};
let tempering=0;
function apothecary(){return `<div class="listitem"><div><strong>Healing tonic × ${P.tonics}</strong><p>Restores 45% vitality. Press H or tap the flask.</p></div><button onclick="purchase()" ${P.gold<22||tempering?'disabled':''}>Buy · 22g</button></div>`}
function extras(p,body){
 if(['menu','map','system'].includes(p)&&started&&!arena&&!P.vault)body.insertAdjacentHTML('afterbegin',roadNav10());
 if(['menu','system','journal','inventory'].includes(p)&&!P.vault&&!arena)body.insertAdjacentHTML('afterbegin',nav9());
 if(p==='system')body.insertAdjacentHTML('afterbegin','<p>'+P.race+' · '+gifts8[races8.indexOf(P.race)]+'</p>');
 if(p==='menu')body.insertAdjacentHTML('afterbegin',`<div class="go8"><button onclick="mouseMode10();renderPanel()">Mouse look [Y] · ${mouse10?'On':'Off'}</button><button onclick="openPanel('wilds')">World & seasons</button><button onclick="openPanel('delves')">Dungeons</button></div>`);
 if(['journal','menu','system','dialogue','victory','epilogue'].includes(p)){
 let q=P.kit,k=leaves6[q.chapter],r=k&&k[4]();
 let entry=`<button class="story6" onclick="openPanel('book')">${icon6(12)}<span><small>THE SILENT BELL · ${k?'LEAF '+(q.chapter+1):'EPILOGUE'}</small><strong>${k?k[0]:'Bellmaster'}</strong></span><b>${r?'Collect':'Read'} ›</b></button>`;
 body.insertAdjacentHTML(p==='journal'||p==='menu'?'afterbegin':'beforeend',entry)
 }
 if(p==='system')body.insertAdjacentHTML('beforeend',`<div class="item6"><h3>${smithTitle6()}</h3><p>Defense ${bonuses6().def}% · ${item6(0,P.kit.worn[0])} +${P.weapon} · ${P.kit.skill} proficiency</p>${nav6()}</div>`);
 if(p==='dialogue'&&activeNpc?.role==='Merchant')body.insertAdjacentHTML('beforeend',supplies6()+buy6());
 
 if(p==='menu')body.insertAdjacentHTML('afterbegin','<div class="row"><button class="small" onclick="beginPortrait(P)">Portrait · P</button><button class="small" onclick="qualityChange()">Graphics · '+quality+'</button><button class="small" onclick="closePanel();toggleView()">Hide HUD</button><button class="small" onclick="toggleSound();renderPanel()">Sound · '+(muted?'Off':'On')+'</button></div><p>V or Power spends 27 stamina on a heavy strike. Fill the gold bar to break an enemy’s guard. Press B to hide or restore the HUD.</p>');

 if(p==='skills')body.insertAdjacentHTML('beforeend',pathUI());
 if(p==='map')showAtlas(body);if(p==='inventory')body.insertAdjacentHTML('beforeend',apothecary()+'<div class="listitem"><div><strong>Relics · '+P.relics.length+'</strong><p>+'+P.relic0*8+' vitality · +'+P.relic1*5+' focus · +'+P.relic2*2+' attack</p></div><button onclick="findRuin()" '+(arena?'disabled':'')+'>Track relic</button></div>');
 if(p==='system')body.insertAdjacentHTML('beforeend',`<p>Power increases attack. Agility increases speed. Vitality and Focus expand their respective reserves.</p><div class="row"><button onclick="openPanel('skills')">Mastery tree</button><button onclick="openPanel('journal')">Journal</button></div>${P.ending?endText():''}`);
 if(p==='journal'){
  let t=home();
  body.insertAdjacentHTML('afterbegin',arena?`<h3>${arena.title}</h3><p>Stay within the ring and dodge the red circles. Leaving resets this encounter.</p><button onclick="travel('${arena.id}')">Withdraw</button>`:`${P.quest===6?`<button class="primary" onclick="openPanel('fate')">Choose an ending</button>`:''}${t?trialCard(t.id):''}${jobCard()}<div class="sep"></div>`);
 }
 if(p==='dialogue'){
  let a=activeNpc,b=getBond(a);
  body.insertAdjacentHTML('beforeend',`<p>Travel together at 30 trust, date at 45 and propose at 90. All partners are adults.</p>${a.role==='Herbalist'?apothecary():''}${a.role==='Camp marshal'&&home()&&!arena?trialCard(home().id):''}${a.role==='Cartographer'?`<button onclick="openPanel('map')">Show the routes</button>`:''}<div class="row"><small>${a.trait} · Age ${a.age}</small>${b.favor!==P.day?`<button onclick="favor()" ${P.ore<2?'disabled':''}>Help repair the town · 2 ore</button>`:'<p>You helped with repairs today.</p>'}</div>`)
 }
 if(p==='menu'&&arena)body.insertAdjacentHTML('afterbegin',`<button onclick="travel('${arena.id}')">Leave trial</button>`);
}
function favor(){
 let b=getBond(activeNpc);
 if(P.ore<2||b.favor===P.day)return;
 P.ore-=2;b.favor=P.day;remember(activeNpc,'you stayed behind to help me repair the shutters.');b.value=Math.min(100,b.value+13);
 b.answer='You stayed to mend the shutters with me. I didn’t think anyone else had noticed the damage.';exp(20);save(true);renderPanel()
}
function endText(){return `<div class="storyline"><h3>${P.ending==='light'?'Keeper of dawn':'Bearer of embers'}</h3><p>${P.ending==='light'?'You raise the sun above the three kingdoms. For the first time in a generation the bells of Frostgate ring at dawn. You gain 70 maximum vitality.':'You forge the sun into your weapon. Beneath the mountain, the people of Emberfall plant their first orchard. You gain 22 attack.'}</p></div>`}
function alternate(p,body){
 let content;if(p==='ride10')content=['Stables & journeys',stableMenu10()];if(p==='tools10')content=['Work tools',toolsMenu10()];if(p==='tame10')content=['Wild bonds',tamePanel10()];
 if(p==='explore9')content=['Ports & wild places',exploreMenu9()];if(p==='kingdom9')content=['Nine kingdoms',travelPanel9()];
 if(p==='trades9')content=['Professions',tradePanel9()];
 if(p==='pack9')content=['Goods & regional gear',purse9()];
 if(p==='lesson9'&&P.room)content=[room9().name,lesson9()];
 if(p==='market9')content=['Market',market9()];
 if(p==='garden9')content=['Shared garden',garden9()];
 if(p==='wilds')content=[P.vault?vaults8[P.vault.id].name:'World & seasons',almanac8()];
 if(p==='delves')content=['Dungeons',delves8()];
 if(p==='bestiary')content=['Wildlife & creatures',guide8()];
 if(p==='forge')content=['The forge',nav6()+supplies6()+'<div class="line6">'+icon6(13)+'<div><h3>'+smithTitle6()+'</h3><p>'+P.kit.skill+' proficiency · Tempering benefits all your weapons. Practice widens the sweet spot. At 30 proficiency, mining also yields shards.</p></div></div>'+forgePanel()+runes6()+buy6()+hidden6()];
 if(p==='book')content=['The Silent Bell',book6()];
 if(p==='hall')content=['Guild & workshop',hall6()];
 if(p==='trial'&&home())content=['Trials of the crown',trialCard(home().id)];
 if(p==='victory')content=['Trial complete',`<div class="storyline"><h3>Victory</h3><p>${outcome}</p></div><div class="line6">${icon6(14)}<div><strong>${haul}</strong><p>Open Gear and select the matching rank to equip loot.</p><button onclick="openPanel('inventory')">Gear</button></div></div><p>Two tonics added · ${questData[P.quest][0]}</p><div class="row"><button class="primary" onclick="closePanel();objective()">${taskLabel()}</button><button onclick="closePanel()">Stay here</button></div>`];
 if(p==='fate')content=['A smith’s choice',`<p>Vael’s crown lies split at your feet. You have enough heat for one final blow. This decision is permanent for this journey.</p><div class="grid endings"><button class="tile" onclick="decide('light')"><strong>Return the sun</strong><p>Restore daylight to the kingdoms and gain 70 vitality.</p></button><button class="tile" onclick="decide('ember')"><strong>Bind the flame</strong><p>Give Emberfall a living hearth and gain 22 attack.</p></button></div>`];
 if(p==='epilogue')content=['The last furnace',endText()+`<p>${esc(P.name)} · ${P.advanced?classDefs[P.classId].adv:P.classId} · ${P.kills} foes slain · ${P.deaths} falls</p><p>The campaign is complete. Your journey continues in the open world.</p><div class="row"><button class="primary" onclick="travel('camp')">Return to Dawnwatch</button><button onclick="closePanel()">Explore Emberfall</button></div>`];
 if(!content)return false;
 $('modalTitle').textContent=content[0];body.innerHTML=content[1];return true
}
function hudPlus(){fightHUD();
 let q=$('taskAction');q.textContent=taskLabel();
 $('tonic').textContent=tonicWait>0?Math.ceil(tonicWait)+'s':'✚  '+P.tonics;
 $('tonic').disabled=!P.tonics||tonicWait>0||P.hp>=maxHP();
 $('arenaBar').classList.toggle('hidden',!arena);
 document.body.classList.toggle('duel',!!arena);
 if(arena){
  let a=actors.filter(a=>a.trial),alive=a.filter(v=>!v.dead);
  $('adversary').textContent=(danger.length?'Dodge · ':alive.some(v=>v.wind>0)?'Guard · ':'')+(arena.n>1?arena.title+' · '+alive.length+' left':a[0]?.name);
  $('enemyLife').style.width=100*a.reduce((s,v)=>s+Math.max(0,v.hp),0)/Math.max(1,a.reduce((s,v)=>s+v.maxHp,0))+'%';
 }
 $('day').textContent='D'+P.day+'  '+String(P.time|0).padStart(2,'0')+':'+String((P.time%1*60)|0).padStart(2,'0')
}
const ruby=hex(0xd73427),sunlit=hex(0xffcb72);
