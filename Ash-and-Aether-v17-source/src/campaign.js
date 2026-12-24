const trials={
 camp:['The breach','A pack has forced its way through the palisade. Drive it back before the road closes.','Hunt the pack','Prowler',85,1,3,0xa3794c],
 gold:['The sun seal','A knight keeps the first seal. Break his guard before he can force you against the wall.','Challenge the knight','Sable Knight',415,3,1,0xd0a14b],
 wood:['The thorn seal','The forest has sent two guardians. Lure them close and strike both with a single sweep.','Face the guardians','Thorn wolf',259,3,2,0x487966],
 snow:['The ice seal','The oathbreaker can shatter the ground. Leave the red circle before it erupts.','Enter the duel','The Oathbreaker',830,4,1,0x84acc4],
 ash:['The last furnace','Vael has chained the sun beneath Emberfall. Evade his eruptions and keep moving when he spreads his wings at half health.','Confront Vael','Vael, the Hollow King',1980,6,1,0xa74232]
};
const seals=['gold','wood','snow'];
let arena=null, danger=[],outcome='',allyClock=0,tonicWait=0;
const city=id=>towns.find(t=>t.id===id),won=id=>P.claimed.includes(id),home=()=>townNear(P.x,P.z);
const quests=[
 ['The first lesson','Strike the straw targets three times. Speak to Rowan in the training yard.',()=>P.training>=3,()=>P.training>=3?'Meet Rowan · E or Use':P.training+' / 3 strikes'],
 ['Through the breach','Temper your weapon at the forge. Defeat three foes in the camp hunt or the wilds.',()=>P.weapon>=2&&P.kills>=3,()=>Math.min(P.kills,3)+' / 3 foes · weapon +'+P.weapon+' / +2'],
 ['Three broken oaths','Win the trials in Highcrown, Verdant Reach and Frostgate to reunite the royal seals.',()=>seals.every(won),()=>seals.filter(won).length+' / 3 seals'],
 ['The second name','Reach level 5 and take your advanced class in the System panel.',()=>P.advanced&&P.level>=5,()=> 'Level '+P.level+' / 5'],
 ['Beneath the sun','Enter Emberfall. Recover three essences from fiends or crystal deposits in the demon world.',()=>P.visited.includes('ash')&&P.essence>=3,()=>Math.min(3,P.essence)+' / 3 essence'],
 ['The Hollow King','Confront Vael in Emberfall and free the sun from his furnace.',()=>won('ash'),()=>won('ash')?'Vael has fallen':'Final confrontation'],
 ['A smith’s choice','Choose the fate of the last furnace. Your decision will change your powers.',()=>!!P.ending,()=>'Decide the fate of the sun'],
 ['After the dawn','Explore new lands, find companions and take on stronger opponents in the trials.',()=>false,()=>P.ending==='light'?'Keeper of dawn':'Bearer of embers']
];
questData.splice(0,questData.length,...quests);
function chapter(id){
 if(id==='camp')return P.quest>=1;
 if(id==='ash')return P.quest>=4;
 return P.quest>=2
}
function objective(){if(P.ex)return openPanel('explore9');if(here9()&&!arena)return openPanel(P.room?'lesson9':'kingdom9');if(P.vault)return openPanel("wilds");
 if(arena){openPanel('journal');return}
 if(!P.quest){
  if(home()?.id!=='camp')return travel('camp');
  let a=actors.find(v=>v.id===(P.training>=3?'camp-npc1':'dummy0'));
  if(!a)return travel('camp');
  if(P.training>=3&&closest()===a)return interact();
  yaw=bearing(P,a)+PI;playerYaw=bearing(P,a);lockId=P.training<3?a.id:'';
  notify(P.training>=3?'Walk toward Rowan and tap Use.':'Move forward to the target and tap Strike.');return
 }
 if(P.quest===1&&P.weapon<2)return openPanel('forge');
 if(P.quest===3)return openPanel(P.level>=5?'system':'journal');
 if(P.quest===4&&home()?.id!=='ash')return travel('ash');
 if(P.quest===6)return openPanel('fate');
 if(P.quest>=7)return openPanel('journal');
 let id=P.quest===1?'camp':P.quest===2?seals.find(v=>!won(v)):'ash';
 if(home()?.id!==id)return travel(id);
 openPanel('trial')
}
function taskLabel(){if(P.vault)return "Dungeon options";
 if(arena)return 'Trial details';
 if(!P.quest)return home()?.id!=='camp'?'Return to camp':P.training<3?'Aim at target':closest()?.id==='camp-npc1'?'Talk to Rowan':'Locate Rowan';
 if(P.quest===1&&P.weapon<2)return 'Find forge';
 if(P.quest===3)return P.level>=5?'Advance class':'Earn experience';
 if(P.quest===6)return 'Make your choice';
 if(P.quest===7)return 'View contracts';
 let id=P.quest===1?'camp':P.quest===2?seals.find(v=>!won(v)):'ash';
 return id&&home()?.id!==id?'Travel to '+city(id).name:P.quest===4?'Hunt fiends':'Review trial'
}
function trialCard(id){
 let t=trials[id],farming=id==='ash'&&P.quest===4;
 if(!t)return '';
 return `<section class="tile"><small>${city(id).kingdom} ${won(id)?' · Cleared':''}</small><h3>${farming?'Ember patrol':t[0]}</h3><p>${farming?'Draw out three fiends. Each carries one aether essence.':t[1]}</p><button class="primary" onclick="startTrial('${id}')" ${chapter(id)?'':'disabled'}>${chapter(id)?farming?'Hunt fiends':won(id)?'Rematch':t[2]:'Continue the story to unlock'}</button></section>`
}
function endTrial(){
 if(arena){actors=actors.filter(v=>!v.trial);for(let v of actors)if(v.away){v.away=false;v.x=v.homeX;v.z=v.homeZ}}
 arena=null;danger=[];lockId='';focus=null;shots=[]
}
function startTrial(id){if(airborne11())return notify('Land to begin a trial.');detachTraffic11();if(P.vault)return;if(P.road.mounted)dismount10();
 if(!chapter(id)||arena||!city(id))return;
 if(home()?.id!==id)travel(id);
 if(home()?.id!==id)return;
 closePanel();
 let t=city(id),q=trials[id],patrol=id==='ash'&&P.quest===4,pack=patrol||id==='camp'||id==='wood',n=patrol?3:q[6],round=won(id)?P.rematches+1:0;
 P.x=t.x;P.z=t.z+7;py=0;velX=velZ=vy=0;playerYaw=PI;yaw=0;pitch=.22;
 swing=null;shots=[];cool=[0,0,0];P.sta=100;P.mp=maxMP();P.hp=maxHP();guard=false;
 arena={id,t,patrol,n,round,title:patrol?'Ember patrol':q[0]};
 for(let a of actors)if((a.kind==='npc'||a.kind==='dummy')&&a!==buddy&&dist(a,t)<30)a.away=true;
 if(buddy){buddy.x=P.x+2;buddy.z=P.z}
 for(let j=0;j<n;j++){
  let x=t.x+(j-(n-1)/2)*4,z=t.z-4-(j%2)*2;
  addActor({id:'trial'+j,trial:true,boss:id==='ash'&&!patrol,quake:(id==='snow'||id==='ash')&&!patrol,cd:0,burstCD:3.7+j,rank:(patrol?4:q[5])+Math.min(15,round),name:patrol?'Ember hound':q[3],kind:'enemy',species:pack?'beast':'humanoid',x,z,hp:Math.ceil((patrol?256:q[4])*(1+round*.18)),color:patrol?0xac442c:q[7],chunk:Math.floor(x/SIZE)+','+Math.floor(z/SIZE)});
  let a=actors.at(-1);a.dir=0;a.alert=12;a.lastX=P.x;a.lastZ=P.z;a.wind=0
 }
 lockId='trial'+Math.floor(n/2);notify(arena.title+' · Stay inside the gold ring');sound('level');updateHUD()
}
function arenaStep(dt){
 tonicWait=Math.max(0,tonicWait-dt);allyClock-=dt;
 if(!arena)return;
 let {id,t,patrol,n,round}=arena;
 let foes=actors.filter(a=>a.trial&&!a.dead);
 if(!foes.length){
  if(arena.raid){
  if(arena.wave<3){wave6();return}
  endTrial();P.kit.raid++;P.kit.token+=2;P.kit.spark+=6;P.gold+=250;P.points+=2;P.tonics+=2;exp(480);
  outcome='The last mold breaks. The guild recovers two foundry cores, six shards, 250 gold and two mastery points.';haul='Guild raid · Clear '+P.kit.raid;save(true);openPanel('victory');return
  }
  let fresh=!won(id)&&!patrol;
  endTrial();haul=bounty6(id,patrol,fresh);
  if(fresh){P.claimed.push(id);P.points++;P.gold+=60;exp(id==='camp'?40:100)}
  else if(round)P.rematches++;
  P.tonics+=2;
  while(P.quest>0&&questData[P.quest][2]())checkQuest();
  outcome=patrol?'The hounds dissolve into sparks. Their essence now burns inside your pack.':fresh?({camp:'Rowan bars the gate behind you. “That pack was running from something. Ask the three kingdoms what they buried under the mountain.”',gold:'The knight slips a gold seal into your palm. “We traded a year of daylight to feed the furnace. Vael has come to collect.”',wood:'The wolves bow. Between the roots lies a thorn seal, still warm from a sun that disappeared beneath the mountain.',snow:'The oathbreaker lays down the ice seal. “They told us the furnace would never go cold. We should have asked what fed it.”',ash:'Vael falls to his knees. The sun is small enough to hold. The furnace waits for one last blow.'}[id]):'A harder rematch awaits you. The council has sent two tonics for your next fight.';
  save(true);openPanel('victory');return
 }
 if(lockId&&!foes.some(a=>a.id===lockId))lockId=foes[0].id;
 let r=dist(P,t);if(r>11){P.x=t.x+11*(P.x-t.x)/r;P.z=t.z+11*(P.z-t.z)/r}
 for(let a of foes){
  if(!a.quake)continue;
  if(a.boss&&a.hp<=a.maxHp*.5&&!a.enraged){a.enraged=true;a.burstCD=.25;notify('The boss is enraged · dodge the fire')}
  a.burstCD-=dt;
  if(a.burstCD<=0){a.burstCD=a.enraged?3.2:5.4;emit11('warning',a);danger.push({x:P.x,z:P.z,t:1.53,r:a.enraged?4.3:3.25,source:a});sound('strike')}
 }
 for(let v of danger){
  v.t-=dt;if(v.t<=0&&!v.source.dead){
   fx.push({...v,t:.41,color:[1,.24,.11]});burst(v,[1,.35,.1],25);
   if(dist(P,v)<v.r)incoming({...v.source,rank:v.source.rank+4});
  }
 }
 danger=danger.filter(v=>v.t>0&&!v.source.dead)
}
function decide(k){
 if(P.quest!==6||P.ending)return;
 P.ending=k;P.hp=maxHP();checkQuest();sound('level');openPanel('epilogue')
}
function tonic(){
 if(!started||modal||!P.tonics||tonicWait>0||P.hp>=maxHP())return;
 P.tonics--;tonicWait=6;P.hp=Math.min(maxHP(),P.hp+Math.round(maxHP()*.45));burst(P,[.4,1,.71]);notify('Restored vitality')
}
function purchase(){
 if(P.gold>=22){P.tonics++;P.gold-=22;save(true);renderPanel()}
}
function contract(){
 if(P.jobDay===P.day)return;
 if(P.jobStart<0){P.jobStart=P.kills;P.jobNeed=2+Math.floor(hash(P.day,P.level,53)*4)}
 else if(P.kills-P.jobStart>=P.jobNeed){P.jobDay=P.day;P.jobStart=-1;P.gold+=90;P.tonics+=2;exp(125);sound('level')}
 save(true);renderPanel()
}
function jobCard(){
 let done=P.jobDay===P.day,newJob=P.jobStart<0;
 return `<div class="listitem"><div><small>Adventurers’ guild · Day ${P.day}</small><h3>Road patrol</h3><p>${done?'Paid in full. A new hunt will be posted tomorrow.':newJob?'Hunt roaming enemies or fight in trials. Earn 90 gold, 125 XP and two tonics.':Math.min(P.jobNeed,P.kills-P.jobStart)+' / '+P.jobNeed+' enemies defeated'}</p></div>${done?'':`<button onclick="contract()" ${!newJob&&P.kills-P.jobStart<P.jobNeed?'disabled':''}>${newJob?'Accept':'Collect'}</button>`}</div>`
}
