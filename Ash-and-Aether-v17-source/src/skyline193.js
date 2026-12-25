// Roofs sit above the navigable space. Every lookout keeps an open viewing gallery.
function cupola193(b,x,y,z,r,h,c){
 let rad=r;b.mat=5;b.cone(x,y,z,r*1.06,r,.35,gold9,16);
 for(let k=1;k<=6;k++){
  let u=k/6,v=Math.sqrt(1-u*u)*r;
  b.mat=medium193(13);b.cone(x,y+.33+(k-1)*h/6,z,rad,v,h/6+.03,c,16);rad=v
 }
 b.mat=5;b.cone(x,y+h,z,.26,0,1+h*.28,gold9,7)
}
function piers193(b,x,y,z,w,d,h,wood){
 for(let i of [-1,1])for(let j of [-1,1]){
  box9(b,3,wood,x+w*i,y+h/2,z+d*j,.54,h,.54);
  box9(b,5,gold9,x+w*i,y+h-.32,z+d*j,.82,.39,.82)
 }
}
function watch193(b,i,x,Y,z,j){
 let y=Y+9,[stone,tile,wood,trim]=pigments192[i];if(j%3===2)return;
 piers193(b,x,Y+4.8,z,3.5,3.5,4.2,wood);
 b.mat=3;
 if(i===2)eave192(b,x,y,z,6.5,6.4,4,tile);
 if(i===0)roof191(b,x,y,z,5.7,5.7,8,tile,wood,j%2);
 if(i===7||i===3)cupola193(b,x,y,z,5.8,i===3?6:3.4,tile);
 if(i===5){
  b.cone(x,y,z,6.4,1,5.5,tile,10);b.cone(x,y+3,z,4.2,0,8,trim,10)
 }
 if(i===1||i===8||i===6){
  b.mat=4;for(let l=0;l<3;l++)b.cone(x,y+l*1.18,z,6-l*1.3,5.9-l*1.3,1.2,l%2?trim:tile,i===1?6:i===6?14:4);
  b.mat=6;b.sphere(x,y+4,z,1.2,1.4,1.2,light191,9,5)
 }
}
function skyline193(b,p,a){
 frontage193(b,p,a);
 let i=p.i,{x,z,w,h:d,id}=a,y=5*a.n,[stone,tile,wood,trim]=pigments192[i],r=Math.min(w,d),start=b.a.length;
 const box=(m,c,X,Y,Z,W,H,D)=>box9(b,m,c,X,Y,Z,W,H,D);
 if(!id){
  piers193(b,x,y,z,w-a.k*.55-.5,d-a.k*.55-.5,4.7,wood);
  y+=4.7;slab193(b,a,y,4,wood)
 }
 if(i===0){
  // Overlapping timber gables with crossed ridge horns and a smoke vent.
  let H=id===1?10:r*1.11;
  roof191(b,x,y,z,w+1,d+1,H,tile,wood,false);
  for(let s of [-1,1]){
   for(let t of [-1,1])cord(b,[[x+t*w,y,z+s*(d+1.08)],[x-t*2.5,y+H+2,z+s*(d+1.08)]],.27,trim,6);
   if(id===1)roof191(b,x+w*.5*s,y,z+3,w*.36,d,6,wood,trim,false)
  }
  box(4,base191,x+1,y+H,z,2.36,5,2.16);box(4,trim,x+1,y+H+2.46,z,2.97,.45,2.86)
 }else if(i===1){
  for(let j=0;j<4;j++){
   let u=j/5;box(4,j===1?trim:tile,x,y+.86+j*1.7,z,2*w*(1-u)+1,1.79,d*2*(1-u)+1)
  }
  for(let t of [-1,0,1]){
   let X=x+t*w*.64,h=t?10:15;
   b.mat=4;b.cone(X,y,z,2.73,1.35,h,wood,6);
   for(let l of [0,1,2]){b.mat=l===1?6:5;b.cone(X,y+h-3+l,z,1.72,1.67,.74,l===1?hex(0xfd7a30):trim,6)}
  }
 }else if(i===2){
  for(let f=1;f<a.n;f++)eave192(b,x,f*5-.18,z,w+1.65,d+1.65,1.42,tile);
  let n=id===0?3:id===1?2:1;
  for(let j=0;j<n;j++){
   let k=1-j*.19;
   if(j)box(4,stone,x,y+j*4,z,1.5*k*w,5,1.52*k*d);
   eave192(b,x,y+j*4,z,w*k+2.1,d*k+2,4.15,tile)
  }
  b.mat=5;b.cone(x,y+4*n,z,.34,0,4,gold9,8)
 }else if(i===3){
  cupola193(b,x,y,z,r*.98,r*.89,tile);
  for(let s of [-1,1])for(let t of [-1,1]){
   let X=x+s*(w-a.k*.58-.9),Z=z+t*(d-a.k*.58-.9),H=id===1?10:4;
   b.mat=4;b.cone(X,y,Z,1.34,1.19,H,stone,10);
   b.cone(X,y+H-1,Z,1.69,1.68,.47,wood,10);cupola193(b,X,y+H,Z,1.52,2,trim)
  }
 }else if(i===4){
  if(id===4||!id){
   b.mat=3;b.cone(x,y,z,r+1.9,.18,17,tile,16);
   b.mat=5;b.cone(x,y+16,z,.29,.1,5,trim,8);banner(b,x,y+20,z,tile,2.53)
  }else roof191(b,x,y,z,w+.8,d+.8,7,tile,stone,w>d);
  for(let s of [-1,1])for(let t of [-1,1]){
   let X=x+s*(w-a.k*.44),Z=z+t*(d-a.k*.44);
   b.mat=4;b.cone(X,y-2,Z,1.55,1.93,4,stone,10);
   b.mat=3;b.cone(X,y+2,Z,2.44,.08,id===1?11:6,tile,10)
  }
 }else if(i===5){
  // Buttress roots follow the outside of the chamfered walls.
  for(let t of [-1,1])for(let s of [-1,1]){
   let X=x+s*(w-a.k*.42),Z=z+t*(d-a.k*.42);
   cord(b,[[X+s*1.83,.12,Z+t*1.87],[X,4,Z],[X-s*.51,y,Z],[x,y+6,z]],1.02,wood,7);
   b.mat=1;b.sphere(X,y+3,Z,r*.93,3.72,r*.88,tile,10,5);
   for(let l=0;l<3;l++)cord(b,[[X+l,y+2,Z],[X+l-.41,y-2-l,Z]],.13,wood,4)
  }
  b.mat=1;b.sphere(x,y+5,z,w+1,5,d+1,hex(0x568a56),14,7);
  b.mat=5;b.cone(x,y+7,z,2.5,0,10,trim,7)
 }else if(i===6){
  if(id===2||id===1){
   for(let j=0;j<14;j++){
    let t=j*TAU/14;b.mat=4;b.cone(x+(r-.8)*Math.cos(t),y,z+(r-.8)*Math.sin(t),.47,.4,4,stone,8)
   }
   cupola193(b,x,y+4,z,r+.35,4,hex(0xac6740))
  }else roof191(b,x,y,z,w+.74,d+.78,4,tile,stone,w>d);
  if(!id){
   piers193(b,x,y+2,z,2,2,6,stone);
   b.mat=5;b.cone(x,y+4,z,2,.9,3,trim,12);cupola193(b,x,y+8,z,3.76,4,tile)
  }
 }else if(i===7){
  if(!id){
   for(let j=0;j<4;j++){b.mat=4;b.cone(x,y+3*j,z,5-j*.4,4.6-j*.4,3,j%2?tile:stone,12)}
   b.mat=5;b.cone(x,y+12,z,5.1,5,.57,wood,12);
   b.mat=6;b.cone(x,y+12.57,z,2.14,2.14,4.6,light191,12);
   piers193(b,x,y+12,z,2.23,2.23,5.36,wood);
   b.mat=3;b.cone(x,y+17,z,4.13,0,4,tile,12)
  }else for(let t of [-1,1]){
   let X=x+t*w*.43;b.mat=3;
   for(let s of [-1,1])b.quad([X+s*w*.56,y,z-d],[X+s*w*.56,y,z+d],[X,y+9,z+d],[X,y+2,z-d],s>0?tile:stone);
   box(3,wood,X,y+4.97,z+d,.24,10,.24)
  }
 }else{
  for(let j=0;j<6;j++){
   let k=1-j*.125;
   box(4,j%2?stone:tile,x,y+j*1.4+.66,z,k*w*2+1,1.48,k*d*2+1)
  }
  piers193(b,x,y+8,z,w*.29,d*.29,3.65,trim);
  box(4,wood,x,y+11.6,z,.81*w,1,.81*d);
  b.mat=5;b.cone(x,y+12,z,1.51,0,5,trim,4)
 }
 clad193(b,start,i)
}

function garden193(b,i,x,y,z){
 let [stone,tile,wood,trim]=pigments192[i];
 for(let s of [-1,1]){
  for(let j=-3;j<=3;j++)plant17(b,x+j,y,z+s*4.43,.95,1.31,.35*j,landFlower17(i));
  if(i===3||i===7||i===8||i===2)box9(b,.37,hex(0x46a4ac),x+s*4,y+.03,z,1.57,.09,7);
  if(i===6||i===5){
   for(let t of [-1,1])box9(b,3,wood,x+3*s,y+1.93,z+t*3,.39,3.88,.39);
   box9(b,3,wood,x,y+3.79,z+3*s,7,.28,.39);
   for(let j=0;j<6;j++)box9(b,1,tile,x+3*s,y+4,z+j-2.5,1.76,1.04,1.69)
  }
 }
 if(i===8||i===1||i===3||i===7)waterGarden191(b,x,y,z);
 if(i===0||i===2||i===3||i===5||i===6||i===7)bough17(b,x,y,z,i===0?10:6,i);
 if(i===1||i===8){
  for(let j=0;j<8;j++){
   let a=j*PI/4;b.mat=5;b.cone(x+3*Math.cos(a),y,z+3*Math.sin(a),.71,.06,2.5+2*Math.sin(a*3),i===1?hex(0x94daed):trim,6)
  }
 }
 if(i===0)for(let t of [-1,1]){
  box9(b,3,wood,x+4*t,y+1,z,.4,2,.39);
  for(let j=0;j<4;j++){b.mat=3;b.sphere(x+4*t,y+1.7,z+.06*j,1-j*.25,1-j*.25,.13,j%2?trim:rose191,12,6)}
 }
}
function buildKeep193(b,p){
 let start=b.a.length,i=p.i,[wall,tile,wood,trim,grass]=pigments192[i];
 cutSlab193(b,p,-36,-26,72,52,-.12,1,grass);
 for(let x=-35;x<36;x+=2)for(let z=-25;z<26;z+=2)if(waterCourt193(p,x,z)){
  b.mat=i===1?6:.37;
  b.quad([x-1,-.054,z-1],[x-1,-.054,z+1],[x+1,-.054,z+1],[x+1,-.054,z-1],hex(i===1?0xf87520:0x3098a9))
 }
 let gate=p.rooms[p.entry];
 box9(b,medium193(style193[i][1]),wall,gate.x/2,.005,25.7,Math.abs(gate.x)+5,.04,3.12);
 let ranges=b.royalRanges={plan:p,levels:[]};
 for(let f=p.bottom;f<=p.top;f++){
  let first=b.a.length/10;
  floors193(b,p,f);
  ranges.levels.push({f,first,end:b.a.length/10})
 }
 for(let a of p.rooms)skyline193(b,p,a);
 for(let t of [-1,1]){
  box9(b,3,wood,gate.x+3.07*t,3,gate.z+gate.h+.69,.24,6,.25);
  banner(b,gate.x+3.07*t,5.33,gate.z+gate.h+.82,tile,1.49)
 }
 clad193(b,start,i);
 shift191(b,start,p.cx,p.y,p.cz)
}
// Screen the tall stair cores with local structures. Keep entry bays clear.
function frontage193(b,p,a){
 let i=p.i,{x,z,w,h:d,n,k,id}=a,[stone,tile,wood,trim]=pigments192[i],h=n*5;
 let beam=(X,Y,Z,W,H,D,c=wood)=>box9(b,3,c,X,Y,Z,W,H,D);
 if(!i){
  for(let face of [-1,1])for(let y=5;y<h;y+=5){
   let Z=z+face*(d+.41);
   for(let t of [-1,1]){
    let X=x+t*(w-k-.31);
    cord(b,[[X,y+.16,Z],[x,y+4.44,Z]],.23,wood,5);
    cord(b,[[X,y+4.6,Z],[x,y+.14,Z]],.18,wood,5)
   }
   beam(x,y,Z,2*w-k,.52,.55)
  }
  if(!id)for(let s of [-1,1])for(let t of [-1,1]){
   let X=x+s*(w-.74),Z=z+t*(d-.74);
   cord(b,[[X,2,Z],[X,h,Z],[X,h+6,Z]],.53,wood,8);
   beam(X,h-5,Z,3.44,.65,2.96);
   banner(b,X,h-5.4,Z+1.36,tile,2.5)
  }
 }
 if(i===1&&!id){
  // Split rock escarpment behind the west battery.
  for(let j=0;j<16;j++){
   let t=PI*(1.156+j*.046),X=x+(w+2.44)*Math.cos(t),Z=z+(d+4.17)*Math.sin(t);
   let H=(.31+.58*hash(78,j))*h;
   b.mat=medium193(4);b.cone(X,-.06,Z,3.67,2.96,H,col(wood,.71+.56*hash(j,6)),6);
   b.mat=1;b.cone(X,H-.13,Z,3.15,.26,2.02,hex(0xe0eef6),6)
  }
 }
 if(i===2&&id===p.entry){
  for(let t of [-1,1]){
   beam(x+t*4.19,4,z+d+.85,.58,8,.6,wood);
   beam(x+t*4.19,1,z+d+.85,.76,2,.74,tile);
   lantern(b,x+t*3.09,5.31,z+d+.88,1.55)
  }
  beam(x,6.07,z+d+.87,11.26,.53,.54);
  beam(x,7.58,z+d+.82,13.75,.68,.78);
  eave192(b,x,7.95,z+d+.88,7.43,1.36,1.43,tile)
 }
 if(i===3||i===6){
  for(let f=1;f<n;f+=2){
   if(p.levels[f].doors.some(g=>g.id===id&&g.side===0))continue;
   let N=Math.max(2,Math.floor((w-k)*.67)),r=(w-k)/N,Y=f*5,Z=z+d+1.45;
   box9(b,4,stone,x,Y,Z-.71,(w-k)*2+.55,.42,2.11);
   for(let j=0;j<=N;j++){
    let X=x+(2*j-N)*r;
    b.mat=4;b.cone(X,Y,Z,.21,.14,4.74,stone,8);
    box9(b,5,trim,X,Y+3.41,Z,.54,.26,.54);
    if(j<N){
     arc193(b,X+r,Y+3.44,Z,r,i===3?1.31:.84,i===3?tile:stone,.23);
     box9(b,i===3?medium193(15):4,i===3?wood:stone,X+r,Y+.48,Z,2*r,.94,.27)
    }
   }
  }
 }
 if(i===4&&(id===4||id===1||!id)){
  for(let s of [-1,1])for(let t of [-1,1]){
   let X=x+s*(w-k*.33+.1),Z=z+t*(d-k*.33+.1);
   b.mat=4;b.cone(X,.15,Z,1.48,1.26,h,stone,10);
   for(let f=1;f<n;f++)b.cone(X,f*5-.47,Z,1.57,1.64,.51,wood,10)
  }
  if(id===1)for(let t of [-1,1])banner(b,x+t*3,14,z+d+.82,blue191,3.4)
 }
 if(i===5){
  for(let t of [-1,1])for(let s of [-1,1]){
   let X=x+(w-k*.36)*s,Z=z+(d-k*.36)*t;
   for(let j=1;j<=5;j++){
    let Y=.75*h*j/5;
    cord(b,[[X,Y,Z],[X+s*1.62,Y+3,Z+t*2.13],[X+s*2.7,Y+3.27,Z+t*3.18]],[.63,.34,.15],wood,6);
    b.mat=1;
    for(let k=0;k<3;k++)b.sphere(X+2.7*s+k-1,Y+3.61+.84*hash(j,k),Z+t*(2+k),2.83,1.24,2.16,col(tile,1.12+.49*hash(k,j)),8,4)
   }
  }
 }
 if(i===7&&id===p.entry){
  for(let t of [-1,1]){
   let X=x+7*t,Z=z+d+1.22;
   beam(X,6,Z,.45,12,.46);
   beam(X+2*t,8,Z,6.4,.37,.44);
   cord(b,[[X,11.6,Z],[X+5*t,8,Z],[X+5*t,4.92,Z]],.103,wood,5);
   box9(b,3,wood,X+5*t,4.24,Z,1.57,1.56,1.58)
  }
 }
 if(i===8){
  for(let f=1;f<n;f++){
   let y=f*5;
   for(let s of [-1,1]){
    box9(b,4,stone,x,y,z+(d+.61)*s,w*2-k,.48,1.92);
    for(let j=0;j<8;j++){
     let X=x+(w-k)*(j-3.5)/3.75,Z=z+s*(d+1.64);
     if(p.levels[f-1].doors.some(g=>g.id===id&&g.side===(s>0?0:2)&&Math.abs(X-g.x)<g.w/2+.5))continue;
     cord(b,[[X,y,Z],[X+.34,y-1-hash(j,f)*2.52,Z]],.12,hex(0x467641),4);
     b.mat=1;b.sphere(X,y+.21,Z,1.02,.53,.71,hex(0x568246),7,4)
    }
   }
  }
 }
}
