// Court dressings are built in a local frame facing out of the wall bay.
function dais193(b,i,tile,beam,trim,stone){
 const box=(m,c,x,y,z,w,h,d)=>box9(b,m,c,x,y,z,w,h,d);
 let silk=medium193(15),brick=medium193(2);
 if(i===0){
  box(3,beam,0,1.53,.36,3.12,3.06,.28);
  for(let s of [-1,1]){
   let root=[0,2.91,-.14];
   for(let j=1;j<=4;j++){
    let q=[s*.36*j,2.9+.12*j*j*.63,-.25];
    cord(b,[root,q],.088,trim,6);
    cord(b,[q,[q[0]-.12*s,q[1]+.36,q[2]]],.055,lime191,4);root=q
   }
  }
  box(3,beam,0,.59,-.08,3.3,.76,1.09);box(10,rose191,0,1,-.08,2.8,.17,.99)
 }else if(i===1){
  for(let j=0;j<5;j++){
   let h=j===2?4.23:j%2?2.78:3.47;
   box(4,beam,(j-2)*.6,h/2,.42,.58,h,.64);
   box(6,light191,(j-2)*.6,h*.62,.06,.071,h*.46,.046)
  }
  box(5,trim,0,.81,-.26,2.92,.29,1.22);
  box(brick,stone,0,.41,-.26,2.37,.82,1)
 }else if(i===2){
  for(let j=-2;j<=2;j++){
   box(3,beam,j*.68,1.95,.5,.68,3.78,.14);
   box(10,light191,j*.68,1.95,.41,.61,3.56,.08)
  }
  b.mat=5;b.sphere(0,2.33,.31,.88,.88,.08,rose191,16,8);
  for(let t of [-1,1])box(10,rose191,t*.77,.42,-.26,1.22,.33,1.06)
 }else if(i===3){
  box(10,tile,0,.64,0,3.12,.78,1.33);
  for(let s of [-1,1]){
   box(10,trim,s*1.46,1.2,0,.44,.54,1.3);
   box(5,trim,s*1.61,2.09,.47,.14,4.12,.21);
   b.mat=10;b.sphere(s*.65,1.29,.18,.61,.56,.36,rose191,10,6)
  }
  for(let j=-2;j<=2;j++)b.sphere(j*.69,3.97,0,.46,.48,1.33,tile,10,5)
 }else if(i===5){
  for(let s of [-1,1])for(let j=0;j<4;j++){
   let h=4.34-.28*j;
   cord(b,[[1.4*s,0,0],[.31*s,1.28,.32],[s*j*.43,h-.47,.43]],.14,beam,6);
   b.mat=silk;b.sphere(s*j*.43,h-.51,.28,.41,.55,.21,j%2?trim:tile,9,6)
  }
  box(3,beam,0,.84,-.16,2.62,.46,1.19)
 }else if(i===6){
  for(let j=0;j<3;j++)box(4,stone,0,j*.31+.22,.13*j,3.61-j*.31,.37,1.51-j*.15);
  for(let s of [-1,1]){
   b.mat=medium193(6);b.cone(s*1.67,.1,.16,.34,.24,3.7,stone,12);
   banner(b,s*.81,3.44,.41,tile,1.42)
  }
  box(4,stone,0,3.92,.16,4.2,.48,.78)
 }else if(i===7){
  for(let j=0;j<8;j++){
   let a=PI*j/4;
   cord(b,[[0,2.57,.45],[1.45*Math.sin(a),2.57+1.45*Math.cos(a),.45]],.075,trim,6)
  }
  b.mat=5;b.sphere(0,2.57,.4,.26,.26,.13,trim);
  box(3,beam,0,.67,-.18,3.05,.84,1.17);
  box(10,tile,0,1.14,-.18,3.02,.17,1.15)
 }else if(i===8){
  for(let j=0;j<4;j++)box(4,j%2?tile:stone,0,j*.28+.17,.05*j,3.46-j*.31,.34,1.66-j*.18);
  for(let s of [-1,1]){
   box(4,stone,s*1.44,2.09,.41,.59,4.19,.63);
   box(5,trim,s*1.44,3.91,.12,.86,.65,.88);lantern(b,s*1.44,3.22,-.16,.68)
  }
  box(4,tile,0,4.28,.42,3.64,.42,.83)
 }else{
  box(4,stone,0,.13,0,3.1,.26,1.66);
  for(let t of [-1,1]){
   box(3,beam,t*.74,.72,0,1.32,.89,1.12);
   box(10,tile,t*.74,1.22,0,1.24,.21,1.08);
   box(10,tile,t*.74,2.07,.57,1.27,2.74,.25);
   for(let j of [-1,1])box(5,trim,t*.74+j*.59,2.05,.37,.12,3.24,.18);
   b.mat=5;b.sphere(t*.74,3.49,.41,.23,.31,.12,gold9,8,5)
  }
  arch9(b,0,3.21,.55,1.62,1.12,gold9,.19)
 }
 if(i===0||i===4){
  box(10,tile,0,.043,-2.1,2.85,.04,3.17);
  for(let t of [-1,1])box(5,trim,1.23*t,.069,-2.1,.12,.025,3.15);
  if(i===4)for(let j=0;j<8;j++)cord(b,[[0,.077,-2.21],[.84*Math.cos(j*PI/4),.077,-2.21+.84*Math.sin(j*PI/4)]],.026,trim,6)
 }else if(i===5||i===3||i===8){
  for(let j=0;j<4;j++){
   b.mat=10;b.cone(0,.013+j*.022,-1.82,2.8-j*.29,2.8-j*.29,.036,j%2?tile:trim,[12,8,6][[5,3,8].indexOf(i)])
  }
 }else if(i===2)for(let t of [-1,1])box(10,hex(0xaba171),t*.91,.047,-2.07,1.79,.079,2.54);
 if(i===1||i===4||i===8)for(let t of [-1,1]){
  b.mat=5;b.cone(t*2,.01,-.17,.33,.19,1.62,beam,8);b.cone(t*2,1.62,-.17,.24,.49,.34,trim,9);
  b.mat=6;b.sphere(t*2,2.19,-.17,.27,.52,.26,hex(i===8?0x88f7cf:0xffb951),9,5)
 }
 if(i===5||i===2||i===3)for(let t of [-1,1]){
  cord(b,[[t*2.06,4.81,.02],[t*2.06,3.26,.02]],.031,beam,5);
  lantern(b,t*2.06,3.26,.02,2.28)
 }
}
function features193(b,p,a,f){
 let {x,z,w,h:d,id}=a,i=p.i,[wall,tile,wood,trim]=pigments192[i],y=f*5;
 if(!id)return;
 if(i===1&&f===-5&&id===1){
  for(let j=0;j<24;j++){
   let u=j*TAU/24,X=x+5.6*Math.cos(u),Z=z+5.6*Math.sin(u);
   b.mat=6;b.cone(X,y+.018,Z,.82,.82,.035,hex(0xf97b32),8);
   if(j%3===1){
    b.mat=5;b.cone(X,y+3.23,Z,.4,.64,1.52,trim,8);
    b.mat=6;b.cone(X,y+3.04,Z,.48,.42,.4,light191,8)
   }
  }
  for(let k of [-1,1])box9(b,4,tile,x+k*5.5,y+.071,z,4.03,.055,3)
 }
 if(f)return;
 let m=medium193(style193[i][1]);
 if(i===0&&id===1){
  for(let t of [-1,1]){
   box9(b,3,wood,x,y+4.29,z+t*3.55,w*2,.4,.43);
   for(let j of [-1,1])cord(b,[[x+w*j,y+2.43,z+t*3.55],[x+j*(w-3.3),y+4.32,z+t*3.55]],.24,wood,6)
  }
  for(let j=-2;j<=2;j++){box9(b,4,base191,x+j*2,y+4.14,z,1.6,.61,1.73);lantern(b,x+j*2,y+3.36,z,1.36)}
 }
 if(i===2&&id===2)for(let j=-2;j<=2;j++){
  box9(b,10,hex(0xbcac70),x,y+.027,z+j*3,w*1.23,.04,2.85);
  for(let t of [-1,1])box9(b,10,tile,x+w*.58*t,y+.057,z+j*3,.16,.038,2.87)
 }
 if(i===3&&id===3){
  for(let t of [-1,1])for(let j=-2;j<=2;j++){
   arch9(b,x+j*4,3.26,z+t*2.88,2,1.18,trim,.17);
   lantern(b,x+j*4,y+3.44,z+t*2.88,.63)
  }
 }
 if(i===4&&id===2){
  for(let t of [-1,1])for(let j=-2;j<=2;j++){
   box9(b,10,j%2?rose191:blue191,x+j*2.66,y+2.49,z+t*4.73,1.22,2.26,.12);
   box9(b,5,trim,x+j*2.66,y+2.57,z+t*4.62,.08,2.34,.11)
  }
 }
 if(i===5&&id===4)for(let j=0;j<24;j++){
  let u=j/24*TAU,X=x+w*.62*Math.sin(u),Z=z+d*.64*Math.cos(u);
  cord(b,[[X,y+4.9,Z],[X,y+3.2,Z]],.04,wood,4);
  b.mat=1;b.sphere(X,y+3.07,Z,.53,.37,.49,tile,7,5);
  b.mat=6;b.sphere(X,y+2.83,Z,.2,.23,.2,j%3===0?light191:hex(0xe992e2),7,4)
 }
 if(i===6&&id===2){
  for(let k=0;k<3;k++)for(let j=0;j<14;j++){
   if(j>=5&&j<=8)continue;
   let t=PI*(.04+.92*j/13),r=4+k*.91;
   box9(b,4,k%2?trim:wall,x+r*Math.cos(t),y+.17+k*.16,z-r*Math.sin(t),1.48,.34+k*.32,1.08)
  }
 }
 if(i===7&&id===1){
  b.mat=m;b.cone(x,y+.027,z,6,6,.052,wood,24);
  for(let k=0;k<16;k++){
   let u=TAU*k/16;
   cord(b,[[x,y+.114,z],[x+(k%2?3:5.66)*Math.cos(u),y+.114,z+(k%2?3:5.66)*Math.sin(u)]],.08,k%2?wall:trim,4)
  }
 }
 if(i===8&&id===1){
  for(let t of [-1,1]){
   let X=x+5*t,Z=z+d+.51;
   box9(b,5,trim,X,y+4.53,Z,2.9,.6,2.56);
   for(let j=-2;j<=2;j++)box9(b,.41,hex(0x72dbe9),X+j*.51,y+2.16,Z+1.49,.52,4.43,.23);
   box9(b,.37,hex(0x57b4c8),X,y+.05,Z+1.49,3.72,.1,3.13)
  }
 }
}

