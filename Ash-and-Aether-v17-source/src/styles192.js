// Local carpentry and masonry. Shared collision dimensions leave a clear
// threshold in every style. Far-view detail is part of the static tile.
const pigments192=[
 [0xb58050,0x254f47,0x523728,0xe7b173,0x627344],
 [0x8b9ba5,0x343f56,0x48505c,0xd49b51,0xbcc9ce],
 [0xf3dfbd,0x333b50,0x9c3123,0xffc37a,0x879154],
 [0xe3ae6f,0x167b83,0x885334,0xfada7e,0xca9756],
 [0xe3c697,0x315e61,0x5a3c30,0xffc763,0x819b53],
 [0xe2ead1,0x287465,0x466350,0xc3f1aa,0x528861],
 [0xf5e2c6,0xad4932,0x7f4d3d,0xe5b073,0x95905e],
 [0xecece0,0x275b9d,0x354f69,0x88ddd8,0x91ad7a],
 [0xb2ab7b,0x6b5437,0x49382e,0xe5c45c,0x48804a]
].map(a=>a.map(hex));
function tintCourt192(b,start,i){
 let [stone,tile,beam,trim]=pigments192[i],a=b.a;
 for(let j=start;j<a.length;j+=10){
  let m=a[j+9],shade=m===4?stone:m===3?(a[j+8]>a[j+6]?tile:beam):m===5?trim:m===10?tile:null;
  if(!shade)continue;
  let light=clamp(.51+.74*a[j+7],.51,1.1);
  for(let k=0;k<3;k++)a[j+6+k]=mix(a[j+6+k],shade[k]*light,.74);
  if(i===0&&m===4&&a[j+1]>4)a[j+9]=3
 }
}
function dome192(b,x,y,z,r,c){
 b.mat=5;b.cone(x,y,z,r*1.01,r,.33,gold9,14);
 b.mat=3;b.sphere(x,y+.22,z,r,r*.92,r,c,14,8);
 b.mat=5;b.cone(x,y+r,z,.19,.027,r*.51,gold9,6)
}
function eave192(b,x,y,z,w,d,h,c){
 b.mat=3;
 for(let s of [-1,1])for(let n=0;n<10;n++){
  function p(k,t){let u=k/5-1;return [x+u*(w-t*.29*w),y+t*h+(1-t)*.19*h*Math.pow(u,6),z+s*(1-t)*d]}
  b.quad(p(n,0),p(n+1,0),p(n+1,1),p(n,1),col(c,.86+.13*(n%2)),[0,.84,s*.54]);
  cord(b,[p(n,0),p(n+1,0)],.09,gold9,4)
 }
 for(let s of [-1,1])b.tri([x+s*w,y+.19*h,z-d],[x+s*w,y+.19*h,z+d],[x+s*w*.71,y+h,z],col(c,.72),[s*.82,.46,0]);
 box9(b,3,c,x,y+h,z,1.52*w,.24,.26)
}
function styleRoof192(b,i,w,d,h,r,c,s){
 let [stone,tile,beam,trim]=pigments192[i];
 if(i===2||i===5){
  eave192(b,0,h,0,w+.72,d+.84,r,c);
  if(i===5)for(let t of [-1,1]){b.mat=5;b.cone(t*w*.69,h+r,0,.24,0,1,trim,6)}
 }else if(i===3||i===7){
  box9(b,4,stone,0,h,0,w*2+.42,.3,d*2+.46);
  for(let t of [-1,1]){
   box9(b,4,stone,t*w,h+.47,0,.34,.83,2*d);
   box9(b,4,stone,0,h+.47,t*d,2*w,.83,.29)
  }
  if(s%3!==1)dome192(b,0,h+.08,-.5,Math.min(w,d)*.82,s%2?c:trim);
  else for(let j of [-1,1])box9(b,4,stone,j*w*.66,h+1.41,-d*.6,1.09,3.13,1.11)
 }else if(i===1||i===8){
  for(let j=0;j<4;j++)box9(b,i===8?3:4,j%2?c:col(c,.82),0,h+j*.62,0,2*w+1-j*1.36,.69,2*d+1-j*1.13);
  box9(b,5,trim,0,h+2.13,0,w,.18,d)
 }else{
  roof191(b,0,h,0,w+.68,d+.63,r,c,stone,i===6||s%2);
  if(!i)for(let t of [-1,1])cord(b,[[t*w,h,d+.65],[0,h+r,d+.65],[-t*.82,h+r+.63,d+.65]],.12,beam,5)
 }
}
function home192(b,a){
 let start=b.a.length,q=a.q,i=q.k.i,w=a.w/2,d=a.d/2,h=a.n*3.6,s=a.seed;
 let [stone,tile,beam,trim]=pigments192[i],c=col(tile,.81+hash(s,13)*.42),wall=col(stone,.8+hash(s,15)*.26),style=i===0?3:4;
 let box=(m,C,x,y,z,W,H,D)=>box9(b,m,C,x,y,z,W,H,D);
 box(4,base191,0,-.33,0,2*w+.38,.82,2*d+.26);
 box(style,wall,0,h/2,-d,2*w,h,.25);
 for(let t of [-1,1]){
  box(style,wall,t*w,h/2,0,.25,h,2*d);
  box(style,wall,t*(w+1.12)/2,h/2,d,w-1.12,h,.24);
  for(let z of [-d,d])box(3,beam,t*w,h/2,z,.27,h,.3);
  box(3,beam,t*1.13,1.39,d+.09,.18,2.71,.24);
  if(i===1||i===6||i===3)box(4,stone,t*(w-.07),1.68,d+1.81,.42,3.34,.42);
  else if(i===2||i===5)box(6,i===2?hex(0xff8650):trim,t*1.54,2.42,d+.42,.35,.63,.38)
 }
 for(let f=0;f<a.n;f++){
  let y=f*3.6,balcony=f===1&&s%3!==0;
  if(f){
   let k=d-1.65;
   box(3,beam,-.96,y-.09,0,2*w-1.92,.18,2*d);
   for(let t of [-1,1])box(3,beam,w-.96,y-.09,t*(k+.825),1.92,.18,1.65);
   stair191(b,w-1,y-3.6,k,1.69,k*2,3.6,12,3)
  }
  if(!f||balcony)box(style,wall,0,y+3.12,d,2.37,.96,.25);
  else box(style,wall,0,y+1.8,d,2.35,3.6,.25);
  box(3,beam,0,y+3.48,d+.2,2*w+.52,.21,.28);
  for(let t of [-1,1]){
   panel191(b,t*w*.65,y+1.73,d+.16,i===2?1.38:1.14,i===1?.94:1.47,beam);
   box(3,beam,t*w*.54,y+1.71,-d-.16,1.13,1.45,.16);
   box(6,light191,t*w*.54,y+1.72,-d-.27,.9,1.16,.09);
   box(3,beam,t*(w+.12),y+1.66,-.57,.12,1.52,1.26);
   box(6,light191,t*(w+.2),y+1.66,-.57,.12,1.3,.96)
  }
  if(balcony){
   box(3,beam,0,y-.08,d+.88,1.86*w,.22,1.95);
   box(3,beam,0,y+.96,d+1.78,1.84*w,.12,.12);
   for(let j=-4;j<=4;j++)box(3,beam,j*w*.22,y+.5,d+1.78,.11,.98,.11)
  }
  box(3,beam,-w+.92,y+.48,-d+1.83,1.43,.91,3);
  box(10,f?c:trim,-w+.92,y+1,-d+1.84,1.45,.16,2.99);
  if(f)box(10,lime191,-w+.92,y+1.18,-d+.78,1.17,.26,.64);
  else box(10,c,0,y+.087,0,1.7,.035,4)
 }
 if([1,6,3].includes(i)){
  box(4,wall,0,3.35,d+.97,2*w+.6,.37,2.47);
  if(i!==1)arch9(b,0,2.15,d+2.07,1.58,.96,trim,.16)
 }else if(a.n===1||s%3===0)for(let t=-2;t<=2;t++)box(10,t%2?c:lime191,t*.79,2.82,d+.97,.79,.16,2.21);
 if(i===7)for(let t of [-1,1])box(3,c,t*1.87,1.75,d+.22,.35,1.86,.18);
 if(i===8)for(let t of [-1,1])cord(b,[[t*w,3.38,d+.28],[t*w*.77,2.73,d+.42],[t*w*.85,1.54,d+.26]],.09,hex(0x528245),4);
 styleRoof192(b,i,w,d,h,i===0?3.9:2.35,c,s);
 if(a.label===q.landmark){
  let X=-w*.65;b.mat=4;b.cone(X,h,0,1.63,1.42,5.1,wall,10);
  dome192(b,X,h+5,0,1.72,trim);banner(b,0,h-.05,d+.64,c,1.66)
 }
 shift191(b,start,a.x,q.major?hill192(q,a.x-q.x,a.z-q.z):q.ground,a.z,a.face,a.side)
}
function crest192(b,q,top){
 const i=q.k.i,[stone,tile,beam,trim]=pigments192[i];
 const box=(m,c,x,y,z,w,h,d)=>box9(b,m,c,x,y,z,w,h,d);
 // Each skyline has its own structure, kept clear of the rooftop stair.
 if(i===0){
  for(let [x,z,w,d,h] of [[0,-13,22,6,11],[-23,1,6,13,7],[23,1,6,13,7]]){
   for(let s of [-1,1])for(let t of [-1,1])box(3,beam,x+s*w*.85,top+2,z+t*d*.84,.6,4,.6);
   roof191(b,x,top+4,z,w,d,h,tile,beam,w>d)
  }
  for(let s of [-1,1])for(let t=0;t<4;t++)box(3,beam,s*(14+t*4.7),top/2,20.45,.92,top,1.2)
 }else if(i===1){
  for(let j=-6;j<=6;j++){
   let x=j*6.53,h=40+32*hash(j,95);
   b.mat=4;b.cone(x,0,-25,6.3,3,h,hex(0x5a6978),7);
   b.cone(x,h*.78,-25,4.12,0,h*.33,hex(0xf1f4ff),7)
  }
  for(let s of [-1,1])for(let j=0;j<4;j++){
   let h=top+6-j*6,x=s*(8+j*7);
   box(4,beam,x,h/2,21.61,3.05,h,3.54);box(5,trim,x,h*.58,23.46,.56,h*.67,.23);
   box(6,hex(0x74ccef),x,h*.81,23.68,1.07,1.09,.27)
  }
 }else if(i===2){
  for(let j=1;j<=q.top;j++)for(let t of [-1,1])eave192(b,0,j*5-.1,t*21.1,35.5-j*.22,2.65,2.2,tile);
  for(let j=0;j<3;j++){
   box(4,stone,0,top+3.7+j*4,-12,23-4*j,4.2,11-j);
   eave192(b,0,top+5.3+4*j,-12,15-2*j,8-j,4,tile)
  }
 }else if(i===3||i===7){
  dome192(b,0,top+1,-10,i===3?12:9,i===3?gold9:tile);
  for(let t of [-1,1]){
   dome192(b,t*21,top,7,7,tile);
   for(let j of [0,1,2]){
    let x=t*(7+j*9);
    b.mat=4;b.cone(x,0,21.25,.83,.62,top+1,stone,11);
    for(let n=1;n<q.top;n+=2)arch9(b,x+4.5*t,n*5-2,21.61,4.38,2.3,trim,.42)
   }
   b.mat=4;b.cone(t*30,top,16,2.47,1.84,13,stone,12);
   dome192(b,t*30,top+13,16,2.4,trim)
  }
 }else if(i===5){
  b.mat=3;b.cone(0,0,-30,9,4,top+23,beam,14);
  for(let j=0;j<14;j++){
   let a=j*2.4,x=29*Math.cos(a),z=18*Math.sin(a)-7,y=top+12+j*.86;
   cord(b,[[0,top+2,-30],[x*.56,top+10,-12],[x,y,z]],[3,2,.65],beam,8);
   b.mat=1;b.sphere(x,y,z,13,6.5,10,hex(j%3?0x50966b:0x89c67b),10,6);
   cord(b,[[x,y,z],[x,y-9,z]],.066,trim,4);b.mat=6;b.sphere(x,y-9,z,.5,1,.49,hex(0xa0ffdf),6,4)
  }
  for(let t of [-1,1])for(let j=0;j<4;j++)cord(b,[[t*(7+6*j),0,23],[t*(8+5*j),18,21],[t*29,top,18],[0,top+9,-13]],[1.21,1.5,1,.8],beam,8)
 }else if(i===6){
  for(let s of [-1,1])for(let j=0;j<6;j++){
   let x=s*(4.8+j*4.8);b.mat=4;b.cone(x,0,22.51,.91,.68,top,stone,9);
   box(4,stone,x,top,22.51,2.16,.81,2.16)
  }
  roof191(b,0,top+.45,17,34,7,7,tile,stone,true);
  dome192(b,-16,top+2,-7,9.24,hex(0xbb795c))
 }else{
  for(let j=0;j<q.top;j++){
   for(let t of [-1,1]){box(4,j%2?stone:beam,0,j*5+4.72,t*(22.7-j*.32),78-j*2,.53,5.83-j*.61);box(4,stone,t*(35.5-j*.5),j*5+4.72,0,7-j,.53,40)}
   for(let t of [-1,1])box(1,hex(0x608042),t*26,j*5+5.44,25-j*.61,15,.78,1.5)
  }
  for(let j=0;j<6;j++)box(4,j%2?stone:beam,0,top+1+j*2,-11,31-j*4,2,17-j*2)
 }
}

// Gatehouses frame the bridge differently in each capital. Keep a clear
// passage on the ground and a straight east-west walk at battlement level.
function gate192(b,u,z,h,j,i){
 let [wall,tile,wood,gold]=pigments192[i],y=53;
 let box=(m,c,x,v,d,w,H,D)=>box9(b,m,c,u+x,y+v,z+d,w,H,D);
 let base=h+3.5;
 box(4,wall,0,h-.76,0,10,1.52,4.22);
 for(let t of [-1,1]){
  let x=7.75*t,X=u+x;
  if(i===3||i===5||i===7){
   b.mat=4;b.cone(X,y,z,3.56,3.03,h,wall,16)
  }else box(i===0?3:4,wall,x,h*.5,0,6.35,h,6.65);
  for(let s of [-1,1])box(4,wall,x,h+1.64,s*2.73,5.13,3.36,1.26);
  box(4,wood,x,base-.21,0,6.59,.55,6.71);
  for(let n of [0,1])box(5,gold,x,.61+n*(h-1),3.42,6.36,.25,.26);
  if(!i){
   roof191(b,X,y+base,z,4.28,4.3,6.8,tile,wood,false);
   for(let a of [-1,1]){
    cord(b,[[X+a*4.21,y+base,z+4.31],[X,y+base+6.83,z+4.31],[X-a*1.14,y+base+8.15,z+4.31]],.21,gold,6);
    box(3,wood,x+a*2.62,h/2,3.61,.49,h+1.43,.48)
   }
  }else if(i===1){
   for(let a=-1;a<=1;a++){
    let H=base+8-4*Math.abs(a);
    box(4,wood,x+a*2.52,H/2,3.34,1.74,H,1.15);
    box(5,gold,x+a*2.52,H/2,3.98,.21,H,.23);
    box(6,hex(0x8ee4ff),x+a*2.52,H-1.4,4.1,.72,1.52,.17)
   }
   box(4,wood,x,base+1,0,6.11,2.51,6.04)
  }else if(i===2){
   for(let a of [0,1]){
    box(3,wood,x,base+a*3+.91,0,5.12-a,2.27,5.19);
    eave192(b,X,y+base+a*3+1.8,z,5-a,4.55,2.71,tile);
    for(let s of [-1,1])lantern(b,X+s*3.34,y+base+a*3+1.66,z+3.83,1.21)
   }
  }else if(i===3){
   b.mat=4;b.cone(X,y+base,z,2.85,1.79,5.66,wall,12);
   b.mat=5;b.cone(X,y+base+5.56,z,2.45,2.27,.56,gold,12);
   dome192(b,X,y+base+6,z,2.38,tile);
   for(let s of [-1,1])arch9(b,X+s*1.54,y+2.3,z+3.46,1.29,2.45,gold,.36)
  }else if(i===5){
   b.mat=3;b.cone(X,y+base,z,2.94,.86,6.5,wood,10);
   for(let n=0;n<6;n++){
    let V=X+Math.sin(n)*4.26,W=z+Math.cos(n)*3.45;
    cord(b,[[X,y+base+3,z],[V,y+base+7+n%2,z],[V,y+base+9,W]],[.87,.68,.2],wood,7);
    b.mat=1;b.sphere(V,y+base+9,W,4.79,2.84,3.81,hex(n%2?0x449960:0x87bd6a),10,6);
    cord(b,[[V,y+base+8,W],[V,y+base+4,W]],.05,gold,4);lantern(b,V,y+base+4,W,.73)
   }
  }else if(i===6){
   roof191(b,X,y+base+.46,z,4.1,4,2.17,tile,wall,false);
   for(let s of [-1,1]){
    b.mat=4;b.cone(X+s*2.41,y,z+3.86,.6,.48,base,wall,12);
    for(let f of [.49,base-.32])box(4,wall,x+s*2.41,f,3.86,1.61,.79,1.52)
   }
   box(4,wall,x,base+.2,3.64,7.39,.61,1.59)
  }else if(i===7){
   b.mat=4;b.cone(X,y+base,z,3.29,2.48,3.24,wall,16);dome192(b,X,y+base+3.11,z,2.97,tile);
   for(let s of [-1,1]){box(3,wood,x+s*2,base+3,3,.14,7,.14);box(10,tile,x+s*2+.75,base+5.61,3,1.5,1,.11)}
  }else{
   for(let n=0;n<6;n++)box(4,n%2?wall:wood,x,base+n*1.04,0,7.24-n,1.13,7.23-n);
   for(let s of [-1,1])for(let a=0;a<6;a++){
    let X=x+2.43*s+Math.sin(a)*.27;
    box(1,hex(0x3c6b37),X,base-a*1.19,3.77,1.35,1.66,.67);
    box(1,hex(0xaa4657),X,base-a*1.19,4.18,.42,.48,.41)
   }
  }
  banner(b,X,y+h+2.76,z+(i===1?4.31:3.74),tile,1.97);
  box(3,wood,t*4,.58,7,.24,1.21,11);
  cord(b,[[u+4*t,y+4.56,z+2],[u+4*t,y+.45,z+12]],.086,wood,6);
  for(let n of [3,11])lantern(b,u+4*t,y+1.3,z+n,.84)
 }
 if(i===0||i===2||i===5||i===8){
  if(i===2)eave192(b,u,y+base,z,7.5,3.93,2.3,tile);
  else roof191(b,u,y+base,z,6,3.45,2.54,tile,wood,true)
 }else arch9(b,u,y+2.9,z+2.18,4.46,h-4.41,gold,.42);
 for(let s of [-1,1])box(5,gold,0,h+.24,s*2.04,10,.5,.32);
 for(let n=0;n<17;n++)box(3,n%2?oak9:pale9,0,.035,2.3+n*.62,8,.16,.59)
}
