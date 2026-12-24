const assert=require('node:assert/strict');P=mkState();begin();
function walkTo(x,z){
 for(let i=0;i<640;i++){
 let dx=x-P.x,dz=z-P.z;
 if(Math.hypot(dx,dz)<.079){keys.w=keys.s=keys.a=keys.d=false;velX=velZ=0;return}
 keys.w=dz<-.055;keys.s=dz>.055;keys.a=dx<-.055;keys.d=dx>.055;update(1/60)
 }
 throw Error(JSON.stringify({x,z,here:[P.x,P.z,py],room:P.room,modal}))
}
assert.equal(new Set(precincts182.map(p=>p.name)).size,9);
assert.equal(catalog11().filter(p=>p.kind==='court').length,45);
for(const p of precincts182){
 const {x,z,k}=p;
 move9(null,x,z-37,0,'');
 assert.equal(place9().k,k);
 assert(blocked(x,z-31,.26,true),'closed bridge');
 for(let i=0;i<75;i++)bridgeTick182(1/60);
 assert.equal(p.angle,0);
 for(let v=-37;v<17.4;v+=.25)assert(!blocked(x,z+v,.26,true),p.name+' aisle '+v);
 assert(blocked(x+11,z-31,.26,true),'moat');
 assert(blocked(x+35,z,.26,true),'wall');
 for(let h of p.halls){
  for(let i=h.i===3?3:0;i<h.l+2;i+=.2)assert(!blocked(h.x,h.z+h.face*i,.26,true),p.name+' '+h.name+' '+i);
 }
 assert.equal(buildings9[k.i*2].length,46);
 if(k.i===4){
  walkTo(x,z);walkTo(x,z+13);assert.equal(courtRoom182(p).i,0);
  interact();assert.equal(modal,'court182');closePanel();walkTo(x,z-37);
 }
 console.log('Passed',p.name)
}
openPanel('menu');assert($('body').innerHTML.includes('Royal castles'));
destination182('palaces');assert.equal(chart11.results.length,9);
quick16('court');assert.equal(chart11.results.length,45);
closePanel();give9('bread',2);openPanel('pack9');
bagQuery182='bread';assert(goods182().includes('Honey bread'));
bagKind182='supply';assert(!goods182().includes('Honey bread'));
bagQuery182='';bagKind182='food';let before=qty9('bread');eat9('bread');assert.equal(qty9('bread'),before-1);
bagKind182='all';bagSort182='weight';assert(goods182().includes('Timber'));
for(let id of ['menu','inventory','pack9','belt11']){
 openPanel(id);let s=$('body').innerHTML;assert(!s.includes('undefined')&&!s.includes('NaN'));
 for(let [,event] of s.matchAll(/on(?:click|change|input)="([^"]+)"/g))new Function(event);
 closePanel()
}
console.log('Palace filters, satchel and menu checks passed');
