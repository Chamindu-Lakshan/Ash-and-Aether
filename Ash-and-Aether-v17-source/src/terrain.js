const estates17=[],fieldsByChunk17=new Map();
let chunks=new Map(),actors=[],colliders=[],floaters=[],fx=[];const SIZE=48,RADIUS=2;
const npcTemplates=[['Mira','Forgekeeper','I keep the old fires burning. Bring ore and I can teach you the forge.'],['Rowan','Camp marshal','A steady hand and a clear mind will take you far.'],['Selene','Herbalist','The wilds are full of life if you know where to look.'],['Tarin','Merchant','Adventurers never run out of reasons to trade.'],['Lyra','Cartographer','Every road leads to another unknown horizon.']];
function addActor(o){if(o.kind==="npc")identity10(o);spawn8(o);if(o.kind==='npc'){let h=hash(o.x,o.z,20);o.age=Number.isFinite(o.age)?o.age:o.silk13==null?22+Math.floor(25*h):[28,29,27,33,30,31,45,26,28,32,36,26,33,27,44,37][o.silk13%16];o.line??=o.teacher?'Welcome. I can teach you my trade, or we could talk for a while.':'Have you seen the guild’s latest contracts?';o.trait=['Practical','Adventurous','Reserved','Curious'][Math.floor(h*4)]}if(o.kind==="npc")identity14(o);if(buddy&&buddy.id===o.id)return;actors.push({...o,hp:o.hp||100,maxHp:o.hp||100,homeX:o.x,homeZ:o.z,phase:hash(Math.round(o.x),Math.round(o.z),61)*TAU,cd:0,dead:0,hit:0,dir:0})}
function house(b,x,z,w,d,h,y,roofColor,forge=false){b.mat=4;let loc=townNear(x,z)?.id;let stone=hex(loc==='ash'?0x463345:loc==='snow'?0x869eb5:loc==='wood'?0x8e815b:0xa09686),wood=hex(0x6c4831),roof=hex(loc==='snow'?0xc6dce9:loc==='wood'?0x2b5744:loc==='ash'?0x352239:roofColor);b.box(x,y+h/2,z,w,h,d,stone);b.box(x,y+.3,z,w+.18,.6,d+.18,hex(0x696e65));b.mat=3;for(let i=-1;i<=1;i++)b.box(x+i*w*.45,y+h/2,z+d/2+.025,.18,h,.15,wood);b.box(x,y+1,z+d/2+.05,1.05,2,.18,hex(0x3b322a));for(let i of [-1,1]){b.box(x+i*w*.32,y+h*.65,z+d/2+.05,.68,.85,.13,hex(0x303e3c));b.box(x+i*w*.32,y+h*.65,z+d/2+.13,.07,.85,.04,wood)}let A=[x-w*.56,y+h,z-d*.58],B=[x+w*.56,y+h,z-d*.58],C=[x+w*.56,y+h,z+d*.58],D=[x-w*.56,y+h,z+d*.58],E=[x,y+h+1.6,z-d*.58],F=[x,y+h+1.6,z+d*.58];b.quad(A,D,F,E,roof);b.quad(B,E,F,C,col(roof,.8));b.tri(A,E,B,wood);b.tri(D,C,F,wood);b.box(x+w*.28,y+h+1,z-d*.2,.55,2.1,.55,stone);if(forge){b.box(x,y+.62,z+d/2+1.8,1.8,1.2,.85,hex(0x465053));b.box(x,y+1.3,z+d/2+1.8,2,.26,1,hex(0x96998c));}b.mat=0;colliders.push({x,z,rx:w/2+.3,rz:d/2+.3});}

function makeChunk(cx,cz){let zone=region192(cx*48+24,cz*48+24);if(zone?.major)return cityMesh192(zone,cx,cz);if(city191(cx*SIZE,cz*SIZE))return chunk191(cx,cz);let nodes9=[];let key=cx+','+cz,b=new MeshBuilder(),x0=cx*SIZE,z0=cz*SIZE,step=1.5;let old=colliders.length;
 // Sample the shared lattice once, including a one-cell skirt for border normals.
 let ys=new Float32Array(35*35),vtx=[];
 for(let j=0;j<35;j++)for(let i=0;i<35;i++)ys[j*35+i]=height(x0+(i-1)*step,z0+(j-1)*step);
 for(let j=1;j<=33;j++)for(let i=1;i<=33;i++){
 let k=j*35+i,x=x0+(i-1)*step,z=z0+(j-1)*step,h=ys[k];
 vtx[k]=[[x,h,z],unit([ys[k-1]-ys[k+1],2*step,ys[k-35]-ys[k+35]]),terrainColor(x,z,h)]
 }
 let cellars=land9()?buildings9.flat().filter(d=>(d.u===12||d.u===13)&&Math.abs(d.x-x0-24)<30&&Math.abs(d.z-z0-24)<30):[];
 for(let j=1;j<=32;j++)for(let i=1;i<=32;i++){
 let k=j*35+i;b.mat=road9(x0+(i-.5)*step,z0+(j-.5)*step)?2:1;
 if(cellars.length&&cut15(b,x0+(i-1)*step,z0+(j-1)*step,step,cellars,vtx[k][2]))continue;for(let n of [k,k+35,k+36,k,k+36,k+1])b.v(...vtx[n])
 }
b.mat=0;for(let i=0;i<95;i++){let x=x0+hash(cx,cz,i*3+30)*SIZE,z=z0+hash(cx,cz,i*3+31)*SIZE,r=hash(cx,cz,i*3+32),y=height(x,z),t=townNear(x,z);if(Math.abs(height(x+.85,z)-y)+Math.abs(height(x,z+.85)-y)>1.25||clear10(x,z)||mountainClear9(x,z)||place9(x,z,1)||shore9(x,z)<6||t&&Math.hypot(x-t.x,z-t.z)<29||hash(cx,cz,199)>.88&&Math.hypot(x-x0-24,z-z0-24)<5)continue;const field=frontierAt18(x,z);if(field?.a.type==='mountain'&&y>48+12*r&&(i<17||i>=27))continue;if(field&&(field.a.type==='grass'||field.a.type==='flower')&&r<field.w)continue;if(i<17&&r<.82){let id='w'+key+':'+i;nodes9.push({x,z,j:0,r,id});colliders.push({x,z,rx:.45,rz:.45,tree12:id})}else if(i<27){nodes9.push({x,z,j:1,id:'w'+key+':'+i});outcrop(b,x,y+.25,z,.7+r*1.3,.55+r*.8,.8+r,r);colliders.push({x,z,rx:.7+r,rz:.7+r,climb192:true,top192:y+.8+r*.8})}else{if(i%4===1)nodes9.push({x,z,j:i%3?2:5,id:'w'+key+':'+i});meadow(b,x,z,r,i)}}
for(let t of towns.filter(t=>t.realm===P.realm)){if(Math.floor(t.x/SIZE)!==cx||Math.floor(t.z/SIZE)!==cz)continue;let x=t.x,z=t.z,y=height(x,z);let camp=t.id==='camp';planters8(b,t);guildHouse6(b,t);enrich(b,t);legacyDecor192(b,t,key);stronghold(b,t);settlement(b,t);b.mat=2;for(let xx=-13;xx<13;xx+=1.8)for(let zz=-11;zz<11;zz+=1.55){let a=x+xx,c=z+zz,yy=y+.07;let co=col(hex(0x9e9b81),.87+.21*hash(Math.floor(a*9),Math.floor(c*9),17));co=col(t.id==='ash'?hex(0x694949):t.id==='snow'?hex(0x7288b2):t.id==='wood'?hex(0x66766b):hex(0x797988),.89+.13*hash(xx*10,zz*10));b.quad([a,yy,c],[a,yy,c+1.55],[a+1.8,yy,c+1.55],[a+1.8,yy,c],co,[0,1,0])}b.mat=0;for(let i=0;i<5;i++){let xx=x-15+i*7,zz=z-16;house(b,xx,zz,5.4,5.2,camp?3:5,y,camp?0x745239:0x6f4b3d,i===2)}for(let i=0;i<3;i++){let xx=x-20,zz=z-7+i*9;house(b,xx,zz,5,5,camp?3:4.5,y,0x5e6659)}if(!camp){for(let i=0;i<5;i++){let xx=x+19,zz=z-16+i*8;b.box(xx,y+3,zz,2.1,6,7,hex(0x85877a));b.box(xx,y+6.1,zz,2.8,.5,7.3,hex(0x969789));colliders.push({x:xx,z:zz,rx:1.2,rz:3.6})}}
if(t.id==='gold'||t.id==='snow'){b.mat=4;let tx=x,tz=z-26,sc=t.id==='snow'?0x9c9d93:0xa49b88;b.box(tx,y+5,tz,15,10,8,hex(sc));b.box(tx,y+10.3,tz,16,.6,9,hex(0x7a776b));for(let j of [-1,1]){let xx=tx+j*8;b.cone(xx,y,tz,2.6,2.6,13,hex(sc),12);b.cone(xx,y+13,tz,3.05,0,4.2,hex(t.id==='snow'?0x4e5d69:0x814b36),12);for(let k=0;k<4;k++)b.box(xx+Math.sin(k*TAU/4)*2.2,y+11.5,tz+Math.cos(k*TAU/4)*2.2,.6,1,.6,hex(0x77796e))}b.box(tx,y+2.1,tz+4.05,3,4.2,.15,hex(0x42372b));colliders.push({x:tx,z:tz,rx:7.5,rz:4.2})}else if(t.id==='wood'){for(let j of [-1,1]){let xx=x+j*23;tree(b,xx,z-9,15,.8);tree(b,xx,z+7,12,.8)}b.cone(x,y,z-26,5,4,5,hex(0x6e735c),12);b.cone(x,y+5,z-26,5.5,0,5,hex(0x395c48),12)}else if(t.id==='ash'){b.mat=4;for(let j of [-1,1]){b.cone(x+j*7,y,z-27,3.3,1.1,13,hex(0x54372f),6);b.cone(x+j*7,y+13,z-27,1.1,0,4,hex(0xa14f36),6)}b.box(x,y+7,z-27,12,2,3,hex(0x704532));b.box(x,y+3,z-29,8,6,.15,hex(0xad5035))}else{for(let j=-20;j<=20;j+=3.2){if(Math.abs(j)<5)continue;b.cone(x+j,y,z+18,.18,.18,2.6,hex(0x6d513c),6);b.cone(x+j,y+2.6,z+18,.2,0,.65,hex(0x5f412c),6);b.box(x+j,y+1.3,z+18,3.2,.2,.17,hex(0x826248))}}
for(let i=0;i<4;i++){let xx=x+[-13,-7,7,13][i],zz=z+13;b.cone(xx,y,zz,.15,.1,3.6,hex(0x71583d),8);banner(b,xx+.68,y+3.38,zz+.18,hex(i%2?0x8b3038:0x344f5e),.99);b.box(xx,y+.2,zz,.65,.4,.65,hex(0x6d7064))}
npcTemplates.forEach((n,i)=>addActor({id:t.id+'-npc'+i,setX:t.x,name:camp?n[0]:({gold:['Anwen','Ivor','Dahlia','Cato','Ida'],wood:['Alder','Orin','Faye','Leif','Yara'],snow:['Runa','Halvar','Nessa','Sten','Noor'],ash:['Vessa','Irik','Sora','Leto','Kestrel']}[t.id][i]),role:n[1],line:n[2],kind:'npc',x:x-8+i*4,z:z-5,hp:100,chunk:key,color:[0x9d774c,0x526a77,0x567760,0x815739,0x875e78][i]}));
if(camp)spawnWomen13(-1,key);
if(camp)for(let i=0;i<3;i++)addActor({id:'dummy'+i,name:'Training dummy',kind:'dummy',x:x+.4+i*3,z:z+3,hp:100,chunk:key,color:0x9b7952});
}
if(!townNear(x0+24,z0+24)||!townNear(x0,z0)){for(let i=0;i<4;i++){let x=x0+6+hash(cx,cz,91+i*2)*36,z=z0+6+hash(cx,cz,92+i*2)*36;if(clear10(x,z,6)||mountainClear9(x,z)||townNear(x,z)||place9(x,z,15)||shore9(x,z)<11)continue;let rank=Math.max(1,Math.floor(Math.hypot(x-continents14[continentAt14(x,z)].x,z-continents14[continentAt14(x,z)].z)/110)+1)+(P.realm==='abyss'?3:0);addActor({id:P.realm+key+'beast'+i,name:P.realm==='abyss'?'Ember fiend':i%3===0?'Wild prowler':'Stone sentinel',kind:'enemy',species:i%3===0?'beast':'humanoid',x,z,hp:65+rank*15,rank,chunk:key,color:P.realm==='abyss'?0xa55039:i%3===0?0x7f6d53:0x687a71})}let x=x0+10+hash(cx,cz,155)*25,z=z0+10+hash(cx,cz,156)*25;if(!clear10(x,z,2)&&!townNear(x,z)&&!place9(x,z,5)&&shore9(x,z)>4)addActor({id:P.realm+key+'ore',name:P.realm==='abyss'?'Aether crystal':'Iron deposit',kind:'resource',x,z,chunk:key,color:0x91aab1})}
let ruin=land9()&&(zone||palaceAt182(x0+24,z0+24)||shore9(x0+24,z0+24)<5||estate17(x0+24,z0+24,5))?null:shrineAt(cx,cz);if(ruin){if(!P.relics.includes(ruin.id))addActor({...ruin,chunk:key});let x=x0+24,z=z0+24,y=height(x,z);for(let k=0;k<5;k++){let a=k*TAU/5,xx=x+Math.cos(a)*3,zz=z+Math.sin(a)*3;b.cone(xx,height(xx,zz),zz,.45,.34,3.4+hash(cx,cz,k)*2,hex(P.realm==='abyss'?0x80604c:0x96968a),7)}b.cone(x,y,z,1.4,1.15,.6,hex(0x807a69),10);b.cone(x,y+.6,z,.58,.05,1.75,hex(P.realm==='abyss'?0xcf6a38:0x70a9a5),6);let n=['Ash','Fern','Gale','Stone','River'][Math.floor(hash(cx,cz,209)*5)]+' Wanderer';addActor({id:P.realm+key+'wanderer',name:n,role:'Wandering trader',line:'I make my home on the road. Each new horizon brings a new story.',kind:'npc',x:x+4,z:z+2,chunk:key,color:0x987d50});}
frontierPlants18(b,cx,cz);verges17(b,cx,cz);trail(b,cx,cz);district9(b,cx,cz,key);palaceMesh182(b,cx,cz,key);coastMesh9(b,cx,cz);gateMesh9(b,cx,cz);landmark10(b,cx,cz,key);ruinMesh14(b,cx,cz,key);buildField17(b,cx,cz,key);extend192(b,cx,cz,key);let c=colliders.slice(old);chunks.set(key,{mesh:b.mesh(),colliders:c,nodes9,precinct:land9()&&precincts182.find(p=>Math.floor(p.x/SIZE)===cx&&Math.floor(p.z/SIZE)===cz)});}
// Keep a bounded strip of recent tiles. Re-entering one reuses both its mesh and residents.
const spareChunks11=new Map(),UNLOAD11=RADIUS+1;
function releaseSpare11(){
 for(let {tile} of spareChunks11.values())gl.deleteBuffer(tile.mesh.b);
 spareChunks11.clear()
}
function stream(){
 if(P.ex)return makeScene9();

 if(P.vault)return makeVault8();
 let [cx,cz]=worldToChunk(P.x,P.z),wanted=new Set(),dirty=false;
 for(let x=cx-RADIUS;x<=cx+RADIUS;x++)for(let z=cz-RADIUS;z<=cz+RADIUS;z++){
 let k=chunkKey(x,z);wanted.add(k);
 if(chunks.has(k))continue;
 dirty=true;
 let old=spareChunks11.get(k);
 if(old){
 spareChunks11.delete(k);chunks.set(k,old.tile);
 for(let a of old.locals)if(a.id!==buddy?.id&&!actors.some(b=>b.id===a.id))actors.push(a);
 colliders.push(...old.tile.colliders)
 }else makeChunk(x,z)
 }
 if(!dirty)return;
 for(let [k,tile] of chunks)if(!wanted.has(k)){
 let locals=actors.filter(a=>a.chunk===k&&a!==buddy);
 actors=actors.filter(a=>a.chunk!==k||a===buddy);
 spareChunks11.set(k,{tile,locals});chunks.delete(k)
 }
 for(let [k,{tile}] of spareChunks11){
 let [x,z]=k.split(',').map(Number);
 if(spareChunks11.size>5||Math.max(Math.abs(cx-x),Math.abs(cz-z))>UNLOAD11){
 gl.deleteBuffer(tile.mesh.b);spareChunks11.delete(k)
 }}
 colliders=Array.from(chunks.values()).flatMap(c=>c.colliders);
 worldCache=''
}
function clearWorld(){releaseSpare11();detachTraffic11();miniCache11=null;pup9=null;wild8=[];dust8=[];seasonLoaded8=date8().s;worldCache="";shadeRealm="";for(let c of chunks.values())gl.deleteBuffer(c.mesh.b);chunks.clear();actors=[];colliders=[];stream()}

function frontierPlants18(b,cx,cz){
 if(!land9())return;
 const x0=cx*SIZE,z0=cz*SIZE;
 const season=date8().s;
 if(!frontier18.some(a=>(a.type==="grass"||a.type==="flower")&&Math.hypot(x0+SIZE/2-a.x,z0+SIZE/2-a.z)<a.r+SIZE))return;
 for(let i=0;i<380;i++){
  const x=x0+hash(cx,cz,1800+i*2)*SIZE,z=z0+hash(cx,cz,1801+i*2)*SIZE,f=frontierAt18(x,z);
  if(!f||!['grass','flower'].includes(f.a.type)||hash(cx,cz,2900+i)>f.w||shore9(x,z)<24||clear10(x,z,2)||place9(x,z,5)||townNear(x,z))continue;
  const y=height(x,z),r=hash(cx,cz,3400+i);
  if(Math.abs(height(x+1,z)-y)+Math.abs(height(x,z+1)-y)>1.1)continue;
  const patch=noise(x*.09,z*.09,18);
  const bloom=[.92,.75,.28,0][season];
  const flower=f.a.type==='flower'&&r<bloom*(.32+.68*patch);
  const id=flower?(season===0&&patch<.41?6:5):13;
  const h=(.4+.6*patch+.28*r)*(season===3?.38:1);
  plant17(b,x,y-.04,z,h*1.4,h,i*2.399,id,.83+r*.17);
 }
}
