const assert=require('assert');
function stations(start,finish=true){
 function visit(i){let f=stations12.find(t=>t.station===i&&t.realm===P.realm&&dist(t,P)<90);assert(f);P.x=f.x;P.z=f.z+1.2;py=height(P.x,P.z);openPanel('forge');assert(at12(i))}
 visit(0);start();if(!P.profile.billet){assert(!finish);closePanel();return}
 visit(0);for(let j=0;j<4&&nextStation12()===0;j++)workForge12('stoke');
 visit(1);for(let k of [0,1,2,1])workForge12('shape',k);
 visit(2);workForge12('quench','water');visit(0);workForge12('draw');visit(3);workForge12('finish','wrap');
 assert(!P.profile.billet);closePanel()
}
const frames=n=>{for(let i=0;i<n;i++)update(1/60)}
const panel=p=>{openPanel(p);let o=$('body').innerHTML;assert(o.length>0);closePanel();return o}
for(let p of ['creation','guide','map','inventory','skills','system','forge','journal','social','menu'])panel(p)
P.classId=process.argv[4]||"Artificer";P.hp=maxHP();P.mp=maxMP();assert(P.kit.worn.every(x=>!x));begin();objective();keys.w=true;frames(67);keys.w=false;frames(20)
console.log('at',P.x,P.z,'dist',dist(P,actors.find(a=>a.id==='dummy0')))
for(let i=0;i<6&&P.training<3;i++){attack();frames(50);console.log('training',P.training)}
frames(340);console.log('rowan',closest()?.name,P.level,P.quest);interact();console.log('quest',P.quest,modal)
assert(P.quest===1);closePanel();objective();stations(()=>charge12());assert.equal(P.weapon,2);console.log('forged',P.weapon);closePanel();
function fight(id){
 if(home()?.id!==id)travel(id);
 if(!arena)startTrial(id);assert(arena);let ticks=0;
 while(!modal&&ticks++<60*60){
 let a=actors.filter(a=>a.trial&&!a.dead).sort((a,b)=>dist(P,a)-dist(P,b))[0]
 if(a){
 let d=dist(P,a);if(d<6&&cool[2]<=0)cast(2);else if(d<5.5&&cool[1]<=0)cast(1);else if(d<4&&cool[0]<=0)cast(0);else if(d<2.9||P.classId==='Ranger')attack()
 if(P.hp<maxHP()*.52)tonic()
 if(danger.some(v=>dist(v,P)<v.r&&v.t<.19))dodge()
 }
 frames(1)
 }
 console.log('trial',id,ticks,modal,P.hp,'lv',P.level,'quest',P.quest,'gold',P.gold,'kills',P.kills,'enemies',actors.filter(a=>a.trial&&!a.dead).map(a=>a.hp))
 assert.equal(modal,'victory');closePanel()
}
openPanel('book');read6();assert.equal(P.kit.chapter,1);
stations(()=>{inspect6(1,1);craft6(1,1)});assert.equal(P.kit.worn[1],1);openPanel('book');read6();assert.equal(P.kit.chapter,2);closePanel();
contract();fight('camp');openPanel('book');read6();path6('maker');assert.equal(P.kit.chapter,4);openPanel('hall');order6();$('guild6').value='Fox Foundry';found6();assert.equal(P.kit.rank,1);openPanel('book');read6();closePanel();contract();acquire(0);for(let id of seals){fight(id);stations(()=>charge12(),false)}
assert.equal(P.quest,3);openPanel('system');advance();openPanel('book');read6();assert.equal(P.kit.chapter,6);closePanel();fight('ash');P.x=2.45;P.z=-9;openPanel('forge');socket6('flame');openPanel('book');read6();assert.equal(P.kit.chapter,7);closePanel();fight('ash');objective();assert.equal(modal,'fate');decide('light');assert.equal(P.quest,7);closePanel();travel('camp');save();loadSave();assert.equal(P.ending,'light');assert(won('ash'))
console.log('ending OK',P.ending,atk(),maxHP());
let person=actors.find(a=>a.id==='camp-npc0');P.x=person.x;P.z=person.z+1;interact();assert.equal(modal,'dialogue');P.time=19;for(let i=0;i<18;i++)say('talk');say('date');accept183();say('marry');accept183();say('private');assert(P.spouse===person.id);askTopic('join');assert(buddy===person);closePanel();save();console.log('married',P.spouse,'day',P.day);
openPanel('book');read6();assert.equal(P.kit.chapter,8);
openPanel('hall');hire6(Object.keys(P.bonds).indexOf(person.id));assert(P.kit.crew.length===1);settle6('gold');assert.equal(P.kit.rank,2);
inspect6(0,4);$('signature6').value="Star of Dawn";
let cost=recipe6(0,4);for(let key of ['ore','spark','leather'])for(let j=0;j<12&&((P[key]??P.kit[key])<cost[key]);j++)bundle6(key);
stations(()=>craft6(0,4));assert.equal(P.kit.worn[0],4);assert.equal(P.kit.name,'Star of Dawn');
openPanel('book');read6();assert.equal(P.kit.chapter,9);
raid6();assert(arena.raid);fight('camp');assert.equal(P.kit.raid,1);
openPanel('book');read6();assert.equal(P.kit.chapter,10);openPanel('hall');improve6();assert.equal(P.kit.rank,3);
rest();openPanel('hall');let cash=P.gold;collect6();assert.equal(P.gold,cash+36);collect6();assert.equal(P.gold,cash+36);
let copy=JSON.stringify(P),before=JSON.stringify(P.kit);closePanel();P=mkState();importSave({files:[{text:async()=>copy}]});await Promise.resolve();assert.equal(JSON.stringify(P.kit),before);console.log('Full guild, 10 stories, crafting and raid OK')
