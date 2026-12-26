// Visual tiles never enter chunks, spareChunks11, or the collision index.
const rangesH=[250,500,1000,2000,4000],labelsH=['Low','Medium','High','Ultra','Cinematic'];
let presetH=1,rangeH=0;
try{
 let i=labelsH.indexOf(localStorage.getItem('aether-distance'));
 if(i>=0)presetH=i
}catch{}
function distanceH(){
 presetH=(presetH+1)%5;
 try{localStorage.setItem('aether-distance',labelsH[presetH])}catch{}
 worldCache='';render();renderPanel()
}
function reachH(){
 if(P.ex==='deck'||P.ex==='port')return rangesH[presetH];
 if(!land9()||studio6()||P.room||P.lift191<0)return 0;
 let h=Math.max(0,eye[1]-8,(P.lift191||0)*2,P.walk19*3,airborne11()?38:0);
 return rangesH[presetH]*(1+.5*smooth(clamp(h/60,0,1)))
}
const tilesH=new Map(),blocksH=new Map();
function indexH(){
 for(let a of [...lots191,...plots192,...precincts182,...plans193]){
  let x=a.cx??a.x,z=a.cz??a.z,k=chunkKey(Math.floor(x/48),Math.floor(z/48));
  if(!blocksH.has(k))blocksH.set(k,[]);
  blocksH.get(k).push(a)
 }
}
function skylineH(b,a){
 let keep=a.rooms,old=a.halls,x=a.cx??a.x,z=a.cz??a.z;
 let i=keep?a.i:old?a.k.i:region192(x,z)?.k.i??4;
 let [stone,tile]=pigments192[i],y=keep?a.y:height(x,z);
 function roof(X,Z,w,d,h,r){
  let tint=col(stone,.72+.27*hash(X,Z));
  b.box(X,y+h*.5-.7,Z,w,h+1.4,d,tint);
  if(keep||old){
   b.box(X,y+h-.6,Z,w+.65,1,d+.65,col(tile,.78));
   if(i===3||i===7){
    b.cone(X,y+h,Z,w*.43,w*.34,r*.65,tile,8);
    b.cone(X,y+h+r*.65,Z,w*.34,0,r*.46,tile,8);
    return
   }
  }
  if(!keep&&!old){
   tile=col(tile,.64+.27*hash(X,Z,83));
   if(i===3||i===7){
    b.box(X,y+h+.22,Z,w+.35,.55,d+.35,col(stone,.93));
    if(hash(X,Z,73)>.7)b.cone(X,y+h+.5,Z,w*.38,w*.14,r,tile,6);
    return
   }
  }
  let top=[X,y+h+r,Z],corners=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>[X+u*w*.54,y+h,Z+v*d*.54]);
  for(let j=0;j<4;j++)b.tri(corners[j],corners[(j+1)%4],top,tile)
 }
 if(keep){
  for(let h of keep)roof(x+h.x,z+h.z,h.w*2,h.h*2,h.n*5,3+i%4);
 }else if(old){
  roof(x,z,39,26,a.high,5);
  for(let u of [-32,32])for(let v of [-24,24])roof(x+u,z+v,7,7,a.high+2,6)
 }else roof(x,z,a.rx*2,a.rz*2,3.6*a.n,2.2)
}
// Use the same coast, ridges and city terraces. Skip roads and farm lookups
// on outer grids. The closest tier still samples actual settlements.
function reliefH(x,z,size){
 let q=region192(x,z);
 if(q)return ground192(q,x,z);
 if(city191(x,z)||frontierAt18(x,z)||size===48&&place9(x,z,32))return height(x,z);
 if(oceanCoast14(x,z)<0)return .013;
 let base=Math.max(.4,15*(noise(x*.013,z*.013,1)-.41)+18*noise(x*.006,z*.006,12)**4);
 return base+range9(x,z)+(Math.hypot(x,z)>850?outer12(x,z).elevation*smooth(clamp((Math.hypot(x,z)-850)/560,0,1)):0)
}
// Adjacent tiles share lattice samples. The cap bounds long journeys.
const samplesH=new Map();
function sampleH(x,z,s){
 let key=(x+32768)*131072+z*2+Number(s>48);
 if(samplesH.has(key))return samplesH.get(key);
 let y=Math.max(.013,reliefH(x,z,s));
 if(samplesH.size>=16384)samplesH.clear();
 samplesH.set(key,y);return y
}
function buildH(X,Z,size,sea,edges){
 let b=new MeshBuilder(),n=4,step=size/n,grid=[],water=sea==='port'?-1.07:-1.24;
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  let x=X+i*step,z=Z+j*step;
  let join=!i&&(edges&1)||j===n&&(edges&2)||i===n&&(edges&4)||!j&&(edges&8);
  grid.push([x,sea?water:join?Math.max(.013,height(x,z)):sampleH(x,z,size),z])
 }
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  let k=j*5+i,a=grid[k],d=grid[k+1],c=grid[k+6],e=grid[k+5];
  let x=a[0]+step/2,z=a[2]+step/2,y=(a[1]+c[1])*.5;
  let q=!sea&&region192(x,z),bank=!sea&&city191(x,z);
  let wet=sea||!q&&!bank&&oceanCoast14(x,z)<0||bank&&river191(x,z);
  let color=wet?hex(0x247e98):q?pigments192[q.k.i][4]:bank?hex(0x718143):y>45?hex(y>75?0xc8d3d4:0x76847d):lerp7(hex(0x728d50),soil8(x,z),.52);
  b.mat=wet?.37:1;
  // Where detailed terrain is visible, fan the outer cell onto that
  // mesh's exact 1.5 m (wild) or 2 m (city) boundary lattice.
  let mask=edges&((i?0:1)|(j===3?2:0)|(i===3?4:0)|(j?0:8));
  if(mask){
   let center=[x,y,z],corners=[a,e,c,d];
   for(let h=0;h<4;h++){
    let A=corners[h],B=corners[(h+1)%4];
    if(!(mask&(1<<h))){b.tri(A,B,center,color);continue}
    let u=(A[0]+B[0])/2,v=(A[2]+B[2])/2;
    let X=u+4*(u-x),Z=v+4*(v-z),count=city191(X,Z)||region192(X,Z)?.major?6:8;
    let prev;
    for(let t=0;t<=count;t++){
     let U=mix(A[0],B[0],t/count),V=mix(A[2],B[2],t/count);
     let point=t===0?A:t===count?B:[U,Math.max(.013,height(U,V)),V];
     if(t)b.tri(prev,point,center,color);
     prev=point
    }
   }
  }else b.quad(a,e,c,d,color);
  // Vertical skirts hide T junctions between unequal sampling grids.
  function skirt(p,r){
   let down=t=>[t[0],t[1]-Math.min(140,step*2+8),t[2]];
   b.quad(p,r,down(r),down(p),color)
  }
  if(!sea){
   if(!i)skirt(a,e);if(!j)skirt(d,a);
   if(i===3)skirt(c,d);if(j===3)skirt(e,c)
  }
  if(!wet&&!q&&!bank&&y>.04&&y<50&&size<=192&&hash(x,z,71)<.56&&!place9(x,z,4)){
   let w=Math.min(6,step*.24);
   b.mat=0;
   for(let j=0;j<(size<=96?3:2);j++){
    let u=.14+.72*hash(x,z,92+j),v=.14+.72*hash(x,z,83+j);
    let X=a[0]+u*step,Z=a[2]+v*step,H=4+hash(x,z,43+j)*7;
    // Interpolate on the actual triangle, so crowns follow the slope.
    let Y=a[1]+(c[1]-a[1])*Math.min(u,v)+(u>v?d[1]-a[1]:e[1]-a[1])*Math.abs(u-v);
    let tint=col(hex(0x345b39),.84+.48*hash(x,z,32+j));
    let W=w*(.64+.46*hash(x,z,27+j));
    b.cone(X,Y-1,Z,W*.55,W,H*.54,tint,4);
    b.cone(X,Y-1+H*.54,Z,W,0,H*.6,col(tint,1.12),4)
   }
  }
 }
 b.mat=0;
 if(!sea)for(let x=X;x<X+size;x+=48)for(let z=Z;z<Z+size;z+=48){
  let group=blocksH.get(chunkKey(x/48,z/48));
  if(group)for(let a of group)if(a.rooms||a.halls||size<=96||hash(a.x,a.z,51)<192/size)skylineH(b,a)
 }
 // Each wall segment belongs to the same tile as its midpoint.
 if(!sea)for(let plan of plans193){
  let q=cities192[plan.i],cx=plan.cx,cz=q?.cz??0;
  if(Math.abs(cx-X-size/2)>size/2+120||Math.abs(plan.cz-Z-size/2)>size/2+120)continue;
  let [stone,tile]=pigments192[plan.i];
  for(let wall of q?.walls??walls191){
   let len=wall.len,n=Math.ceil(len/10);
   for(let j=0;j<n;j++){
    let t=(j+.5)/n,x=cx+mix(wall.u,wall.U,t),z=cz+mix(wall.z,wall.Z,t);
    if(x<X||x>=X+size||z<Z||z>=Z+size)continue;
    let y=plan.y,dx=(wall.U-wall.u)/n/2,dz=(wall.Z-wall.z)/n/2;
    b.quad([x-dx,y-1,z-dz],[x+dx,y-1,z+dz],[x+dx,y+wall.h,z+dz],[x-dx,y+wall.h,z-dz],stone);
    if(!j){
     b.cone(x-dx,y-1,z-dz,5.5,5.5,wall.h+6,stone,7);
     b.cone(x-dx,y+wall.h+5,z-dz,6,0,6,tile,7)
    }
   }
  }
 }
 let m=b.mesh();m.farH=true;return m
}
function horizonH(near){
 if(!rangeH)return;
 if(!blocksH.size)indexH();
 let sea=P.ex||'',used=new Set(),root=768;
 function visit(x,z,s){
  let dx=x+s/2-eye[0],dz=z+s/2-eye[2],r=s*.708;
  let dist=Math.hypot(dx,dz)-r;
  if(dist>rangeH)return;
  let forward=vp[3]*dx+vp[11]*dz,side=vp[0]*dx+vp[8]*dz;
  if(Math.abs(side)>forward+r*(1+Math.hypot(vp[0],vp[8]))+Math.abs(vp[7])*(140+Math.abs(eye[1])))return;
  if(s>48&&dist<Math.max(190,s*1.65)){
   let h=s/2;
   visit(x,z,h);visit(x+h,z,h);visit(x,z+h,h);visit(x+h,z+h,h);return
  }
  if(s===48&&(sea?x>=-48&&x<48&&z>=-48&&z<48:near.has(chunkKey(x/48,z/48))))return;
  let edges=0;
  if(s===48&&!sea){
   let a=x/48,b=z/48;
   edges=Number(near.has(chunkKey(a-1,b)))+2*near.has(chunkKey(a,b+1))+4*near.has(chunkKey(a+1,b))+8*near.has(chunkKey(a,b-1))
  }
  let key=[sea,date8().s,x,z,s,edges].join('/'),m=tilesH.get(key);
  if(!m){m=buildH(x,z,s,sea,edges);tilesH.set(key,m)}
  used.add(key);draw(m)
 }
 let R=rangeH+root;
 for(let x=Math.floor((eye[0]-R)/root)*root;x<=eye[0]+R;x+=root)
  for(let z=Math.floor((eye[2]-R)/root)*root;z<=eye[2]+R;z+=root)visit(x,z,root);
 for(let [k,m] of tilesH){
  if(tilesH.size<=320)break;
  if(!used.has(k)){gl.deleteBuffer(m.b);tilesH.delete(k)}
 }
}
