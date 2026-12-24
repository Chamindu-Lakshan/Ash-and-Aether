const assert=require('node:assert/strict');innerWidth=can.clientWidth=480;innerHeight=can.clientHeight=300;resize();
P=mkState();P.profile.sculpt=[4,7,-5,3,6,-2];P.profile.bodyType='feminine';P.face=105;begin();save(true);loadSave();assert.deepEqual(P.profile.sculpt,[4,7,-5,3,6,-2]);
let a=actors.find(a=>a.id==='camp-npc0');P.x=a.x;P.z=a.z+1.3;py=height(P.x,P.z);P.time=19;talk13(a);getBond(a).value=87;let r=relation12(a);r.affinity=84;r.romanceFlag=true;ageConfirm14(true);mode14('romantic');
for(let id of Object.keys(gestureNames14)){
 askGesture14(id);assert.equal(modal,'gesture14');startGesture14();assert.equal(scene12.gesture,id);stepScene12(1.86);
 if(id==='walk')assert(scene12.path>0);
 assert([...playerBones.neck,...playerBones.arms[0][2]].every(Number.isFinite));finishScene12(false);assert.equal(r.affinity,84);talk13(a);console.log('PASS',id)
}
closePanel();move9({p:8,b:12,floor:1},0,0,0,'Inn');P.x=room9().x-.53;P.z=room9().z-1.42;P.time=19;assert(!leased15());assert(!quiet12());interact();assert(leased15());interact();assert(scene12.solo);stepScene12(2);finishScene12(false);assert.equal(P.time,19);interact();stepScene12(5);assert.equal(P.time,7);assert(P.profile.rested>time9());
P.time=19;if(!leased15())interact();P.spouse=a.id;P.profile.intimacyMode='fade_to_black';openPanel('social');invite12(Object.keys(P.bonds).indexOf(a.id));modal==='invite12'&&assert.equal(boundary12(activeNpc),'');request12();assert.equal(modal,'confirm12');startScene12();assert(scene12.bed);stepScene12(1);stepScene12(10);assert.equal(modal,'morning15');let end=P.profile.bonded;breakfast15(false);assert.equal(P.profile.bonded,end+2);save(true);loadSave();assert.equal(P.profile.bonded,end+2);assert.equal(P.room.floor,1);console.log('PASS solo rest, bedroom invitation, morning choice and save')
