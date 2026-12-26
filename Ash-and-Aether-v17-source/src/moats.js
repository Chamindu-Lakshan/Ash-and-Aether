// Clockwise plans in X/Z. Intersect parallel offsets at each corner so
// adjacent pieces share both banks, including non-right-angle bastions.
function offsetM(loop,d){
 return loop.map(([x,z],j)=>{
  function normal(k,s){
   let [u,v]=loop[(j+k+loop.length)%loop.length],l=Math.hypot(u-x,v-z);
   return [(z-v)*s/l,(u-x)*s/l]
  }
  let [a,b]=normal(-1,-1),[c,e]=normal(1,1),f=d/(1+a*c+b*e);
  return [x+(a+c)*f,z+(b+e)*f]
 })
}
const canalsM=new Map();
function mapKeyM(x,z){return Math.floor(x/12)*4096+Math.floor(z/12)}
function layoutM(i){
 if(canalsM.has(i))return canalsM.get(i);
 let q=cities192[i],cx=q?.cx??480,cz=q?.cz??0,spans=[],cells=new Map();
 let roads=q?.lanes.filter(a=>a.kind===2||!q.shape)??[];
 let houses=(q?q.houses:lots191).filter(a=>Math.abs(a.x-cx)<204&&Math.abs(a.z-(q?cz:-310))<202);
 function loop(points,lo,hi,y,street=false){
  let L=offsetM(points,lo),R=offsetM(points,hi);
  for(let j=0;j<L.length;j++){
   let k=(j+1)%L.length,n=Math.ceil(Math.hypot(L[k][0]-L[j][0],L[k][1]-L[j][1])/2.5);
   function at(A,t){return [cx+mix(A[j][0],A[k][0],t/n),cz+mix(A[j][1],A[k][1],t/n)]}
   for(let m=0;m<n;m++){
    let p=[at(L,m),at(L,m+1),at(R,m+1),at(R,m)];
    let x=(p[0][0]+p[2][0])/2,z=(p[0][1]+p[2][1])/2,u=x-cx,v=z-cz;
    // Leave dry causeways at street crossings, gardens and occupied lots.
    if(houses.some(a=>Math.abs(a.x-x)<a.rx+3.5&&Math.abs(a.z-z)<a.rz+3.5))continue;
    if(q&&(street||j||Math.abs(u)>12)&&roads.some(a=>line191(a.x,a.z,a.X,a.Z,x-q.x,z-q.z)<a.w/2+3.2))continue;
    if(street){
     if(Math.abs(Math.sin(Math.atan2(u,v)*q.spokes/2))*Math.hypot(u,v)<q.spokes*4.4)continue;
    }else if(q){
     if(Math.abs(v-54)<6&&Math.abs(u)<35||Math.abs(u)<6&&v>85)continue;
    }else if(Math.abs(z+279)<9&&Math.abs(u)>7&&Math.abs(u)<44||Math.abs(z+231)<4||x<350)continue;
    let s={p,x,z,y,gate:!street&&!j};
    spans.push(s);
    for(let X=Math.floor((x-6)/12);X<=Math.floor((x+6)/12);X++)
     for(let Z=Math.floor((z-6)/12);Z<=Math.floor((z+6)/12);Z++){
      let key=X*4096+Z;
      if(!cells.has(key))cells.set(key,[]);
      cells.get(key).push(s)
     }
   }
  }
 }
 for(let ring of q?.rings??rings191)loop(ring,5.9,9.9,q?.heights??53);
 if([2,3,7].includes(i))for(let r of i===3?[101]:i===2?[101,143]:[101,143,180]){
  let points=Array.from({length:192},(_,j)=>polar192(q,j*TAU/192,r));
  loop(points,-2.6,2.6,r===101?q.heights:q.ground,true)
 }
 let result={spans,cells};canalsM.set(i,result);return result
}
function wetM(i,x,z,r=0){
 let group=layoutM(i).cells.get(mapKeyM(x,z));
 if(!group)return false;
 let cx=cities192[i]?.cx??480;
 return group.some(({p,gate})=>{
  if(gate&&Math.abs(x-cx)<4-r)return false;
  for(let j=0;j<4;j++){
   let [a,b]=p[j],[c,d]=p[(j+1)%4];
   if((c-a)*(z-b)-(d-b)*(x-a)<-r*Math.hypot(c-a,d-b))return false
  }
  return true
 })
}
function ribbonM(b,p,y,i,old=false){
 let [stone,,,trim]=pigments192[i],water=hex([0x317774,0x42748c,0x308882,0x188c99,0x336e82,0x267268,0x41678a,0x2096aa,0x27776b][i]);
 function cross(a,d,t,h){return [mix(a[0],d[0],t),y+h,mix(a[1],d[1],t)]}
 function strip(t,h,T,H,c,m){
  b.mat=m;
  let [a,d,e,f]=p;
  b.quad(cross(a,f,t,h),cross(a,f,T,H),cross(d,e,T,H),cross(d,e,t,h),c)
 }
 let top=old?.115:.23;
 strip(0,0,.025,top,stone,4);
 strip(.025,top,.085,top,trim,4);
 strip(.085,top,.085,-1.6,col(stone,.68),4);
 strip(.085,.043,.23,.043,col(water,1.2),.37);
 strip(.23,.043,.74,.043,col(water,.78),.37);
 strip(.74,.043,.9,.043,water,.37);
 strip(.9,.043,.98,top,stone,4);
 strip(.98,top,1,0,trim,4);
 b.mat=0
}
function drawMoatM(b,i){
 for(let s of layoutM(i).spans)if(b.owns(s.x,s.z))ribbonM(b,s.p,s.y,i,s.gate&&Math.abs(s.x-(cities192[i]?.cx??480))<6)
}
function inkM(g,i,x,z){
 g.fillStyle='#318797';g.beginPath();
 for(let {p} of layoutM(i).spans){
  g.moveTo(p[0][0]-x,p[0][1]-z);
  for(let j=1;j<4;j++)g.lineTo(p[j][0]-x,p[j][1]-z);
  g.closePath()
 }
 g.fill()
}
function svgM(i,x,z){
 return '<path fill="#318797" d="'+layoutM(i).spans.map(({p})=>'M'+p.map(([u,v])=>(u-x).toFixed(1)+' '+(v-z).toFixed(1)).join('L')+'Z').join('')+'"/>'
}
function oldMoatM(b,p){
 for(let a of banksM(p))ribbonM(b,a,0,p.k.i,true)
}
function banksM(p){
 let result=[];
 // Step the inner bank around tower bases and the exterior stair plinths.
 for(let sign of [-1,1]){
  let bank=[[-40,31.8],[-31,31.8],[-30,28],[30,28],[31,31.8],[40,31.8]];
  let side=[[-31.8,40],[-12,40],[-11,36],[11,36],[12,40],[31.8,40]];
  function edge(points,vertical){
   function point(j,outer){
    let [u,v]=points[j];
    if(outer){
     v=vertical?42:34;
     if(!j||j===points.length-1)u=Math.sign(u)*(vertical?34:42)
    }
    return [p.x+sign*(vertical?v:u),p.z+sign*(vertical?u:v)]
   }
   for(let j=1;j<points.length;j++){
    let a=[point(j-1),point(j),point(j,true),point(j-1,true)];
    if(vertical)a=[a[1],a[0],a[3],a[2]];
    result.push(a)
   }
  }
  edge(bank,false);edge(side,true)
 }
 return result
}
