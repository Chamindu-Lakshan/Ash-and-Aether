// Stream walls in short spans. Only the tile containing the keep owns its mesh.
function crownMesh192(b,q,key){
 const {cx,cz,heights:y}=q,i=q.k.i,[stone,tile,beam,trim]=pigments192[i];
 let owns=b.owns,start=b.a.length;
 b.owns=(x,z)=>owns(cx+x-480,cz+z);
 b.style192=i;for(let wall of q.walls)curtain191(b,wall);
 for(let [j,t] of q.towers.entries())if(owns(cx+t.u,cz+t.z)){
  bastion191(b,t)
 }
 tintCourt192(b,start,i);shift191(b,start,cx-480,y-53,cz);
 b.owns=owns;
 for(let [j,t] of q.walls.entries())if(owns(cx+(t.u+t.U)/2,cz+(t.z+t.Z)/2))
  resident192(q,key,{x:cx+t.u,z:cz+t.z,patrol:t},'Rampart guard',1000+j);
 for(let [j,[p]] of q.rings.entries())for(let s of [-1,1]){
  let x=cx+3.09*s,z=cz+p[1]+2.43;
  if(owns(x,z))resident192(q,key,{x,z},'Gate sentinel',1100+j*3+s)
 }
 if(owns(cx,cz)){
  start=b.a.length;keep191(b,q);tintCourt192(b,start,i);
  shift191(b,start,cx-480,y-53,cz+328);
  spawnRoyal192(q,key)
 }
 for(let s of [-1,1]){
  let x=cx+s*15,z=cz+54;
  if(owns(x,z)){
   if(i===3||i===6||i===7)waterGarden191(b,x,y,z);
   else bough17(b,x,y,z,6.33,i);
   for(let n of [-1,1]){
    box9(b,1,hex(i===1?0xb7c7d9:0x43673c),x,y+.44,z+n*4.33,10,.88,1.2);
    for(let a=-4;a<=4;a++)plant17(b,x+a,y+.8,z+n*4.33,.95,1.21,.35*a,landFlower17(i))
   }
  }
  for(let m of [27,55,86]){
   let X=cx+6.22*s,Z=cz+m,Y=height(X,Z);if(!owns(X,Z))continue;
   box9(b,3,beam,X,Y+2.26,Z,.32,4.61,.32);banner(b,X+s,Y+4.37,Z+.2,tile,1.54);
   lantern(b,X,Y+4.77,Z,.86)
  }
 }
}
function scenery192(b,q){
 let k=q.k.i,[stone,tile,beam,trim]=pigments192[k],x=q.x,z=q.z;
 for(let [u,v,type] of q.props){
  let X=x+u,Z=z+v;if(!b.owns(X,Z))continue;
  let y=height(X,Z);
  if(k===3||k===7)waterGarden191(b,X,y,Z);
  else bough17(b,X,y,Z,7,k)
 }
 for(let [j,d] of q.districts.entries())for(let s of [-1,1]){
  let X=d.x+s*5.1,Z=d.z+4.7;if(!b.owns(X,Z)||house192(X,Z,1))continue;
  let Y=height(X,Z);
  box9(b,3,beam,X,Y+1.87,Z,.26,3.86,.27);lantern(b,X,Y+4.01,Z,.69);
  banner(b,X+s*.73,Y+3.43,Z+.21,tile,1.11)
 }
 let C=q.cx,D=q.cz;
 if(k===8||k===6||k===1)for(let t=-4;t<=4;t++){
  let X=k===6?C-89:C+18*t,Z=k===6?D+18*t:D-88;
  if(!b.owns(X,Z))continue;
  let Y=height(X,Z),h=(k===1?53:21)+hash(t,34)*22;
  b.mat=4;b.cone(X,Y-9,Z,18,10,h,hex(k===6?0xb6907b:0x637077),9);
  b.cone(X,Y+h-9,Z,10,k===1?.42:5,12,k===1?hex(0xeaf6ff):hex(0x65844b),9)
 }
 if(k===8)for(let s of [-1,1]){
  let X=C+s*83,Z=D+38;
  if(!b.owns(X,Z))continue;
  let Y=height(X,Z);
  b.mat=4;b.cone(X,Y-2,Z,11,6,37,hex(0x606b55),9);
  for(let j=0;j<7;j++){
   let x0=X-4+j*1.25;
   b.mat=.37;b.quad([x0,Y+35,Z+6],[x0,Y,Z+12],[x0+1.26,Y,Z+12],[x0+1.26,Y+35,Z+6],hex(j%2?0x6ed4d3:0xa6e4e7));
   b.mat=0;b.sphere(x0,Y+.59,Z+12,2.19,1.33,2.32,hex(0xc4f0ee),6,4)
  }
 }
 if(q.shape)for(let j=0;j<48;j++){
  let [u,v]=polar192(q,(j+.5)*TAU/48,218),X=q.x+u,Z=q.z+v;
  if(!b.owns(X,Z)||Math.min(Math.abs(u),Math.abs(v))<9)continue;
  let y=height(X,Z);
  if(k===7){
   box9(b,3,beam,X,y+.66,Z,4,.42,7);
   box9(b,3,beam,X,y+4,Z,.25,8,.25);
   b.mat=10;b.tri([X,y+7.93,Z],[X+2.75,y+3,Z+.02],[X,y+3,Z],lime191,[0,0,1])
  }else if(k===3){
   b.mat=3;b.cone(X,y,Z,.39,.32,6,beam,7);
   for(let h=0;h<8;h++){let a=h*PI/4;b.mat=1;b.tri([X,y+6,Z],[X+3.8*Math.sin(a),y+4.8,Z+3.8*Math.cos(a)],[X+1.39*Math.cos(a),y+6.62,Z-1.39*Math.sin(a)],hex(0x48834e),[0,1,0])}
  }else bough17(b,X,y,Z,k===5?14:7,k)
 }
 // Low rails have explicit tops for the same traversal system used at farms.
 for(let s of [-1,1]){
  let X=C+s*13,Z=D+91;if(!b.owns(X,Z)||house192(X,Z,2))continue;
  barrier192(b,X,height(X,Z),Z,5.2,s<0?1.21:2.16,.56,s<0)
 }
}
function cityMesh192(q,cx,cz){
 let b=new MeshBuilder(),x0=cx*48,z0=cz*48,key=cx+','+cz,old=colliders.length;
 b.owns=(x,z)=>x>=x0&&x<x0+48&&z>=z0&&z<z0+48;
 let rect=q.lanes.filter(a=>Math.max(a.x,a.X)+q.x>x0-15&&Math.min(a.x,a.X)+q.x<x0+63&&Math.max(a.z,a.Z)+q.z>z0-15&&Math.min(a.z,a.Z)+q.z<z0+63);
 let grid=[];
 for(let x=x0;x<=x0+48;x+=2){
  let row=[];grid.push(row);
  for(let z=z0;z<=z0+48;z+=2)row.push([x,height(x,z),z])
 }
 for(let i=0;i<24;i++)for(let j=0;j<24;j++){
  let x=x0+2*i+1,z=z0+2*j+1,u=x-q.x,v=z-q.z;
  if(inSeat192(q,x,z))continue;
  let pond=channel192(q,u,v);
  let path=Math.abs(x-q.cx)<5&&z>q.cz&&z<q.cz+114||Math.abs(z-q.cz-54)<2.4&&Math.abs(x-q.cx)<32||rect.some(a=>line191(a.x,a.z,a.X,a.Z,u,v)<a.w/2+.1);
  b.mat=pond?.37:path?2:1;
  let color=pond?hex(0x3194ac):path?col(pigments192[q.k.i][0],.69):pigments192[q.k.i][4];
  b.quad(grid[i][j],grid[i][j+1],grid[i+1][j+1],grid[i+1][j],col(color,.92+.09*hash(x,z)))
 }
 streets192(b,q,b.owns,key);
 if(Math.hypot(x0+24-q.cx,z0+24-q.cz)<174)crownMesh192(b,q,key);
 scenery192(b,q);
 chunks.set(key,{mesh:b.mesh(),colliders:colliders.slice(old),nodes9:[],royal191:b.owns(q.cx,q.cz)})
}
function extend192(b,cx,cz,key){
 let owns=(x,z)=>Math.floor(x/48)===cx&&Math.floor(z/48)===cz;
 if(land9())for(let q of tile192(cx*48,cz*48)||[])if(!q.major)streets192(b,q,owns,key)
}

