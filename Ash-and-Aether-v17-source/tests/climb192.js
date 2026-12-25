const assert=require('node:assert/strict');
P=mkState();begin();
function approach(x){
 P.sta=100;P.x=x;P.z=23.29;playerYaw=PI;yaw=0;velX=velZ=vy=0;py=floorY15();
 assert(aim192());assert(blocked(x,22,.29,true))
}
for(let x of [-10,-5,0,5]){
 approach(x);jump();
 assert(climbing192);assert(P.sta<100);let a=climbing192;
 for(let i=0;i<16;i++)update(1/60);
 assert.equal(read11(snapshot11(P)).z,a.z);assert(py>a.y);
 for(let i=0;i<90;i++)update(1/60);
 assert(!climbing192&&P.z<21.6);assert(!blocked(P.x,P.z,.28,true));assert.equal(py,floorY15())
}
approach(10);jump();assert(!climbing192);
approach(0);P.sta=1;jump();assert(!climbing192);
approach(0);colliders.push({x:0,z:20.95,rx:2,rz:.4});jump();assert(!climbing192);colliders.pop();
approach(0);playerYaw=0;jump();assert(!climbing192&&vy>0);
console.log('PASS reach, stamina, landing, ordinary jump, save mid-vault')
