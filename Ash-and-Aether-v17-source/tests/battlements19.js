const assert=require('node:assert/strict');
P=mkState();begin();const c=precincts182[4];
function go(u,v,h){
 const x=c.x+u,z=c.z+v;
 for(let i=0;i<600;i++){
  const dx=x-P.x,dz=z-P.z;
  if(Math.hypot(dx,dz)<.081){
   keys.w=keys.s=keys.d=keys.a=false;velZ=velX=0;
   if(h!=null)assert(Math.abs(py-courtLift19(c)-h)<.09,'floor '+h+' vs '+py);return
  }
  keys.w=dz<-.056;keys.s=dz>.056;keys.d=dx>.056;keys.a=dx<-.056;update(1/60)
 }
 throw Error(JSON.stringify({u,v,at:[P.x-c.x,P.z-c.z,py,P.walk19],modal}))
}
move9(null,c.x,c.z-37,0,'');P.time=8;
for(let i=0;i<70;i++)update(1/60);
go(0,-2.88);go(31.55,-2.88);go(31.55,-12,2.6);save(true);loadSave();
assert(Math.abs(py-courtLift19(c)-2.6)<.09);go(31.55,-19.5,5.2);go(34.5,-19.5,5.2);
for(const s of [1,-1]){
 for(const t of [-s,s]){
  go(34.5*s,13.5*t,5.2);go(38.2*s,13.5*t,5.2);
  go(38.2*s,27*t,9.6);go(35*s,27*t,9.6);save(true);loadSave();assert.equal(py,9.6+courtLift19(c));
  go(38.2*s,27*t,9.6);go(38.2*s,13.5*t,5.2);go(34.5*s,13.5*t,5.2);
  console.log('Climbed and descended tower',s,t)
 }
 go(s*34.5,s*27,5.2);go(-s*34.5,s*27,5.2)
}
go(34.5,-19.5);go(31.55,-19.5);go(31.55,-3,0);go(0,-3,0);go(0,-38);assert(!P.walk19);
console.log('PASS full circuit, both levels, saved stair and return across bridge')
