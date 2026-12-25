const assert=require('node:assert/strict');
P=mkState();begin();P.time=9;
const walk191=(x,z,h=null)=>{
 for(let i=0;i<2200;i++){
  const dx=x-P.x,dz=z-P.z;
  if(Math.hypot(dx,dz)<.086){
   keys.w=keys.s=keys.d=keys.a=false;velZ=velX=0;
   if(h!==null)assert(Math.abs(P.lift191-h)<.12,'height '+h+' vs '+P.lift191);return
  }
  keys.w=dz<-.06;keys.s=dz>.06;keys.d=dx>.06;keys.a=dx<-.06;update(1/60)
 }
 throw Error(JSON.stringify({x,z,at:[P.x,P.z,py,P.lift191],modal}))
};
console.log(lots191.length,'buildings');
let bad=[],overlap=[];
for(let a of lots191){
 for(let b of lots191)if(a.i<b.i&&Math.abs(a.x-b.x)<a.rx+b.rx&&Math.abs(a.z-b.z)<a.rz+b.rz)overlap.push([a.i,b.i]);
 for(let v=-1;v<a.d/2+2.3;v+=.23){let {x,z}=from191(a,0,v);if(hit191(x,z,.3,true)){bad.push([a.i,a.x,a.z,x,z]);break}}
}
console.log('bad entrances',bad.length,bad.slice(0,8),'overlap',overlap.length,overlap.slice(0,6));
move9(null,480,-184,0,'');walk191(480,-319,0);console.log('Three gates');
walk191(483.5,-319);walk191(483.5,-328,2.5);save(true);loadSave();assert(Math.abs(py-55.5)<.1);
walk191(483.5,-336,5);
for(let j=2;j<=7;j++){walk191(480,-336);walk191(480,-319);walk191(483.5,-319);walk191(483.5,-336,j*5)}
console.log('Roof');
for(let j=6;j>=-4;j--){
 walk191(483.5,-319,j*5);
 if(j===-4)break;
 walk191(480,-319);walk191(480,-336);walk191(483.5,-336);
}
save(true);loadSave();assert.equal(py,33);
walk191(486,-319);walk191(486,-328);walk191(503,-328);walk191(503,-346,-20);walk191(503,-328);walk191(486,-328);walk191(486,-319);walk191(480,-319);
console.log('B4');
for(let j=-3;j<=0;j++){walk191(483.5,-319);walk191(483.5,-336,j*5);walk191(480,-336);walk191(480,-319)}
walk191(480,-215,0);
for(let [j,ring] of rings191.entries()){
 let z=ring[0][1],h=6+j*1.5;move9(null,444,z-3.3,0,'');
 walk191(462.5,z-3.3,h);walk191(462.5,z,h);walk191(480,z,h);walk191(462.5,z,h);
 walk191(462.5,z-3.3,h);walk191(444,z-3.3,0)
}
console.log('Wall walks');
for(let p of spires191){
 let x=480+p.u,z=p.z;P.x=x;P.z=z-4;P.lift191=p.h;py=height(x,z)+p.h;
 walk191(x,z+4,p.h+4.8);walk191(x,z-4,p.h)
}
console.log('18 towers');
let a=lots191.find(a=>a.n>2&&a.dir===0&&a.seed%3!==0),w=a.w/2,d=a.d/2;
move9(null,a.x,a.z+d+2,0,'');
walk191(a.x,a.z+d-.86);walk191(a.x+w-1,a.z+d-.86);walk191(a.x+w-1,a.z-d+.82,3.6);
walk191(a.x,a.z-d+.82);walk191(a.x,a.z+d+1,3.6);save(true);loadSave();assert.equal(P.lift191,3.6);
console.log('Balcony');
P.gold=50;move9(null,34,31,0,'');board10(11,false);assert(P.road.trip);
for(let i=0;i<6000&&P.road.trip;i++){coachStep10(1/60);if(city191())assert(!hit191(P.x,P.z,.26,false))}
assert(!P.road.trip);assert.equal(P.gold,46);assert(dist(P,yards10[11])<.05);
console.log('Coach');
assert.deepEqual(bad,[]);assert.deepEqual(overlap,[]);console.log('PASS Solcourt')

for(let t of ['city','court','inside','places']){
 book191(t);assert.equal(modal,'sol191');let html=$('body').innerHTML;
 assert(!/NaN|undefined/.test(html));assert(html.includes('<svg'));for(let [,h] of html.matchAll(/onclick="([^"]+)"/g))new Function(h)
}
closePanel();
let townhome=lots191.find(a=>a.label==='Residence');move9(null,townhome.x,townhome.z,0,'');P.gold=299;
openPanel('shop191');deal191(0);assert.equal(P.gold,139);assert.equal(P.deed191,townhome.i);
save(true);loadSave();assert.equal(P.deed191,townhome.i);
move9(null,491,75.4,0,'');P.time=12;
let q=qty9('grain'),s=stock11(4,'grain');openPanel('shop191');deal191(0);assert.equal(qty9('grain'),q+1);assert.equal(stock11(4,'grain'),s-1);
move9(null,480,-339,0,'');P.time=15.4;update(1/60);
let king=actors.find(a=>a.bank191?.king&&a.bank191.index===0);assert(!king.away);assert.equal(king.role,'King');P.time=18;update(1/60);assert(king.away);
P.time=16;update(1/60);assert(!king.away);
P.x=507;P.z=-342;P.lift191=-20;py=33;
openPanel('shop191');let gems=qty9('gem');deal191(0);deal191(0);assert.equal(qty9('gem'),gems+2);assert.equal(P.seal191,1);save(true);loadSave();assert.equal(P.seal191,1);
let backup=values[KEY];values['ash-aether-realms-19']=backup;
delete values[KEY];delete values[KEY+'.backup'];loadSave();assert.equal(P.seal191,1);assert.equal(values['ash-aether-realms-19'],backup);
console.log('PASS four plans, deed, market, royal schedule, vault reward, V19 slot retention')
