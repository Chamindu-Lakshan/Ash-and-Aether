// Both battlement loops are real walk surfaces. The first edge of each plan
// contains a gate and a stair on the courtyard side.
const envelopes192=[
 [[-45,69],[45,69],[69,43],[78,0],[63,-46],[26,-72],[-26,-72],[-63,-46],[-78,0],[-69,43]],
 [[-70,71],[70,71],[70,12],[84,-2],[84,-60],[0,-76],[-84,-60],[-84,-2],[-70,12]],
 [[-78,74],[78,74],[78,0],[78,-72],[0,-72],[-78,-72],[-78,0]],
 [[-42,71],[42,71],[76,33],[76,-33],[36,-73],[-36,-73],[-76,-33],[-76,33]],
 null,
 [[-44,70],[44,70],[72,32],[66,-36],[35,-70],[0,-80],[-35,-70],[-66,-36],[-72,32]],
 [[-62,70],[76,70],[76,-8],[60,-62],[6,-74],[-74,-70],[-82,-26],[-74,12]],
 [[-54,70],[54,70],[76,42],[76,-42],[52,-70],[-52,-70],[-76,-42],[-76,42]],
 [[-65,72],[65,72],[82,18],[68,-19],[77,-65],[0,-72],[-77,-65],[-68,-19],[-82,18]]
];
function courtPlan192(q){
 let k=q.k.i,edge=envelopes192[k],wide=45+k%4,d=37+k%3;
 q.top=levels192[k];q.bottom=-depths192[k];
 let inner=[[-wide,d],[wide,d],[wide+2,-31],[-wide-2,-31]];
 if(k===3||k===5||k===8)inner.splice(3,0,[0,-45]);
 if(k===2||k===6||k===1){inner.splice(2,0,[wide+7,3]);inner.push([-wide-7,3])}
 q.rings=[edge,inner];q.towers=[];q.walls=[];
 for(let [j,ring] of q.rings.entries()){
  for(let [i,[u,z]] of ring.entries()){
   const [U,Z]=ring[(i+1)%ring.length],h=6+j*1.5;
   q.towers.push({u,z,h,j,i});
   q.walls.push({u,z,U,Z,h,j,i,len:Math.hypot(U-u,Z-z),angle:Math.atan2(Z-z,U-u)})
  }
 }
 for(let s of [-1,1]){
  plot192(q,q.cx-q.x+34*s,q.cz-q.z+55.7,13,10,-s*PI/2,2,s===1?'Guard hall':'Royal stables');
  plot192(q,q.cx-q.x+26*s,q.cz-q.z-51,14,9,0,2,s===1?'Embassy':'Royal archive')
 }
 q.heights=q.ground+q.hill;
 q.floorNames=[...(q.bottom===-5?['Magma forge']:[]),...([q.deep,'Ancestor vaults','Crown treasury','Palace kitchen'].slice(4+Math.max(-4,q.bottom))),
 'Throne gallery','Council chambers','Banquet hall',q.landmark,'Royal apartments','Sovereign’s rooms','Star charts','High command'].slice(0,q.top-q.bottom);
 q.floorNames[0]=q.deep;q.floorNames.push('Roof walk')
}
function inSeat192(q,x=P.x,z=P.z,r=0){return !!q?.major&&Math.abs(x-q.cx)<=35+r&&Math.abs(z-q.cz)<=25+r}
function rise192(q,x,z,h){
 if(!q)return 0;
 if(q.major){
  let u=x-q.cx,v=z-q.cz;
  if(inSeat192(q,x,z))return lift193(plans193[q.k.i],x,z,h);
  if(Math.abs(u)<92&&Math.abs(v)<88){
   for(let p of q.towers){
    if(Math.hypot(u-p.u,v-p.z)>5.65)continue;
    if(Math.abs(u-p.u)<1.12&&Math.abs(v-p.z)<3)return p.h+(v-p.z+3)*.8;
    return p.h+(h>p.h+2.4?4.8:0)
   }
   for(let p of q.walls){
    if(!p.i&&Math.abs(v-p.z+3.3)<1.55&&u>=-35&&u<=-16)return p.h*clamp((u+35)/16,0,1);
    if(line191(p.u,p.z,p.U,p.Z,u,v)<=1.87&&(p.i||Math.abs(u)>4.65||h>3))return p.h
   }
  }
 }
 let a=house192(x,z,0)||house192(x,z,1.81);
 if(!a)return 0;
 let [i,j]=local191(a,x,z),k=a.d/2-1.65;
 if(Math.abs(i)<=a.w/2&&Math.abs(j)<=a.d/2){
  if(a.n>1&&i>a.w/2-1.88&&Math.abs(j)<k)return flight191(j,h,k,-k,3.6,0,a.n-1);
  return clamp(Math.round(h/3.6),0,a.n-1)*3.6
 }
 return h>2&&a.n>1&&a.seed%3!==0&&Math.abs(i)<a.w*.43&&j>a.d/2&&j<a.d/2+1.8?3.6:0
}
function channel192(q,u,v){
 if(!q.major)return false;
 let i=q.k.i;
 if(i===7||i===2||i===3){
  let r=ringR192(q,u,v);
  if((i===7&&Math.abs(r-180)<3||i!==3&&Math.abs(r-143)<2.6||Math.abs(r-101)<3.8)&&Math.abs(Math.sin(Math.atan2(u,v)*q.spokes/2))*r>q.spokes*2.95)return true
 }
 let x=u+q.x-q.cx,z=v+q.z-q.cz;
 return q.rings.some(([p],j)=>Math.abs(z-p[1]-7)<4&&Math.abs(x)>4&&Math.abs(x)<(j?44:55))
}
function staticHit192(q,x,z,r,walk){
 let h=P.lift191||0,n=rise192(q,x,z,h);
 if(walk&&(Math.abs(n-h)>.61||riding10()&&Math.abs(n)>.05))return true;
 if(q.major){
  let u=x-q.cx,v=z-q.cz;
  if(inSeat192(q,x,z,r+.4))return blockPlan193(plans193[q.k.i],x,z,r);
  if(h<1&&channel192(q,x-q.x,z-q.z))return true;
  if(Math.abs(u)<92&&Math.abs(v)<87){
   for(let [j,[p]] of q.rings.entries())if(h<1&&Math.hypot(Math.abs(u)-7.75,v-p[1])<3.3+r)return true;
   for(let p of q.towers){
    let d=Math.hypot(u-p.u,v-p.z);
    if(d<=5.65+r){
     if(h<p.h-1||d>5.14&&h>p.h+1)return true;
     if(Math.abs(v-p.z)<3&&Math.abs(Math.abs(u-p.u)-1.12)<r+.03)return true;
     return false
    }
   }
   for(let p of q.walls){
    if(!p.i&&Math.abs(u)<4.55-r)continue;
    if(line191(p.u,p.z,p.U,p.Z,u,v)<1.91+r&&h<p.h-1)return true
   }
  }
 }
 let a=house192(x,z,r+.17);
 if(a){
  let [i,j]=local191(a,x,z),w=a.w/2,d=a.d/2;
  if(i< -w+1.5+r&&j<-d+3.35+r)return true;
  if(Math.abs(i)>=w-r-.12||j<=-d+r+.12)return true;
  if(j>=d-r-.12&&(Math.abs(i)>1.09-r||h>4||h>1&&a.seed%3===0))return true;
  if(a.n>1&&Math.abs(j)<d-1.65&&Math.abs(i-w+1.88)<r+.04)return true
 }
 return false
}
function clean192(){
 let q=region192();if(!q)return;
 let lift=Number.isFinite(P.lift191)?P.lift191:0;
 let h=rise192(q,P.x,P.z,lift);P.lift191=Math.abs(h-lift)<.7?h:0;
 if(!P.road.trip&&staticHit192(q,P.x,P.z,.25,true)){
  for(let i=1;i<1500;i++){
   let x=P.x+.43*Math.sqrt(i)*Math.cos(i*2.4),z=P.z+.43*Math.sqrt(i)*Math.sin(i*2.4);
   if(!staticHit192(q,x,z,.35,true)){P.x=x;P.z=z;return}
  }
  P.x=q.stop?.x??q.x;P.z=q.stop?.z??q.z;P.lift191=0
 }
}
function tickHeight192(q){
 let old=P.lift191||0,n=rise192(q,P.x,P.z,old);
 if(!airborne11()&&Math.abs(n-old)<.65)P.lift191=n;
 if((old||P.lift191)&&vy<=0&&py<=height(P.x,P.z)+old+.4){py=floorY15();vy=0}
}
function nearCourt192(a){return a.court19&&a.civil!==8&&a.rank19<3&&guest191()}


