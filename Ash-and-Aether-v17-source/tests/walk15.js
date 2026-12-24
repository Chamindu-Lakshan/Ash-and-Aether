const assert=require('node:assert/strict');P=mkState();begin();
function walkTo(x,z){
 for(let i=0;i<360;i++){
 let dx=x-P.x,dz=z-P.z;
 if(Math.hypot(dx,dz)<.079){keys.w=keys.s=keys.a=keys.d=false;velX=velZ=0;return}
 keys.w=dz<-.055;keys.s=dz>.055;keys.a=dx<-.055;keys.d=dx>.055;update(1/60)
 }
 throw Error(JSON.stringify({x,z,here:[P.x,P.z,py],room:P.room,modal}))
}
for(let id of [12,13,0,1,14,15]){
 if(id>=14)P.time=18;
 let b=buildings9[8].find(b=>b.u===id),x=b.x,z=b.z;
 move9(null,x,z+6,0,'');let tile=chunks.get(chunkKey(...worldToChunk(x,z)));
 let go=(u,v)=>{walkTo(x+u,z+v);assert.equal(chunks.get(chunkKey(...worldToChunk(x,z))),tile)};
 go(0,2.99);assert.equal(room9(),b);go(0,.35);interact();assert.equal(modal,id>=14?'dialogue':'lesson9');closePanel();
 go(0,2.95);go(3.15,2.95);
 const max=floors14(b).at(-1),min=floors14(b)[0];
 for(let i=1;i<=max;i++){
 go(3.15,0);assert(Math.abs(py-(i-.5)*rise15)<.1);
 if(i===1){let before=py;save(true);loadSave();assert(Math.abs(py-before)<.01);tile=chunks.get(chunkKey(...worldToChunk(x,z)))}
 go(3.15,-2.95);assert.equal(P.room.floor,i);
 if(i===1&&id===12){go(-.65,-2.95);go(-.46,-1.41);assert.equal(bedNear15(),1);interact();assert(leased15());go(-.46,-2.95);go(3.15,-2.95)}
 if(id>=14){
  go(1.55,-2.95);go(1.55,0);interact();assert.equal(modal,'salon183');closePanel();
  P.time=3;go(1.55,-2.95);go(3.15,-2.95)
 }
 if(i<max){go(-.65,-2.95);go(-.65,2.95);go(3.15,2.95)}
 }
 for(let i=max;i>min;i--){
 go(3.15,2.95);assert.equal(P.room.floor,i-1);
 if(i-1>min){go(i-1===0?1.55:-.68,2.95);go(i-1===0?1.55:-.68,-2.95);go(3.15,-2.95)}
 }
 if(min<0){go(3.15,-2.95);go(1.55,-2.95);go(1.55,2.95)}
 go(0,2.95);go(0,5.61);assert(!P.room);console.log('PASS walk-through and return',b.name)
}
