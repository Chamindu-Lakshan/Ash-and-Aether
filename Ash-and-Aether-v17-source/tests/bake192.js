// Optional offline regeneration. Publish coordinate changes only with a migration.
sites192.splice(8);
let records=[];
for(let n=0;n<5;n++)for(let k of realms9){
 let total=[3,5,10,11+(k.i===4?1:0),16+(k.i<6?1:0)][n];
 for(let j=0;j<total;j++){
  let r=[91,59,43,35,23][n],ok=false;
  for(let attempt=0;attempt<10000;attempt++){
   let seed=k.i*1337+n*711+j*7919,theta=TAU*hash(seed,attempt,21);
   let d=207+hash(seed,attempt,74)*Math.min(2200,415+attempt*9);
   let x=Math.round((k.x+d*Math.cos(theta))/4)*4,z=Math.round((k.z+d*Math.sin(theta))/4)*4;
   let owner=attempt<900?k:capital9(x,z);
   if(continentOfKingdom14(owner.i)!==continentOfKingdom14(k.i)||!pointSafe192(owner,x,z,r)||linksAt192(x,z)<r+15||cities192.some(q=>q.approach.some((v,i,a)=>i&&line191(a[i-1].x,a[i-1].z,v.x,v.z,x,z)<r*1.35+6)))continue;
   sites192.push({r,x,z});records.push([k.i,n,j,x,z]);ok=true;break
  }
  if(!ok)throw Error('No lot at '+[k.i,n,j])
 }
}
fs.writeFileSync('src/sites192.js','const records192=[\n'+records.map(q=>' '+JSON.stringify(q)).join(',\n')+'\n];\n');
console.log(records.length)
