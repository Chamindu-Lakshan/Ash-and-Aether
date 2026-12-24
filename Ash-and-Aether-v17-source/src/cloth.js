function simulateFabric(dt){let n=P.profile.clothSteps;for(let i=0;i<n;i++)clothTick12(Math.min(dt/n,1/60))}
function clothTick12(dt){
 let speed=Math.hypot(velX,velZ),lag=angleDiff(playerYaw,stepState);
 stepState+=lag*Math.min(1,dt*8);
 let spring=.19+(P.room?0:wind12().strength*.09)+clamp(speed/9,0,1)*.83+clamp(-vy*.055,-.16,.48);
 for(let i=0;i<9;i++){
 let c=clothState[i]??={a:.19,va:0,roll:0,vr:0};
 let goal=i===0?spring:clothState[i-1].a*.94+.011+.023*Math.sin(worldTime*3.2-i*.57);
 let turn=i===0?clamp(lag*.36,-.42,.42):clothState[i-1].roll*.89+.018*Math.cos(worldTime*2.3-i*.55);
 c.va+=((goal-c.a)*248-c.va*22)*dt;c.a=clamp(c.a+c.va*dt,.062,1.26);
 c.vr+=((turn-c.roll)*144-c.vr*15)*dt;c.roll=clamp(c.roll+c.vr*dt,-.5,.5)
 }
}
const woven=Array.from({length:9},(_,j)=>meshFrom(b=>{b.mat=10;
 function point(u,v,z=0){
 let t=(j+v)/9;
 return [(u-.5)*(.55+.236*t),-.123*v+(j===8?v*.011*Math.sin(u*12):0),.027*Math.cos(u*TAU*4+.21*t)+.008*Math.sin(u*TAU*10)-.034*Math.sin(PI*u)+z]
 }
 for(let i=0;i<32;i++){
 let a=i/32,d=(i+1)/32;
 let p=(u,v)=>point(u,v);
 let c=col(white,.78+.15*Math.sin(a*25)+.049*hash(i,j));
 b.quad(p(a,0),p(d,0),p(d,1),p(a,1),c);
 }
}));
const hem=Array.from({length:9},(_,j)=>meshFrom(b=>{
 b.mat=5;
 function point(u,v){
 let t=(j+v)/9;return [(u-.5)*(.55+.236*t),-.123*v+(j===8?v*.011*Math.sin(u*12):0),.027*Math.cos(u*TAU*4+.21*t)+.008*Math.sin(u*TAU*10)-.034*Math.sin(PI*u)-.006]
 }
 for(let s of [0,1])for(let offset of [.02,.052]){
 let a=Math.abs(s-offset),w=.011;
 b.quad(point(a,0),point(a+w,0),point(a+w,1),point(a,1),brass,[0,0,-1])
 }
 if(j===8)for(let i=0;i<32;i++){
 let a=i/32,d=(i+1)/32;
 b.quad(point(a,.73),point(d,.73),point(d,.84),point(a,.84),brass,[0,0,-1])
 }
}));
function cloak(bones,a,player,run,tint){
 let m=pose(bones.spine,0,.459,player&&lookSlots()[1]<2?-.094:-.152),angle=0,twist=0;
 for(let j=0;j<9;j++){
 let v=player&&!studio6()?clothState[j]:null;
 let ang=v?.a??(.17+run*(.31+.19*j/8)+.091*Math.sin(worldTime*4-j*.58+a.x));
 let bend=v?.roll??0;
 m=pose(m,0,j?-.123:0,0,ang-angle,bend-twist,.007*Math.cos(worldTime*2-j*.36));angle=ang;twist=bend;
 draw(woven[j],m,tint);draw(hem[j],m);
 if(j===2&&player&&lookSlots()[5]>=2)draw(armory.crest,pose(m,0,-.103,-.012))
 }
}
