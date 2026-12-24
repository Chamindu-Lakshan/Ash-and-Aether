const assert=require('assert');
let actions=new Set();function valid(){let ui=$('body').innerHTML;assert(ui.length>10&&!ui.includes('undefined')&&!ui.includes('NaN'),ui.slice(0,120));for(let [,f] of ui.matchAll(/on(?:click|change)="([^"]+)"/g)){new Function(f);actions.add(f)}}
P=mkState();begin();move9(null,0,146,0,'');const tick=n=>{for(let j=0;j<n;j++)update(1/60)};
console.log('trades',trades9.length,'shops',buildings9.flat().length);
for(let p of ['explore9','trades9','pack9','kingdom9']){openPanel(p);valid();closePanel()}
for(let k in stuff9)give9(k,30);
for(let b of buildings9[8].slice(0,14)){
 P.x=b.x;P.z=b.doorZ+2.5;py=0;
 assert(near9().type==='enter');keys.w=true;tick(38);keys.w=false;velZ=0;assert(P.room&&room9().u===b.u);
 interact();assert.equal(modal,'lesson9');valid();
 for(let k of shops9[b.u][2])study9(trades9.indexOf(k));
 for(let [i,[t,k]] of recipes9.entries())if(shops9[b.u][2].includes(t)){
 let old=typeof k==='number'?0:qty9(k);make9(i);
 assert(typeof k==='number'?P.life.wear[k]===4:qty9(k)===old+1,'recipe '+i)
 }
 if(b.u===11){openPanel('market9');valid();let old=qty9('flax');deal9('flax',false);assert(qty9('flax')===old+1);deal9('flax',true);assert(qty9('flax')===old)}
 if(b.u===12){furnish9();assert(P.life.furn)}
 closePanel();console.log(b.name,'OK');
 if(!b.u){P.x=b.x+2.56;P.z=b.z+3.33;interact();assert(Object.keys(shutters9).length);P.x=b.x;keys.s=true;tick(38);keys.s=false;velZ=0;assert(!P.room)}
 else P.room=null;
}
assert(trades9.every(level9));move9(null,7,153,0,'');interact();assert.equal(modal,'garden9');valid();farm12('till');tick(65);farm12('flax');tick(65);farm12('water');tick(65);save(true);loadSave();bed9=Object.keys(P.life.plots)[0];assert(P.life.plots[bed9].water);P.day++;let n=qty9('flax');farm12('take');tick(65);assert(qty9('flax')>=n+4);closePanel();
move9(null,sites9[8][1].x,sites9[8][1].z+1,0,'');let ore=P.ore;interact();tick(190);assert(P.ore>ore);
for(let i of [0,2,3,4,5,8]){let k=realms9[i];assert(shore9(k.x,k.z)>0);let [dx,dz]=landShift14[i];let z=k.z-dz;let x=river9(z,1)-11.9-2*Math.sin(z*.061)+dx;
if(oceanCoast14(x,k.z)>20)assert(shore9(x,k.z)<4.9);}
route9(4,'lake');move9(null,waypoint.x,waypoint.z,0,'');let fish=qty9('fish');interact();tick(240);assert(qty9('fish')>fish);
save(true);loadSave();assert(P.life.wear[1]===4);assert(trades9.every(level9));console.log('passed',actions.size);
