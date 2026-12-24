const assert=require('assert');
P=mkState();begin();
for(let p of ['wilds','bestiary','delves','system','map','menu']){
 openPanel(p);let out=$('body').innerHTML;assert(!out.includes('undefined')&&!out.includes('NaN'));for(let [,handler] of out.matchAll(/on(?:click|change)="([^"]+)"/g))new Function(handler);closePanel()
}
let f=()=>update(1/60);
for(let day of [30,90,180,270,360]){
 P.day=day;P.time=23.9999;f();
 console.log('calendar',P.day,date8(),zone8());assert(P.day===day+1);assert(date8().d===1)
}
for(let kind of Object.keys(names8)){
 let a={form:kind,x:0,z:kind==='hart'?9:7,dir:0,hp:100,rank:1},hits=0;P.hp=maxHP();let hp=P.hp;
 for(let i=0;i<110;i++){special8(a,1/60,dist(a,P));if(P.hp<hp){hits++;hp=P.hp}}
 console.log('attack',kind,hits);assert(hits===1);
}
P=mkState();P.classId='Ranger';P.level=9;P.hp=maxHP();P.mp=maxMP();P.tonics=23;P.race='Drakeborn';P.skills=[2,2,2];P.weapon=5;begin();
for(let id=0;id<3;id++){
 move9(null,doors10[id].x,doors10[id].z+2,0,'');enter8(id);assert(P.vault);
 for(let room=0;room<3;room++){
 assert.equal(P.vault.floor,room);
 assert(!cleared8());
 let n=0;
 while(!modal&&!cleared8()&&n<2400){
 let a=actors.filter(a=>!a.dead).sort((a,b)=>dist(a,P)-dist(b,P))[0];playerYaw=bearing(P,a);lockId=a.id;
 if(dist(a,P)<5.2&&cool[2]===0)cast(2);else if(dist(a,P)<5&&cool[1]===0)cast(1);else attack();
 if(P.hp<maxHP()*.55)tonic();
 f();n++;
 }
 console.log('depth',id,room,'ticks',n,'hp',P.hp,'mask',P.vault.mask,modal);
 assert(cleared8());save(true);loadSave();assert(cleared8());
 P.z=-9.6;P.x=0;f()
 }
 assert(!P.vault);assert(P.depths.includes(id))
}
let savefile=JSON.stringify(P);P=mkState();importSave({files:[{text:async()=>savefile}]});await Promise.resolve();assert.equal(P.race,'Drakeborn');assert.equal(P.depths.length,3)
console.log('Success')
