const approaches192=new Map();
function makeLinks192(){
 for(let q of cities192.filter(Boolean)){
  let i=q.k.i,a=yards10[i],points=[{x:a.x,z:a.z}],join=(x,z)=>points.push({x,z});
  if(i===3||i===6){
   join(a.x+15,a.z);join(a.x+15,q.z+107);join(q.x+258,q.z+107);join(q.x+258,q.z);
   if(i===6){
    join(q.x-21,q.z);join(q.x-21,q.z+94);join(q.cx,q.z+94)
   }else for(let j=0;j<=18;j++){
    let [u,v]=polar192(q,PI/2-j*PI/36,124);join(q.x+u,q.z+v)
   }
  }else if(!q.shape){
   join(q.x+94,a.z);join(q.x+94,q.z-21);join(q.x,q.z-21)
  }else{
   join(a.x+22,a.z);join(a.x+22,a.z-114);join(q.cx,a.z-114)
  }
  join(q.stop.x,q.stop.z);
  q.approach=points;
  for(let j=1;j<points.length;j++){
   let {x,z}=points[j-1],{x:X,z:Z}=points[j];
   for(let u=Math.floor((Math.min(x,X)-9)/48);u<=Math.floor((Math.max(x,X)+9)/48);u++)for(let v=Math.floor((Math.min(z,Z)-9)/48);v<=Math.floor((Math.max(z,Z)+9)/48);v++){
    let index=u*1024+v;
    if(!approaches192.has(index))approaches192.set(index,[]);
    approaches192.get(index).push([x,z,X,Z])
   }
  }
 }
}
function linksAt192(x,z){
 let list=approaches192.get(Math.floor(x/48)*1024+Math.floor(z/48));
 return list?Math.min(...list.map(a=>line191(...a,x,z))):Infinity
}
function path192(a,b){
 const A=cities192[a.king192],B=cities192[b.king192];
 let u=A?yards10[a.king192]:a,v=B?yards10[b.king192]:b;
 let t=A?A.approach.slice().reverse():[{x:u.x,z:u.z}];
 if(v!==u)t.push(...coachPath10(u,v).slice(1));
 if(B)t.push(...B.approach.slice(1));
 return t
}
