const lime191=hex(0xdfccae),base191=hex(0x908677),blue191=hex(0x205569),teal191=hex(0x176160),dark191=hex(0x46302c),light191=hex(0xffdc87),rose191=hex(0x9f3640);
function shift191(b,start,x,y,z,c=1,s=0){
 let a=b.a;
 for(let i=start;i<a.length;i+=10){
  let u=a[i],v=a[i+2],X=a[i+3],Z=a[i+5];
  a[i]=x+u*c+v*s;a[i+1]+=y;a[i+2]=z-u*s+v*c;
  a[i+3]=X*c+Z*s;a[i+5]=-X*s+Z*c
 }
}
function stair191(b,x,y,z,w,length,h,n,mat=4){
 for(let i=0;i<n;i++){
  let v=z-(i+.5)*length/n,Y=y+h*(i+.5)/n;
  box9(b,mat,mat===4?lime191:oak9,x,Y-.13,v,w,h/n+.14,Math.abs(length/n)+.02);
  box9(b,5,gold9,x,Y+h/n/2-.05,v+length/n*.43,w,.045,.05)
 }
 for(let t of [-1,1]){
  let X=x+t*w/2;
  cord(b,[[X,y+.9,z],[X,y+h+.9,z-length]],.065,gold9,5);
  for(let i=0;i<=4;i++)box9(b,5,oak9,X,y+h*i/4+.36,z-length*i/4,.095,1.12,.095)
 }
}
function panel191(b,x,y,z,w,h,accent){
 box9(b,3,dark191,x,y,z,w+.21,h+.23,.13);
 box9(b,6,light191,x,y,z+.066,w,h,.054);
 box9(b,3,accent,x,y,z+.1,.09,h,.12);
 box9(b,3,accent,x,y+.18*h,z+.1,w,.09,.12);
 box9(b,4,lime191,x,y-h/2-.12,z,w+.45,.15,.4)
}
function roof191(b,x,y,z,w,d,h,color,end,flip){
 const start=b.a.length;if(flip)[w,d]=[d,w];
 let a=[-w,0,-d],e=[-w,0,d],c=[w,0,d],l=[w,0,-d],p=[0,h,-d],q=[0,h,d];
 b.mat=3;b.quad(a,e,q,p,color);b.quad(p,q,c,l,col(color,.87));b.tri(e,c,q,end);b.tri(l,a,p,end);
 box9(b,3,dark191,0,h,0,.22,.21,2*d+.12);
 for(let s of [-1,1]){box9(b,3,dark191,w*s,0,0,.18,.25,2*d);
 cord(b,[[w*s,0,d+.04],[0,h,d+.04]],.115,dark191,4)}
 shift191(b,start,x,y,z,flip?0:1,flip?1:0)
}
function home191(b,a){
 let start=b.a.length,w=a.w/2,d=a.d/2,H=3.6*a.n,m=a.seed,grand=w>8;
 let plaster=hex([0xd6b592,0xe8ce99,0xf3debd,0xe1a982,0xa9b9ad,0xf5e4c9,0xeabf9f][m%7]);
 let tile=hex([0xa34833,0x245663,0x634b55,0x417369,0x8a3c32,0x384859][(m>>3)%6]);
 let timber=m%4?dark191:hex(0x6a3922),trim=grand?lime191:timber;
 let z=d+.15;
 box9(b,4,base191,0,-.35,0,w*2+.22,.88,d*2+.26);
 box9(b,4,plaster,0,H/2,-d,2*w,H,.24);
 for(let s of [-1,1]){
  box9(b,4,plaster,s*w,H/2,0,.24,H,d*2);
  for(let v of [-d,d])box9(b,grand?4:3,trim,s*w,H/2,v,.36,H,.41);
  box9(b,4,plaster,s*(w+1.13)/2,H/2,d,w-1.13,H,.24);
  box9(b,3,trim,s*1.14,1.38,z,.19,2.76,.23);
  if(grand||m%4===1)box9(b,4,plaster,s*(w-1.19),1.6,d+1.1,2.35,3.2,2.1)
 }
 for(let i=0;i<a.n;i++){
  let y=i*3.6,open=!i||i===1&&m%3!==0;
  box9(b,4,plaster,0,y+(open?3.08:1.8),d,2.32,open?1.05:3.6,.24);
  box9(b,3,trim,0,y+3.51,0,2*w+.48,.21,2*d+.52);
  for(let s of [-1,1]){
   let ext=!i&&(grand||m%4===1);
   let X=s*(ext?w-1.21:w*.64),Z=ext?z+2.1:z;
   panel191(b,X,y+1.77,Z,1.08,1.35,timber);
   if(grand)for(let j of [3,6])panel191(b,s*j,y+1.7,z,1.45,1.58,trim);
   if(i||!ext)for(let t of [-1,1])box9(b,3,tile,X+t*.83,y+1.77,Z,.38,1.42,.13);
   box9(b,3,trim,s*w,y+1.72,0,.28,3.56,.23);
   box9(b,3,dark191,s*(w+.12),y+1.77,-d*.48,.12,1.61,1.26);
   box9(b,6,light191,s*(w+.19),y+1.8,-d*.48,.05,1.41,1.02)
  }
  if(i){
   let k=d-1.65;
   box9(b,3,oak9,-.96,y-.09,0,2*w-1.92,.18,2*d);
   for(let t of [-1,1])box9(b,3,oak9,w-.96,y-.09,t*(k+.825),1.92,.18,1.65);
   stair191(b,w-1,y-3.6,k,1.72,k*2,3.6,13,3)
  }
 }
 if(a.n>1&&m%3!==0){
  let L=w*.88;
  box9(b,3,timber,0,3.49,d+.9,2*L,.25,1.96);
  for(let t of [-1,1]){
   box9(b,3,trim,L*t,4.48,d+.9,.12,.13,1.9);
   box9(b,3,trim,L*t,1.76,d+1.74,.22,3.5,.23)
  }
  box9(b,3,trim,0,4.48,d+1.8,2*L,.14,.14);
  for(let j=-L;j<=L;j+=.55)box9(b,3,timber,j,4,d+1.8,.085,1,.09)
 }else{
  for(let j=-3;j<=3;j++){
   let x=j*.56;
   b.mat=10;b.quad([x-.28,2.95,z],[x-.28,2.35,z+2],[x+.28,2.35,z+2],[x+.28,2.95,z],j%2?tile:lime191);
   box9(b,10,j%2?tile:lime191,x,2.23,z+2,.56,.25,.06)
  }
 }
 box9(b,3,timber,0,2.64,z,2.55,.22,.23);
 if(grand||m%4===1)for(let s of [-1,1])roof191(b,s*(w-1.17),3.23,d+1,1.49,1.48,1.32,tile,plaster,false);
 roof191(b,0,H,0,w+.55,d+.63,grand?3.9:2.46,tile,plaster,m%2||grand);
 box9(b,4,base191,-w*.59,H+1.4,-d*.44,.91,3.92,.97);
 box9(b,4,lime191,-w*.59,H+3.35,-d*.44,1.12,.25,1.16);
 if(grand){
  for(let t of [-1,1]){
   let x=t*(w-1.6);b.mat=4;b.cone(x,H-1.8,0,2.1,2.1,4,lime191,10);
   b.mat=3;b.cone(x,H+2.2,0,2.52,.1,5.2,tile,10);
   banner(b,t*4.5,H-.4,z+.1,teal191,1.4)
  }
  for(let i of [-6,-3,3,6])box9(b,4,base191,i,1.7,d+2,.4,3.4,.4);
  box9(b,4,lime191,0,3.44,d+1.33,w*1.63,.25,3.37)
 }
 for(let j=0;j<a.n;j++){
  let y=j*3.6;
  box9(b,3,timber,-w+.9,y+.49,-d+1.9,1.54,.96,3.28);
  box9(b,10,j?tile:plaster,-w+.9,y+1,-d+1.9,1.57,.13,3.23);
  if(j)box9(b,10,lime191,-w+.9,y+1.15,-d+.77,1.22,.2,.74);
  box9(b,3,timber,-w+.4,y+1.2,1.4,.56,2.4,1.54)
 }
 embellish191(b,a);clad193(b,start,4);shift191(b,start,a.x,level191(a.z),a.z,a.face,a.side)
}
function turret191(b,x,y,z,r,h,roof=true){
 b.mat=4;b.cone(x,y,z,r,r*.91,h,lime191,12);
 for(let v of [0,h*.54,h-.4])b.cone(x,y+v,z,r*1.05,r*1.04,.42,base191,12);
 for(let i=0;i<10;i++){
  let t=i*TAU/10;
  box9(b,4,lime191,x+r*.88*Math.sin(t),y+h+.38,z+r*.88*Math.cos(t),.76,.97,.76);
  box9(b,3,dark191,x+r*.924*Math.sin(t),y+h*.73,z+r*.924*Math.cos(t),.33,1.47,.33)
 }
 if(roof){
  b.mat=3;b.cone(x,y+h+.3,z,r*1.17,.17,r*2.67,blue191,12);
  b.mat=5;b.cone(x,y+h+r*2.91,z,.32,.038,1.57,gold9,8);
  box9(b,10,rose191,x+1,y+h+r*2.91+.85,z,2,.83,.09)
 }
}
function gate191(b,u,z,h,j){
 let y=53;
 for(let s of [-1,1]){
  let X=u+7.75*s;
  b.mat=4;b.cone(X,y,z,3.53,3.39,h,lime191,12);
  for(let t of [-1,1])box9(b,4,lime191,X,y+h+1.56,z+2.48*t,4.7,3.12,1.45);
  turret191(b,X,y+h+3.12,z,3.42,3.24+j*1.8);
  banner(b,u+7.75*s,y+h+4,z+3.47,teal191,2.55);
  box9(b,4,base191,u+4.38*s,y+2.41,z,.49,4.86,4);
  box9(b,3,dark191,u+4*s,y+.57,z+7,.27,1.27,11);
  cord(b,[[u+4*s,y+4.6,z+2],[u+4*s,y+.42,z+12]],.09,dark191,6);
  for(let k of [3,11])lantern(b,u+4*s,y+1.22,z+k,.88)
 }
 box9(b,4,lime191,u,y+h-1,z,10,2.08,4.04);
 arch9(b,u,y+3.5,z+2.11,4.26,h-5.45,lime191,.42);
 for(let i=-5;i<=5;i++)box9(b,3,dark191,u+i*.7,y+h-2.04,z+1.71,.13,.94,.13);
 for(let i=0;i<17;i++)box9(b,3,i%2?oak9:pale9,u,y+.031,z+2.3+i*.62,8,.16,.6);
 box9(b,5,gold9,u,y+h-.19,z+2.16,10,.19,.29)
}
function curtain191(b,p){
 let {u,z,U,Z,h,j,i,len,angle}=p;
 for(let a=0;a<len;a+=2){
  let t=(a+Math.min(len,a+2))/2,x=480+mix(u,U,t/len),v=mix(z,Z,t/len);
  if(!b.owns(x,v))continue;
  let l=Math.min(len-a,2),start=b.a.length,door=!i&&Math.abs(x-480)<5;
  if(!door){
   box9(b,4,lime191,0,h/2,0,l+.06,h,3.67);
   box9(b,4,base191,0,.56,0,l+.07,1.12,3.96);
   box9(b,4,base191,0,h-.34,0,l+.09,.54,4.12)
  }
  for(let t of [-1,1]){
   if(t<0&&!i&&x-480< -14&&x-480> -22)continue;
   box9(b,4,lime191,0,h+.27,t*1.69,l+.04,.54,.46);
   box9(b,4,lime191,0,h+.91,t*1.69,1.01,.79,.51)
  }
  shift191(b,start,x,53,v,Math.cos(angle),-Math.sin(angle))
 }
 if(!i){
  if(b.owns(480,z)){if(b.style192!=null)gate192(b,480,z,h,j,b.style192);else gate191(b,480,z,h,j)}
  if(b.owns(455,z-3)){
   let start=b.a.length;stair191(b,0,0,0,2.9,16,h,30);
   shift191(b,start,445,53,z-3.3,0,-1);
   box9(b,4,base191,462.5,53+h/2,z-3.3,3.1,h,3.14)
  }
 }
}
function bastion191(b,p){
 let x=p.u+480,z=p.z,y=53+p.h;
 b.mat=4;b.cone(x,52.8,z,6,5.68,p.h+.2,lime191,14);
 b.cone(x,y-.64,z,6.17,6.17,.66,base191,14);
 for(let t of [-1,1])box9(b,4,lime191,x+2.88*t,y+4.61,z,3.59,.39,7.5);
 for(let i=0;i<16;i++){
  let t=i*PI/8,X=x+5.27*Math.cos(t),Z=z+5.27*Math.sin(t);
  box9(b,4,lime191,X,y+5.25,Z,.84,.97,.82);
  if(i%2===0)box9(b,4,base191,X,y+2.35,Z,.55,4.72,.55)
 }
 for(let t of [-1,1])box9(b,4,lime191,x,y+4.6,z+t*4.16,6,.4,2.33);
 stair191(b,x,y,z-3,2.21,-6,4.8,18);
 if(b.style192!=null)watch193(b,b.style192,x,y,z,p.j);else if((p.i+p.j)%2===0){
  b.mat=3;b.cone(x,y+8.2,z,6.4,.15,10,blue191,14);
  for(let i=0;i<6;i++)box9(b,3,dark191,x+4.97*Math.cos(i*PI/3),y+6.5,z+4.97*Math.sin(i*PI/3),.28,3.46,.28);
  b.mat=5;b.cone(x,y+18.2,z,.4,0,2,gold9,6)
 }
}
