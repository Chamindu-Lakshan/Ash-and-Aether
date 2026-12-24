// Plans use metres east and south of the inner court. The order of the four
// wings is NW, NE, SW, SE. Indices identify rooms across all saved journeys.
const courts19=[
 ['Hartwood Royal Fortress',-3,1,[1,3,4,2],[13,16,12,14],8,'Pine gallery','The timber court'],
 ['Ironfrost Mountain Citadel',2,-1,[4,1,3,2],[12,14,14,12],10,'Iron gallery','The smiths’ quadrangle'],
 ['Crimson Crane Castle',-2,0,[3,4,2,1],[16,12,13,16],7,'Crane walk','The vermilion court'],
 ['Palace of the Golden Sun',3,2,[2,3,1,4],[14,13,15,12],9,'Sun terrace','The court of mirrors'],
 ['Lionspire Grand Castle',0,0,[1,4,3,2],[14,14,14,14],9,'Crown walk','The rose court'],
 ['Jade Eternal Palace',-3,2,[3,2,4,1],[12,15,15,13],8,'Moon walk','The jade cloister'],
 ['Rose Crown Palace',2,1,[4,3,1,2],[15,15,13,13],10,'Vintners’ gallery','The marble court'],
 ['Pearlwater Royal Palace',-1,-1,[1,2,3,4],[13,13,16,12],8,'Admiralty walk','The tide court'],
 ['Emerald Sky Citadel',3,0,[2,1,4,3],[15,12,13,15],7,'Canopy walk','The rain court']
];
const wallY19=5.2,topY19=9.6;
function blueprint19(k){
 const [,sides,high,tiers,,style,description]=crowns182[k.i];
 const [name,dx,dz,order,depth,width,walk,court]=courts19[k.i],x=k.x+dx,z=k.z+91+dz;
 const halls=['Throne room','Barracks','Royal chambers','Council hall','Armory'].map((name,i)=>{
  const slot=order.indexOf(i),face=slot<2&&i?1:-1;
  const u=i?(slot%2?1:-1)*(k.i===4?23:22.5+((slot+k.i)%3)*.55):0;
  const v=i?-face*depth[slot]:15+Math.max(0,dz),w=i?5.8:width,l=i?(i===2?5.6:5):7;
  return {i,name,x:x+u,z:z+v,u,v,w,l,face}
 });
 return {name,x,z,halls,k,walk,court,sides,high,tiers,style,description,angle:1.35}
}
// Height is a layer hint at overpasses. No scene, map or camera switch at the stairs.
function wallSurface19(u,v,h,r=0){
 let x=Math.abs(u),z=Math.abs(v),a=x>=30.34+r&&x<=32.76-r;
 if(a&&v>=-18&&v<=-6)return wallY19*(-v-6)/12;
 if(h<wallY19-.62)return 0;
 if(x>=36.92+r&&x<=39.48-r&&z>=15&&z<24)return wallY19+(topY19-wallY19)*(z-15)/9;
 if(h>topY19-.62&&x>=31.2+r&&x<=39.48-r&&z>=24&&z<=30.4-r)return topY19;
 if(x>=30.34+r&&x<=35&&v<=-18&&v>=-21+r)return wallY19;
 if(x>=33&&x<=39.48-r&&z>=12+r&&z<=15)return wallY19;
 if(x<=36.2-r&&z<=28.7-r&&(x>=32.8+r||z>=25.3+r))return wallY19;
 return 0
}
function walkHeight19(){
 if(!P.walk19)return 0;
 const p=palaceAt182();if(!p||P.room||riding10())return 0;
 const h=wallSurface19(P.x-p.x,P.z-p.z,P.walk19);
 return Math.abs(h-P.walk19)<.62?h:0
}
function wallBlock19(p,x,z,r){
 const u=x-p.x,v=z-p.z,h=P.walk19||0,n=wallSurface19(u,v,h,r);
 if(h||n){
  if(riding10()||Math.abs(n-h)>.43)return true;
  if(h>0&&h<wallY19-.08&&v< -6&&v> -18&&Math.abs(Math.abs(u)-31.55)>1.21-r)return true;
  if(n)return false
 }
 if(Math.abs(Math.abs(u)-31.55)<1.21+r&&v< -6&&v> -21)return true;
 if(Math.abs(u)>32.8-r&&Math.abs(v)<28.6||Math.abs(v)>25.3-r&&Math.abs(v)<28.6&&Math.abs(u)<36.1&&!(v<0&&Math.abs(u)<2.54-r))return true;
 return null
}
function stepWall19(){
 if(!land9()||P.room||riding10()){P.walk19=0;return}
 const p=palaceAt182();if(!p){P.walk19=0;return}
 const old=P.walk19||0,n=wallSurface19(P.x-p.x,P.z-p.z,old);
 P.walk19=Math.abs(n-old)<.62?n:0;
 if((P.walk19||old)&&py<=old+courtLift19(p)+.27&&vy<=0){py=courtLift19(p)+P.walk19;vy=0}
}
function wallLabel19(p){
 const u=P.x-p.x,v=P.z-p.z;
 if(P.walk19>wallY19+.03)return (v<0?'North':'South')+(u<0?'west':'east')+(P.walk19>9.55?' lookout':' tower stairs');
 return P.walk19<wallY19-.02?'Curtain stairs':p.walk
}
function buildWalls19(b,p,box,cone,crown){
 const {x,z,k}=p,wall=hex(k.wall),stone=col(wall,.69),trim=hex(k.trim),wood=hex(k.beam),roof=hex(k.roof);
 const paving=k.i===0||k.i===5||k.i===8?wood:wall,mat=paving===wood?3:4;
 function rail(u,v,U,V,y,Y){
  cord(b,[[x+u,y+.93,z+v],[x+U,Y+.93,z+V]],.08,wood,6);
  for(let j=0;j<=6;j++)box(mix(u,U,j/6),mix(y,Y,j/6)+.49,mix(v,V,j/6),.12,.99,.12,wood,3)
 }
 function flight(u,v,end,width,h,base,N){
  const run=(end-v)/N;
  for(let j=0;j<N;j++){
   let y=h*(j+1)/N,w=v+run*(j+.5);
   box(u,base+y*.5,w,width,y,Math.abs(run)+.006,stone);
   box(u,base+y-.04,w,width+.04,.08,Math.abs(run)+.025,paving,mat)
  }
  for(let s of [-1,1])rail(u+s*width/2,v,u+s*width/2,end,base,base+h)
 }
 for(let s of [-1,1]){
  obstacle9(x+34.5*s,z,1.7,27);
  obstacle9(x+19.5*s,z-27,16.7,1.7);
  if(s===1)obstacle9(x,z+27,36.2,1.7);
  box(34.5*s,2.6,0,3.4,5.2,54,stone);
  box(34.5*s,5.08,0,3.4,.24,54,paving,mat);
  box(0,5.02,27*s,72.4,.36,3.4,paving,mat);
  if(s>0)box(0,2.43,27*s,72.4,4.86,3.4,stone);
  for(let i of [-1,1])box(i*19.5,2.43,-27,33.4,4.86,3.4,stone);
  // Inner curtain stair, landing and continuous defensive parapets.
  flight(s*31.55,-6,-18,2.42,wallY19,0,28);
  box(s*31.62,2.6,-19.5,2.56,wallY19,3,stone);
  box(s*31.62,5.12,-19.5,2.56,.16,3,paving,mat);
  box(s*31.55,5.65,-20.95,2.43,.9,.16,wall);
  for(let t of [-1,1]){
   box(s*35.96,5.51,t*6,.48,.62,12,wall);
   box(s*35.96,5.51,t*19.4,.48,.62,8.8,wall)
  }
  box(0,5.51,28.48*s,63,.62,.44,wall);
  for(let j=-30;j<=30;j+=2)box(j,6.18,s*28.46,1.08,.84,.46,wall);
  for(let j=-22;j<=22;j+=2)if(Math.abs(j)<12||Math.abs(j)>15)box(35.96*s,6.18,j,.48,.84,1.1,wall);
  for(let j=-24;j<=24;j+=4){
   if(j!==-20)box(s*32.94,5.49,j,.26,.58,3.94,wall);
   box(j,5.49,s*25.46,3.96,.58,.24,wall);
   if(j%12===0){lantern(b,x+j,6.22,z+s*25.46,.72);lantern(b,x+s*32.94,6.22,z+j,.72)}
  }
  for(let t of [-1,1]){
   // Four projecting watch houses, open to the wall walk below the lookout.
   const u=s*35.35,v=t*27;
   box(s*37.65,2.6,t*13.5,3.7,wallY19,3,stone);
   box(s*37.65,5.11,t*13.5,3.7,.18,3,paving,mat);
   box(s*38.2,2.55,t*19.5,2.56,5.1,9,stone);
   box(s*37.75,5.6,t*12.13,3.45,.8,.26,wall);
   box(s*39.38,5.6,t*13.5,.2,.8,3,wall);
   flight(s*38.2,t*15,t*24,2.56,topY19-wallY19,wallY19,24);
   cone(u,0,v,4.55,4.26,5.03,stone);
   cone(u,4.77,v,4.26,4.49,.42,wall);
   box(u,5.065,v,8.3,.27,6.8,paving,mat);
   box(u,9.37,t*27.2,8.3,.46,6.4,stone);
   box(u,9.54,t*27.2,8.3,.12,6.4,paving,mat);
   for(let side of [-1,1]){
    box(s*(35.35+side*4),10.03,t*27.2,.3,.86,6.4,wall);
    for(let sign of [-1,1]){
     const a=s*(35.35+side*3.88),d=t*(27.2+sign*2.99);
     box(a,7.19,d,.51,4.02,.51,wall);
     if(side<0||sign>0)box(a,10.43,d,.5,1.66,.5,stone)
    }
   }
   box(u,7.18,t*30.27,8.2,3.98,.28,wall);
   box(s*39.34,7.18,v,.3,3.98,6.5,wall);
   for(let j of [-1,0,1]){
    box(u+2*j,7.32,t*30.08,.58,1.5,.12,wood,3);
    box(u+2*j,7.32,t*29.99,.31,1.27,.07,hex(0xf7c371),6)
   }
   box(u,10,t*30.26,8.3,.8,.28,wall);
   box(s*34.04,10,t*24.12,5.62,.8,.24,wall);
   for(let i=-3;i<=3;i+=1.5)box(u+i,10.85,t*30.23,.79,.99,.42,wall);
   lantern(b,x+s*31.66,8.56,z+t*25.17,1.1);
   // A covered signal lantern leaves the front of the platform open to the sky.
   for(let i of [-1,1])for(let j of [-1,1])cone(u+i*1.59,9.6,v+j*1.55,.113,.113,3.24,wood,3,8);
   box(u,12.88,v,3.64,.24,3.64,roof,3);crown(u,13,v,2.24);
   banner(b,x+u,8.82,z+t*30.46,roof,1.81);
   lantern(b,x+u,12.29,z+v,1.25);
   for(let i=0;i<3;i++){box(s*37.95,5.71+i*.4,t*28.5,1.17,.35,1.26,wood,3);box(s*37.95,5.78+i*.4,t*28.5,1.22,.075,1.31,trim,5)}
  }
 }
 // The front gallery crosses above the open portcullis.
 for(let s of [-1,1]){
  for(let j of [-1,1])box(s*4.4,7.14,-27+j*1.48,.34,4,.34,wood,3);
  box(0,9.1+s*.21,-27,s<0?11:10,.43,s<0?4.63:4,roof,3)
 }
 for(let j=-4;j<=4;j++)box(j*1.2,9.92,-28.54,.72,.93,.73,wall);
 arch9(b,x,3.12,z-28.76,2.72,1.44,trim,.22)
}
