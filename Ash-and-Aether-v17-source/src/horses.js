// Rest lengths are in metres. The forelegs and hind legs use opposing flexion.
const horse10=(()=>{
 const coat=hex(0xb47450),hair=hex(0x39232a),boot=hex(0x352733),strap=hex(0x4e3132);
 function mass(b,x,y,z,u,v,w,c){oval8(b,x,y,z,u,v,w,c)}
 const torso=meshFrom(b=>{
 b.mat=0;
 mass(b,0,0,-.064,.381,.419,.951,coat);
 mass(b,0,.067,-.587,.399,.378,.462,col(coat,.99));
 mass(b,0,.024,.484,.349,.437,.413,col(coat,.97));
 for(let j of [-1,1]){
 mass(b,.204*j,-.02,.492,.171,.368,.284,col(coat,.95));
 mass(b,.21*j,-.032,-.56,.209,.397,.359,col(coat,.97));
 }
 });
 const neck=meshFrom(b=>{
 loft(b,[[-.19,.24,.241,.05],[.04,.328,.384,.081],[.32,.277,.319,.201],[.64,.188,.272,.344],[.88,.146,.197,.49],[.94,.091,.109,.585]],(i,j)=>col(coat,.89+.021*j),18);
 for(let n=0;n<20;n++){
 let f=n/20,z=f*.58-.266,h=f*.74+.235,u=hash(n,31);
 cord(b,[[0,h,z],[.014,h+.125,z-.045],[.088+.051*u,h+.116,z-.19],[.146+.061*u,h-.04,z-.279],[.214,h-.179*u,z-.328]],[.086,.082,.066,.036,.001],col(hair,.88+.45*u),7)
 }
 });
 const head=meshFrom(b=>{
 loft(b,[[-.53,.05,.06,.366],[-.483,.116,.144,.361],[-.397,.14,.171,.333],[-.289,.127,.188,.279],[-.12,.163,.249,.14],[.018,.172,.249,.058],[.155,.151,.203,.031],[.214,.107,.123,0],[.247,.03,.044,0]],(i,j)=>j<3?hex(0x553a3a):col(coat,.93+.037*Math.sin(i*2)),19);
 for(let j of [-1,1]){
 cord(b,[[.084*j,.131,-.041],[.107*j,.288,-.049],[.134*j,.402,.013]],[.072,.063,.008],coat,10);
 cord(b,[[.088*j,.188,.016],[.105*j,.298,.008],[.131*j,.382,.025]],[.021,.035,.002],hair,7);
 mass(b,.151*j,.037,.157,.036,.036,.045,hex(0x211b22));mass(b,.176*j,.046,.176,.01,.011,.011,chalk9);
 mass(b,.096*j,-.402,.439,.033,.043,.034,hex(0x261d23));
 cord(b,[[.096*j,.171,-.156],[.173*j,-.052,.01],[.152*j,-.237,.238],[.138*j,-.336,.391]],[.019,.025,.024,.02],strap);
 mass(b,j*.158,-.289,.284,.034,.042,.04,brass);
 }
 cord(b,[[0,.175,.211],[0,.035,.302],[0,-.09,.388],[0,-.23,.461],[0,-.319,.487]],[.032,.044,.028,.018,.002],chalk9);
 cord(b,[[-.141,-.33,.379],[0,-.316,.502],[.141,-.33,.379]],.026,strap);
 for(let j=-4;j<=4;j++)cord(b,[[.014*j,.204,-.113],[.017*j,.231,.119],[.018*j,.116,.274],[.023*j,.06+.04*hash(j,6),.307]],[.039,.035,.022,.001],hair,6)
 });
 const saddle=meshFrom(b=>{
 b.mat=10;for(let j of [-1,1]){
 cord(b,[[0,.434,-.029],[.264*j,.34,-.029],[.388*j,.127,-.029],[.412*j,-.126,-.029]],[.105,.08,.057,.047],blue9);
 box9(b,10,blue9,j*.396,.052,-.128,.042,.451,.73);
 box9(b,5,gold9,j*.422,-.153,-.125,.019,.046,.74);
 box9(b,3,strap,j*.418,-.056,.152,.076,.679,.079);
 }
 mass(b,0,.435,-.061,.327,.111,.42,strap);mass(b,0,.512,-.376,.295,.129,.097,strap);mass(b,0,.533,.259,.234,.114,.086,strap)
 });
 const tail=meshFrom(b=>{for(let i=0;i<18;i++){
 let u=hash(i,2)-.5,v=hash(i,3)-.5;
 cord(b,[[0,0,0],[.18*u,-.13,-.17+v*.1],[.261*u,-.49,-.223+.131*v],[.21*u,-.74,-.31+.185*v],[.29*u,-1.04+hash(i,18)*.25,-.38+v*.21]],[.049,.069,.047,.031,.003],col(hair,.66+.73*hash(i,6)),6)
 }});
 const leg=[0,1].map(i=>meshFrom(b=>{
 loft(b,(i?[[0,.058],[.079,.064],[.146,.052],[.411,.042],[.518,.078],[.554,.067]]:[[0,.079],[.103,.1],[.33,.156],[.547,.194],[.648,.096]]).map(([h,r])=>[h,r,r*(i?1.09:1.27)]),i?hex(0x633f34):coat,11)
 }));
 const hoof=meshFrom(b=>{loft(b,[[0,.089,.119,.031],[.064,.091,.116,.029],[.12,.066,.072,.006],[.154,.06,.062]],boot,12)});
 const horn=meshFrom(b=>{cord(b,[[0,.131,.169],[0,.336,.339],[0,.736,.578]],[.062,.046,.002],gold9,10);for(let i=0;i<6;i++)mass(b,0,.203+i*.057,.235+i*.044,.057-i*.005,.019,.047-i*.004,chalk9)});
 return {torso,neck,head,leg,hoof,tail,horn,saddle}
})();
function span10(p,q,r=1,length=1){
 let d=sub(q,p),v=unit(d),a=unit(cross(v,Math.abs(v[2])>.974?[0,1,0]:[0,0,1])),c=unit(cross(a,v));
 return joint7(p,times7(a,r),times7(d,1/length),times7(c,r))
}
const reins10=meshFrom(b=>{b.mat=3;b.cone(0,0,0,.011,.011,1,nightWood9,5)});
function gaitHorse10(m,phase,speed,air,shade){
 for(let k of [-1,1])for(let j of [-1,1]){
 let fast=clamp((speed-4)/7,0,1),u=phase+(j*k<0?PI:0)+fast*(j<0?-.63:.28),amt=clamp(speed/2,0,1),lift=Math.max(0,Math.sin(u))**1.4;
 let hip=pt(m,j*.233,-.071,k*.548),foot=pt(m,j*.235,-1.227,k*.553+amt*(.26+.25*fast)*Math.cos(u)-air*k*.27);
 foot[1]=(air?foot[1]+.37:height(foot[0],foot[2]))+.094+amt*lift*(.165+.19*fast);
 let v=sub(hip,foot),d=clamp(Math.hypot(...v),.06,1.189),axis=unit(v),pole=unit(sub(pt(m,0,0,k),pt(m,0,0,0))),lane=unit(cross(axis,cross(pole,axis)));
 let h=(.56*.56-.631*.631+d*d)/(2*d);
 let knee=vAdd(foot,vAdd(times7(axis,h),times7(lane,Math.sqrt(Math.max(0,.56*.56-h*h)))));
 draw(horse10.leg[0],span10(knee,hip,k<0?1.08:.91,.58),shade);draw(horse10.leg[1],span10(foot,knee,1,.54),shade);
 let a=Math.atan2(m[8],m[10]);draw(horse10.hoof,pose(model(foot[0],foot[1]-.101,foot[2],a),0,0,0,.39*lift*amt),shade)
 }
}
function horse10At(x,y,z,a,index,phase,speed,saddle=true,air=0,lean=0){
 let k=mounts10[index],t=worldTime,v=clamp(speed/7,0,1),bounce=horseBob10(phase,speed),base=model(x,y,z,a);
 if(!air)draw(shadowMesh,model(x,y+.07,z,a,.48,1,1.17),[.48,.43,.46]);
 let sn=Math.sin(a),cs=Math.cos(a),pitchM=air?clamp(-vy*.045,-.28,.31):clamp(-Math.atan((height(x+sn*.7,z+cs*.7)-height(x-sn*.7,z-cs*.7))/1.4),-.36,.36);
 let root=pose(base,0,k.seat-.53+bounce,0,pitchM+.037*Math.cos(phase*2)*v,0,lean);
 if(index>=6)return drawFlyer11(base,root,index,phase,speed,air,saddle);if(index===2||index===5){
 let f={form:index===2?'hart':'drake',dir:a,x,z,phase:t*.2,moving:speed>.2,stride:phase,hit:0};
 mammal8(f,y);if(saddle)draw(horse10.saddle,scaled7(root,.71,.74,.74));return
 }
 if(index===4){wolf({x,z,dir:a,phase:0,stride:phase,moving:speed>.1,color:0xa08a75,hit:0},y);if(saddle)draw(horse10.saddle,scaled7(root,.69,.64,.59));return}
 let shade=k.tint,neck=pose(root,0,.041,.427,-.052+.12*v+.072*v*Math.sin(phase*2)+.036*Math.sin(t*2),.027*Math.sin(t*1.3),0),head=pose(neck,0,.788,.541,-.027+.045*Math.sin(t*2.2));
 draw(horse10.torso,root,shade);draw(horse10.neck,neck,shade);draw(horse10.head,head,shade);
 draw(horse10.tail,pose(root,0,.21,-.903,.12+.32*v,.32*Math.sin(t*3),.12*Math.sin(t*2)),shade);
 if(index===3)draw(horse10.horn,head);
 if(saddle){
 draw(horse10.saddle,root);if(P.road.mounted&&x===P.x&&z===P.z)drawTack11(root,head);
 for(let i of [-1,1]){
 let p=pt(head,.158*i,-.31,.29),r=pt(root,.193*i,.81,.33),q=lerp7(p,r,.52);q[1]-=.087;
 draw(reins10,span10(p,q));draw(reins10,span10(q,r))
 }
 }
 gaitHorse10(root,phase,speed,air,shade)
}
function horseBob10(phase,speed){return Math.sin(phase*2)*.066*clamp(speed/6,0,1)+.008*Math.sin(worldTime*2.6)}
function seat10(root,cfg,q=ride10,k=mounts10[P.road.active]){
 let v=clamp(q.speed/9,0,1),h=(k.seat+.075+horseBob10(q.step,q.speed))/cfg.s;
 let hp=pose(I,0,h,-.076,0,0,q.lean*.64),hips=mul(root,hp),spine=pose(hips,0,0,0,.082+v*.31+.052*Math.sin(q.step*2)*v+q.air*.23);
 let neck=pose(spine,0,.708,.018,-.17*v),arms=[],legs=[];
 for(let j of [-1,1]){
 let a=pose(spine,j*.242*cfg.wide,.42,0,-.416-.14*v,-.09*j,j*.097),b=pose(a,0,-.323,0,-1.26+.14*v),w=pose(b,0,-.321,0,.48);
 arms.push([a,b,w]);legs.push(leg7(root,hp,{side:j,x:j*(k.seat>1.6?.48:.39),y:h-.609,z:.091,theta:.043,bank:-.046*j},cfg))
 }
 return riderPose11({hips,spine,neck,arms,legs,blade:pose(arms[0][2],0,0,0),breath:0,cfg,wind:0,v,air:q.air,tilt:q.lean,lean:v*.26},q===ride10)
}
const coachBodies10=[0,1].map(covered=>meshFrom(b=>{
 box9(b,3,nightWood9,0,.76,0,1.92,.27,3.18);
 for(let s of [-1,1]){
 box9(b,3,oak9,s*.633,.95,2.53,.124,.137,3.84);
 for(let i=0;i<3;i++)box9(b,3,covered?blue9:rope9,.946*s,.994+i*.187,0,.103,.177,3.19);
 for(let j of [-1,1]){
 box9(b,3,covered?blue9:oak9,0,1.19,1.56*j,1.89,.664,.117);
 box9(b,3,rope9,s*.882,1.96,1.42*j,.123,2.073,.13);
 lantern(b,s*.934,2.6,j*1.55,1.2)
 }
 if(covered){box9(b,3,gold9,.946*s,1.54,0,.095,.072,3.27);box9(b,3,blue9,.94*s,2.67,0,.12,.279,3.13)}
 }
 if(covered){
 b.mat=10;b.sphere(0,2.95,0,1.173,.306,1.92,blue9,20,8);box9(b,5,gold9,0,2.82,0,2.31,.097,3.59);
 for(let j of [-1,1])for(let i of [-1,1])box9(b,10,hex(0xa63f3b),j*.94,2.092,i*1.214,.08,1.14,.414)
 }else for(let j of [-1,1])barrel9(b,.42*j,-.66,.92);
 box9(b,3,oak9,0,1.294,.91,1.56,.19,.56)
}));
function coachDraw10(x,z,a,d,s,covered,npc=false){
 let m=model(x,height(x,z)+.023,z,a),f=pt(m,0,0,3.69);
 draw(coachBodies10[+covered],m);for(let j of [-1,1])for(let l of [-1,1])draw(wheel9,pose(m,j*1.063,.616,l*.998,d/.61));
 horse10At(f[0],height(f[0],f[2]),f[2],a,0,d*1.29,s,true);
 let seat=pt(m,0,.87,.767);
 if(P.road.trip&&!npc){let cfg=physique(P,true),bones=seat10(model(seat[0],seat[1]-mounts10[P.road.active].seat+.473,seat[2],a,cfg.s,cfg.s,cfg.s),cfg);
 dressed(P,bones,true,white,htmlColor(P.hair),htmlColor(P.skin))}
}
function drawLand10(){
 let l=P.road,q=ride10;
 if(l.trip)coachDraw10(P.x,P.z,playerYaw,l.trip.miles,q.speed,l.trip.covered);
 else if(l.mounted)horse10At(P.x,py,P.z,playerYaw,l.active,q.step,q.speed,true,q.air,q.lean);
 for(let a of yards10)if(a.coach>=10&&dist(P,a)<36){if(!l.trip)coachDraw10(a.x+5.5,a.z-.5,0,0,0,true)}else if(dist(P,a)<40){
 for(let j of [-1,1]){let x=a.x+8+j*1.55,z=a.z-4.17;horse10At(x,height(x,z),z,-j*.26,j<0?0:1,0,0)}
 if(!l.trip&&dist(P,a)<30)coachDraw10(a.x-5.3,a.z-9,.13,0,0,true)
 }
 for(let a of wild10)if(dist(a,P)<42&&!(l.owned&(1<<a.type)))horse10At(a.x,height(a.x,a.z),a.z,a.angle,a.type,a.step,a.pace,false);
 for(let q of doors10)if(dist(P,q)<34)for(let i=0;i<15;i++){
 let t=worldTime*.57+i*.419;draw(rig.spark,model(q.x+1.57*Math.sin(t),height(q.x,q.z)+.17+((t*1.5)%4.2),q.z-.014+.13*Math.sin(i),t,1,1.6,1),vaults8[q.dungeon].glow)
 }
}
