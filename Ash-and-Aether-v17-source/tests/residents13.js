const assert=require('node:assert/strict');
const old=fs.readFileSync(require('node:path').join(__dirname,'v12-save.json'),'utf8');
values['ash-aether-realms-12']=old;loadSave();
assert.equal(P.name,'Stella');assert.equal(P.spouse,'camp-npc0');assert.equal(P.profile.bonds[P.spouse].intimacyCount,2);assert(!P.profile.openMarriage);
assert.equal(values['ash-aether-realms-12'],old);
assert.equal(JSON.parse(values[KEY]).schemaVersion,15);
console.log('PASS V12 migration, spouse, milestones, original slot');
P=mkState();begin();assert.equal(P.profile.intimacyMode,'off');
assert.equal(new Set(homes13.map(h=>h.id)).size,48);assert.equal(new Set(names13).size,48);
assert.equal(subjects.length,120);assert(dermal&&portraitAtlas13);
const camp=actors.filter(a=>a.silk13!=null&&a.place===-1);assert.equal(camp.length,3);
let a=camp[0];assert(nearby13().includes(a));openPanel('social');assert($('body').innerHTML.includes(a.name));
openPanel('directory13');assert($('body').innerHTML.includes('Thalia'));track13(0);assert.equal(waypoint.name.split(' · ')[0],a.name);
openPanel('social');meet13(a.id);assert.equal(modal,'dialogue');assert.equal(activeNpc,a);
for(let i=0;i<10;i++)say('talk');
say('date');agree12();let r=relation12(a);assert(r.romanceFlag);assert(boundary12(a));P.time=19;P.profile.ageConfirmed14=true;P.profile.intimacyMode='romantic';
request12();assert.equal(modal,'confirm12');startScene12();assert(scene12);stepScene12(.2);finishScene12(true);
assert.equal(r.intimacyCount,1);assert(boundary12(a));P.face=119;save(true);loadSave();assert.equal(P.face,119);assert.equal(P.profile.bonds[a.id].portrait.silk13,0);
console.log('PASS camp meeting, trust, date, opt-in, rendering, cooldown, new face save');
a=actors.find(x=>x.id==='silk-0');P.x=a.x;P.z=a.z;talk13(a);getBond(a).value=99;P.gold=140;say('marry');assert.equal(P.spouse,a.id);
let other=actors.find(x=>x.id==='silk-1');assert(!available13(other));openPanel('vows13');chooseVows13(true);assert(available13(other));openPanel('vows13');chooseVows13(false);assert(!available13(other));
console.log('PASS optional marriage agreement and revocation');
P=mkState();begin();P.time=19;P.profile.ageConfirmed14=true;P.profile.intimacyMode='romantic';
let ids=new Set(),faces=new Set();
for(let h of homes13){
 let v={...h,kind:'npc',age:28,trait:'Curious',phase:1};identity10(v);assert(v.woman10);ids.add(v.id);faces.add(v.face10);
 let b=getBond(v);b.value=80;b.lastDate=1;activeNpc=v;openPanel('dialogue');agree12();assert.equal(boundary12(v),'',h.name+' '+boundary12(v));let rel=relation12(v);assert(rel.portrait);
 rel.boundary='off';assert(boundary12(v));rel.boundary='both';v.age=17;assert(boundary12(v))
}
assert.equal(faces.size,16);assert.equal(ids.size,48);
console.log('PASS all 48 identities, 16 new faces, invitation eligibility, opt-outs and age gates');
closePanel();move9(null,0,146,0,'');let here=actors.filter(a=>a.silk13!=null&&a.civil===8);assert.equal(here.length,3);
move9({p:8,b:1},0,2.96,0,'');let nearby=nearby13();assert(nearby.some(a=>a.teacher));assert(nearby.some(a=>a.guest));
for(let person of nearby){openPanel('social');meet13(person.id);assert.equal(modal,'dialogue');assert.equal(activeNpc.id,person.id);for(let [,fn] of $('body').innerHTML.matchAll(/on(?:click|change)="([^"]+)"/g))new Function(fn)}
move9(null,34,33,0,'');assert(nearby13().some(a=>a.groom10));console.log('PASS city spawns and conversations at shop, visitor and stable');
