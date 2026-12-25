const floorTitles191=['First foundations','Valemont catacombs','Treasury & gaol','Kitchens & cellars','Hall of the Sun','Crown council','Ballroom & banquet','Guest suites & library','The family apartments','Sovereigns’ wing','Observatory','Roof walk'];
const wings191=[
 ['Sunken shrine','Excavation','Seal vault','Reliquary'],['Royal tomb','Crypt','Ossuary','Secret passage'],
 ['Gaol','Watch station','Coin vault','Jewel vault'],['Pantry','Bakehouse','Kitchen','Wine cellar'],
 ['Audience','Heralds','Audience','Petitions'],['Ministry','Council','Records','Embassy'],
 ['Ballroom','Banquet','Musicians','Green room'],['Guest suite','Guest suite','Library','Reading room'],
 ['Nursery','Family suite','Princess’s suite','Salon'],['King’s suite','Wardrobe','Queen’s suite','Private study'],
 ['Astronomers','Charts','War room','Runes']
];
const seat191={x:480,z:-328,w:64,d:40,face:1,side:0,keep:true,n:8,label:'Lionspire Grand Castle'};
const rings191=[
 [[-86,-202],[72,-202],[108,-248],[106,-347],[68,-388],[-66,-400],[-107,-368],[-110,-243]],
 [[-71,-260],[68,-260],[83,-344],[46,-374],[-69,-367],[-86,-304]],
 [[-44,-292],[46,-292],[48,-355],[-48,-355]]
];
function line191(x,z,X,Z,u,v){
 const dx=X-x,dz=Z-z,t=clamp(((u-x)*dx+(v-z)*dz)/(dx*dx+dz*dz),0,1);
 return Math.hypot(x+dx*t-u,z+dz*t-v)
}
for(let [j,ring] of rings191.entries()){
 let h=6+j*1.5;
 for(let [i,[u,z]] of ring.entries()){
  let [U,Z]=ring[(i+1)%ring.length],len=Math.hypot(U-u,Z-z),angle=Math.atan2(Z-z,U-u);
  spires191.push({u,z,h,j,i});
  walls191.push({u,z,U,Z,h,j,i,len,angle});
 }
}
for(let [j,[u,z,d,w,l,n,t]] of [
 [-57,-222,1,22,16,2,'West barracks'],[-56,-241.5,1,12.5,14,2,'Armory'],[55,-223,3,20,16,1,'Royal stables'],[54,-241.5,3,12.5,14,2,'Quartermaster'],
 [-61,-279,1,14,12,2,'Knights’ hall'],[58,-277,3,13,13,2,'Embassy'],[-62,-322,1,22,12,3,'Lion chapel'],[62,-326,3,20,12,2,'Crown archives'],
 [-95,-321,1,18,9,2,'West granary'],[93,-312,3,16,9,1,'Glasshouse']
].entries())halls191.push(lot191(u,z,d,w,l,n,t,1100+j));
index191();
function inKeep191(x=P.x,z=P.z,r=0){return Math.abs(x-480)<=32+r&&Math.abs(z+328)<=20+r}
function floor191(h=P.lift191){return clamp(Math.round(h/5),-4,7)}
function roomName191(u,v,f){
 if(f===7||Math.abs(u)<8||Math.abs(v)<2||Math.abs(Math.abs(u)-20)<2)return floorTitles191[f+4];
 return wings191[f+4][(u>0?2:0)+(Math.abs(u)>20?1:0)]+' '+(v<-11?'I':v>11?'IV':v<0?'II':'III')
}
// Both sides of each landing join a return corridor. Keep the current flight
// until a landing is reached, even when the player stops halfway and saves.
function flight191(v,h,start,end,rise,lo,hi){
 let t=clamp((v-start)/(end-start),0,1);
 return (clamp(Math.round(h/rise-t),lo,hi-1)+t)*rise
}
function support191(x,z,h){
 if(!bank191(x,z))return 0;
 let u=x-480,v=z+328;
 if(inKeep191(x,z)){
  if(u>2&&u<5&&Math.abs(v)<6)return flight191(v,h,6,-6,5,-4,7);
  return floor191(h)*5
 }
 if(z<-189){
  for(let p of spires191){
   if(Math.hypot(u-p.u,z-p.z)>5.65)continue;
   if(Math.abs(u-p.u)<1.12&&Math.abs(z-p.z)<3)return p.h+(z-p.z+3)*.8;
   return p.h+(h>p.h+2.4?4.8:0)
  }
  for(let p of walls191){
   if(!p.i&&Math.abs(z-p.z+3.3)<1.55&&u>=-35&&u<=-16)return p.h*clamp((u+35)/16,0,1);
   if(line191(p.u,p.z,p.U,p.Z,u,z)<=1.87&&(p.i||Math.abs(u)>4.65||h>3))return p.h
  }
 }
 let a=lotAt191(x,z,0)||lotAt191(x,z,1.81);
 if(a){
  let [i,j]=local191(a,x,z),k=a.d/2-1.65;
  if(Math.abs(i)<=a.w/2&&Math.abs(j)<=a.d/2){
   if(a.n>1&&i>a.w/2-1.88&&Math.abs(j)<k)return flight191(j,h,k,-k,3.6,0,a.n-1);
   return clamp(Math.round(h/3.6),0,a.n-1)*3.6
  }
  if(h>2&&a.n>1&&a.seed%3!==0&&Math.abs(i)<a.w*.43&&j>a.d/2&&j<a.d/2+1.8)return 3.6
 }
 return 0
}
function moat191(u,z){
 return rings191.some((ring,j)=>Math.abs(z-ring[0][1]-7)<4&&Math.abs(u)>4&&Math.abs(u)<[91,74,47][j])
}
function hit191(x,z,r,walk,top=7,q=null){
 let u=x-480,v=z+328,h=P.lift191||0,n=support191(x,z,h);
 if(walk&&(Math.abs(n-h)>.61||riding10()&&Math.abs(n)>.05))return true;
 if(inKeep191(x,z,r+.4)){
  if(Math.abs(Math.abs(v)-20)<r+.21&&(v<0||Math.abs(u)>3-r||h>1||h< -1)||Math.abs(Math.abs(u)-32)<r+.22)return true;
  if(h<top*5-.1){
   for(let k of [8,18,22])if(Math.abs(Math.abs(u)-k)<r+.13&&Math.min(...[-15.5,-6.5,0,6.5,15.5].map(t=>Math.abs(t-v)))>1.25-r)return true;
   if((Math.abs(u)>8&&Math.abs(u)<18||Math.abs(u)>22)&&Math.min(Math.abs(Math.abs(v)-11),Math.abs(Math.abs(v)-2))<r+.13&&Math.abs(Math.abs(u)-(Math.abs(u)>22?27:13))>1.24-r&&!openBay192(q,Math.round(h/5),u,v))return true;
   if(Math.min(Math.abs(Math.abs(u)-10.6),Math.abs(Math.abs(u)-24.6))<.87+r&&Math.min(Math.abs(Math.abs(v)-4.4),Math.abs(Math.abs(v)-12.9))<1.57+r)return true;
   if(Math.abs(Math.abs(u)-6.65)<.53+r&&Math.min(...[18,10,3].map(k=>Math.abs(Math.abs(v)-k)))<.75+r)return true;
   if(!floor191(h)&&Math.abs(u)<2.5+r&&v< -15)return true
  }
  if(Math.abs(v)<6&&Math.min(Math.abs(u-2),Math.abs(u-5))<r+.045)return true;
  return false
 }
 if(z<-188){
  for(let [j,[p]] of rings191.entries()){
   if(h<6+j*1.5+4&&Math.hypot(Math.abs(u)-7.75,z-p[1])<3.36+r&&!(Math.abs(h-(6+j*1.5))<.2&&Math.abs(z-p[1])<1.85))return true
  }
  if(h<1&&moat191(u,z))return true;
  for(let p of spires191){
   let d=Math.hypot(u-p.u,z-p.z);
   if(d<=5.65+r){
    if(h<p.h-1)return true;
    if(d>5.14&&h>p.h+1)return true;
    if(Math.abs(z-p.z)<3&&Math.abs(Math.abs(u-p.u)-1.12)<r+.03)return true;
    return false
   }
  }
  for(let p of walls191){
   if(!p.i&&Math.abs(u)<4.55-r)continue;
   if(line191(p.u,p.z,p.U,p.Z,u,z)<1.91+r&&h<p.h-1)return true
  }
 }
 if(river191(x,z)&&!crossing191(z))return true;
 if(z>=-182&&z<361&&Math.abs(u-161-3*Math.sin(z*.035))<1.25+r&&![68,312].some(t=>Math.abs(z-t)<6))return true;
 if(Math.abs(z-331)<1+r&&Math.abs(u)>8&&Math.abs(u)<141)return true;
 let a=lotAt191(x,z,1);
 if(a){
  let [i,j]=local191(a,x,z),w=a.w/2,d=a.d/2;
  if(Math.abs(i)<=w+r+.1&&Math.abs(j)<=d+r+.1){
   if(i< -w+1.71+r&&j<-d+3.51+r)return true;
   if(Math.abs(i)>=w-r-.12||j<=-d+r+.12)return true;
   if(j>=d-r-.12&&(Math.abs(i)>1.09-r||h>4||h>1&&a.seed%3===0))return true;
   if(a.n>1&&Math.abs(j)<d-1.65&&Math.abs(i-w+1.88)<r+.04)return true
  }
 }
 for(let [X,Z,k] of stones191)if(k==='fountain'&&Math.hypot(u-X,z-Z)<2.4+r||k==='stall'&&Math.abs(u-X)<1.9+r&&Math.abs(z-Z)<1+r)return true;
 return false
}
function step191(){let q=region192();if(q)return tickHeight192(q);
 if(!city191()){P.lift191=0;return}
 let h=P.lift191||0,n=support191(P.x,P.z,h);
 if(!airborne11()&&Math.abs(n-h)<.65)P.lift191=n;
 if((P.lift191||h)&&vy<=0&&py<height(P.x,P.z)+h+.4){py=floorY15();vy=0}
}
function recover191(h){
 if(!Number.isInteger(P.deed191)||!['Townhouse','Residence'].includes(lots191[P.deed191]?.label))P.deed191=-1;
 P.seal191=P.seal191===1?1:0;
 if(!city191()||P.road.trip||airborne11())return;
 let n=support191(P.x,P.z,Number.isFinite(h)?h:0);
 if(!h&&n>1)n=0;
 P.lift191=n;
 if(hit191(P.x,P.z,.23,true)){
  for(let i=1;i<2000;i++){
   let x=P.x+Math.cos(i*2.4)*Math.sqrt(i)*.46,z=P.z+Math.sin(i*2.4)*Math.sqrt(i)*.46;
   if(!hit191(x,z,.4,true)){P.x=x;P.z=z;return}
  }
  P.x=480;P.z=-190;P.lift191=0
 }
}
