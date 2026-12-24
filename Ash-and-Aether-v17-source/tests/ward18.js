const assert=require('node:assert/strict');P=mkState();begin();
function walkTo(x,z){
 for(let i=0;i<360;i++){
 let dx=x-P.x,dz=z-P.z;
 if(Math.hypot(dx,dz)<.079){keys.w=keys.s=keys.a=keys.d=false;velX=velZ=0;return}
 keys.w=dz<-.055;keys.s=dz>.055;keys.a=dx<-.055;keys.d=dx>.055;update(1/60)
 }
 throw Error(JSON.stringify({x,z,here:[P.x,P.z,py],room:P.room,modal}))
}
const wards=buildings9.flat().filter(d=>d.u===13);
assert.equal(wards.length,9);
assert.equal(catalog11().filter(p=>p.ward).length,9);
for(const d of wards){
 const {x,z}=d;
 move9(null,x,z+16,0,'');
 const watch=actors.filter(a=>a.watch18&&a.role==='Gate guard'&&a.civil===d.p.id);
 assert.equal(watch.length,2);
 assert(watch.every(a=>adult14(a)));
 for(let j=5;j<=16;j++)assert(!blocked(x,z+j,.26,true),d.p.name+' '+j);
 assert(blocked(x+3.6,z+6.7,.26,true));
 assert(blocked(x-4.45,z+13,.26,true));
 if(d.p.id===8){
  walkTo(x,z+9);castlePrompt18().action9();assert(reel17.f.ward);stopTour17();
  walkTo(x,z+2.95);assert.equal(room9(),d);walkTo(x,z+16);assert(!P.room)
 }
 console.log('Ward passed',d.p.name)
}
