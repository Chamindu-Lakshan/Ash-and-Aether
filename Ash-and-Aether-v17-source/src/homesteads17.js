// A farm has a clear north-south lane, four beds, a packing porch and village paths.
// Paddocks use fixed world metres. Each belongs to one streaming chunk.
function register17(x,z,i,crop,hamlet,name){
 let id=estates17.length;
 let f={id,x,z,i,crop,hamlet,kind:hamlet?'hamlet':'farm',name,description:provinces17[i][0],beds:[]};
 for(let j=0;j<4;j++)f.beds.push({id:'field17-'+id+'-'+j,j,x:x+(j%2?7:-7),z:z+(j>=2?6:-5)});
 estates17.push(f);
 for(let u=Math.floor((x-38)/SIZE);u<=Math.floor((x+38)/SIZE);u++)for(let v=Math.floor((z-38)/SIZE);v<=Math.floor((z+38)/SIZE);v++){
  let n=u*4096+v;if(!fieldsByChunk17.has(n))fieldsByChunk17.set(n,[]);fieldsByChunk17.get(n).push(f)
 }
}
for(let k of realms9){
 let i=k.i,p=provinces17[i],x=k.x+(k.x===-480?91:116);
 for(let j=0;j<2;j++){
  let crop=p[3+j];
  register17(i===3&&!j?-448:x,k.z+(j?91:i===4?-40:i===3?-97:-51),i,crop,false,(j?k.village:p[5])+' · '+crops17[crop][0])
 }
}
for(let p of islands16){
 let i=capital9(p.x,p.z).i,crop=['tea','apple','flower','rice','berry','wheat'][(p.port-11)%6];
 // Move inland away from the ferry landing, favouring the widest, driest shelf.
 let best=-Infinity,x,z;
 for(let [dx,dz] of [[32,0],[-32,0],[0,-32],[0,32],[27,-27],[-27,27]]){
  let q=Infinity;
  for(let a of [-19,0,19])for(let b of [-19,0,19]){
   let X=p.x+dx+a,Z=p.z+dz+b,[lx,lz]=local14(X,Z);
   q=Math.min(q,oceanCoast14(X,Z),Math.abs(lx-river9(lz,lx<0?-1:1))-13)
  }
  if(q>best){best=q;x=p.x+dx;z=p.z+dz}
 }
 register17(x,z,i,crop,true,p.name+' · '+(p.port%2?'Lantern Breach':'Tidewatch')+' hamlet')
}
function estate17(x,z,margin=0){
 let group=fieldsByChunk17.get(Math.floor(x/SIZE)*4096+Math.floor(z/SIZE));
 if(group)for(let f of group)if(Math.abs(x-f.x)<19+margin&&Math.abs(z-f.z)<19+margin)return f
}
function fieldHeight17(f,x,z,h){
 let d=Math.max(Math.abs(x-f.x),Math.abs(z-f.z));
 let q=clamp((d-20)/16,0,1);
 return mix(.42,h,smooth(q))
}
function soil17(x,z){
 if(!land9())return;
 let f=estate17(x,z,2);if(!f)return;
 let u=Math.abs(x-f.x),v=z-f.z,trail=u<1.58+.52*noise(x*.71,z*.28,97)||Math.abs(v)<1.23+.44*noise(x*.27,z*.9,85)||v< -10;
 if(Math.max(u,Math.abs(v))>17+3*noise(.23*x,.19*z,420))return;
 return col(hex(trail?0xbb9867:winter17(f.i)?0xe3e7de:0x80954b),.85+.26*noise(x*.73,z*.73,84))
}
function sheet17(b,x,y,z,w,h,c,m=1){
 b.mat=m;b.quad([x-w/2,y,z-h/2],[x-w/2,y,z+h/2],[x+w/2,y,z+h/2],[x+w/2,y,z-h/2],c,[0,1,0])
}
function plot17(b,f,bed){
 let {x,z}=bed,rice=f.crop==='rice',cold=winter17(f.i);
 sheet17(b,x,.448,z,10.4,8.6,hex(cold?0xc3cbd1:rice?0x548a91:0x68452c),rice&&!cold?.37:1);
 for(let j of [-1,1]){
  box9(b,1,hex(0x867045),x+5.18*j,.49,z,.29,.17,8.7);
  box9(b,1,hex(0x907347),x,.49,z+4.27*j,10.63,.17,.22)
 }
 if(f.crop==='apple'){
  for(let u of [-2.3,2.3])for(let v of [-2,2])obstacle9(x+u,z+v,.24,.24)
 }else for(let n=0;n<6;n++){
  let w=z+(n-2.5)*1.34;
  if(!rice&&!cold)box9(b,1,hex(n%2?0x79512c:0x72442a),x,.451,w,10,.09,.89);
  if(rice&&n%2===0)plant17(b,x+4.6,.46,w,.62,.28,n,11)
 }
}
const plots17=new Map();
function cropMesh17(f,bed,cut){
 let {crop,i}=f,season=date8().s,cold=winter17(i),id=crop==='flower'?landFlower17(i):crops17[crop][1];
 let key=[crop,id,cold?3:crop==='apple'?season:0,cut].join('/');
 if(!plots17.has(key)){
  let m=meshFrom(b=>{
   if(crop==='apple'){
    for(let u of [-2.3,2.3])for(let v of [-2,2])bough17(b,u,0,v,4.4+hash(u,v)*.7,i,3,!cut);return
   }
   let width=crop==='tea'||crop==='berry'?1.97:1.29,count=width>1.6?7:10;
   let high=crop==='rice'?1.14:crop==='wheat'?1.38:crop==='tea'?1.25:id===7?1.78:id===11?.64:1.02;
   for(let j=0;j<6;j++)for(let k=0;k<count;k++){
    let h=hash(j,k,710),x=(k+.5)*10/count-5+h*.19,z=(j-2.5)*1.34+(hash(k,j,12)-.5)*.38;
    if(cold&&k%2===0)continue;
    let H=(cold?.23:cut?.28:high)*(.72+h*.36+.09*Math.sin(x+z));
    plant17(b,x,.012,z,width,H,.6*h-.34,cold||cut?13:id,.83+h*.21);
    if(width<1.6&&!cut&&!cold)fan17(b,x-.25,.02,z+.45,1.42,H*.92,-.6+h,crop==='flower'&&j===2?6:id,.95);
   }
  });
  if(plots17.size>=48){let first=plots17.keys().next().value;if(!soft)gl.deleteBuffer(plots17.get(first).b);plots17.delete(first)}
  plots17.set(key,m)
 }
 return plots17.get(key)
}
function fence17(b,x,z,angle,n){
 let a=Math.cos(angle)*n*1.025,c=Math.sin(angle)*n*1.025;
 colliders.push({x:x+a,z:z+c,rx:Math.abs(a)+.08,rz:Math.abs(c)+.08,climb192:true,top192:1.45});
 for(let t=0;t<=n;t++){
  let u=x+Math.cos(angle)*t*2.05,v=z+Math.sin(angle)*t*2.05;
  box9(b,3,oak9,u,.93,v,.14,1.04,.14);
  if(t===n)continue;
  for(let y of [.76,1.22])box9(b,3,pale9,u+Math.cos(angle)*1.03,y,v+Math.sin(angle)*1.03,angle?.094:2.16,.098,angle?2.16:.094)
 }
}
function pavilion17(b,x,z,i,store){
 let k=realms9[i],roof=hex(k.roof);
 for(let j of [-1,1])for(let k of [-1,1]){
  block9(b,3,oak9,x+3.6*j,1.99,z+2.3*k,.21,3.15,.21);
  box9(b,4,chalk9,x+3.6*j,.64,z+2.3*k,.47,.44,.47)
 }
 box9(b,3,nightWood9,x,3.43,z,7.6,.25,4.92);
 for(let t of [-1,1]){
  for(let l=0;l<8;l++)box9(b,4,col(roof,.88+l*.027),x,4.88-l*.188,z+t*(.185+.372*l),8.5,.23,.53);
  box9(b,3,pale9,x,3.37,z+t*2.63,8.27,.18,.18);
  lantern(b,x+3.36*t,2.76,z+2.46,1.05)
 }
 box9(b,3,nightWood9,x,5.04,z,8.73,.24,.32);
 if(store){
  awning9(b,x,3.06,z+1.57,roof);
  block9(b,3,oak9,x,.912,z+1.8,5.6,.98,1.12);
  for(let j=-2;j<=2;j++){
   box9(b,3,pale9,x+j,1.48,z+1.8,.94,.18,.87);
   for(let n=0;n<4;n++)b.sphere(x+j+(n%2-.5)*.32,1.64,z+1.62+(n>>1)*.31,.16,.15,.16,hex([0xc23d25,0xe49a2e,0x99ba49,0x935369,0xeac064][j+2]),6,4)
  }
 }else{
  for(let t of [-1,1])block9(b,3,oak9,x+2.84*t,.71,z,1,.56,3.2);
  for(let j=0;j<6;j++)plant17(b,x-2.75+j*1.12,.42,z-2.7,1.18,1.02,j,landFlower17(i))
 }
}
const rotor17=meshFrom(b=>{
 for(let j=0;j<4;j++){
  let a=j*PI/2,t=Math.sin(a),c=Math.cos(a),p=(u,v)=>[u*c-v*t,v*c+u*t,0];
  b.mat=3;cord(b,[p(0,0),p(0,3.35)],.059,oak9,6);
  for(let i=0;i<5;i++){
   let v=.76+i*.49;b.mat=10;b.quad(p(0,v),p(.66,v+.09),p(.66,v+.54),p(0,v+.46),i===4?hex(0xb55334):chalk9,[0,0,1])
  }
 }
 b.mat=5;b.sphere(0,0,.02,.22,.22,.2,gold,8,6)
});
function buildField17(b,cx,cz,key){
 if(!land9())return;
 for(let f of estates17){
  let {x,z,i}=f;if(Math.floor(x/48)!==cx||Math.floor(z/48)!==cz)continue;
  for(let bed of f.beds)plot17(b,f,bed);
  pavilion17(b,x+7,z-14.5,i,true);pavilion17(b,x-7,z-14.5,i,false);
  if(f.hamlet){
   for(let j of [-1,1])pavilion17(b,x+8*j,z+15.55,i,j<0);
   festoon(b,x,z+13,8,4.3,.64,hex(realms9[i].trim))
  }else{
   for(let side of [-1,1]){
    fence17(b,x+side*14,z-10,PI/2,10);
    fence17(b,x+(side<0?-13:2.7),z+11,0,5)
   }
  }
  for(let j=0;j<2;j++){
   bough17(b,x+16,.42,z-6+j*12,5.62,i,j?15:3);obstacle9(x+16,z-6+j*12,.39,.39);
   for(let n=0;n<12;n++)plant17(b,x-13+j*26,.42,z-10+n*1.78,1.45,.7+n%3*.24,n,landFlower17(i))
  }
  if(f.crop==='wheat'||f.crop==='tea'){
   b.mat=4;b.cone(x-16,.42,z-8,1.98,1.09,6.57,chalk9,14);
   b.cone(x-16,6.93,z-8,1.64,.07,1.99,hex(realms9[i].roof),14);obstacle9(x-16,z-8,1.91,1.91);
   for(let j=0;j<5;j++)b.cone(x-16,.67+j*1.4,z-8,2.04-j*.19,2.04-j*.19,.091,oak9,14)
  }
  for(let side of [-1,1]){let X=x+side*1.95;
   box9(b,3,oak9,X,1.86,z+11.6,.12,2.88,.12);
   lantern(b,X,2.85,z+11.6,1);
   plant17(b,X,.43,z+11.6,1.25,.91,side,landFlower17(i))
  }
  if(f.crop==='rice')paddy17(b,x,z);
  arbor17(b,f);staff17(f,key);b.mat=0
 }
}
function drawFields17(){
 if(!land9()||P.room)return;
 for(let f of estates17){
  let {x,z}=f;if(Math.abs(x-P.x)>92||Math.abs(z-P.z)>92)continue;
  if(f.crop==='rice')draw(scoop17,pose(I,x-16,2.12,z-4,0,0,-worldTime*.85));
  if(f.crop==='wheat'||f.crop==='tea')draw(rotor17,pose(I,x-16,5.79,z-5.94,0,0,worldTime*.61+.11*Math.sin(worldTime*.63)));
  for(let q of f.beds){
   if(dist(P,q)>(low12?44:soft?62:89))continue;
   draw(cropMesh17(f,q,P.life.cool[q.id]>time9()),model(q.x,.448,q.z,0))
  }
 }
}
// A working scoop wheel shares a hub with the trough on the paddy bank.
const scoop17=meshFrom(b=>{
 let rim=hex(0x724128),wet=hex(0x54352b);
 for(let side of [-1,1]){
  let pts=[];for(let n=0;n<=28;n++){let a=n*TAU/28;pts.push([1.42*Math.cos(a),1.42*Math.sin(a),side*.31])}
  b.mat=3;cord(b,pts,.088,rim,6);
  for(let n=0;n<8;n++){
   let a=TAU*n/8;cord(b,[[0,0,side*.31],[1.42*Math.cos(a),1.42*Math.sin(a),side*.31]],.06,pale9,5)
  }
 }
 for(let n=0;n<16;n++){
  let a=n*TAU/16,p=(r,z)=>[r*Math.cos(a),r*Math.sin(a),z];
  b.quad(p(1.28,-.44),p(1.72,-.44),p(1.72,.44),p(1.28,.44),n%2?wet:oak9)
 }
 b.mat=5;cord(b,[[0,0,-.82],[0,0,.82]],.17,iron,10)
});
function paddy17(b,x,z){
 let X=x-16;
 for(let j of [-1,1]){
  block9(b,4,hex(0x82766c),X+j*.96,.6,z, .24,.4,18.4);
  box9(b,3,oak9,X,1.32,z-4+j*.69,.26,1.9,.26)
 }
 sheet17(b,X,.61,z,1.84,18,hex(0x418e9a),.37);
 for(let n=0;n<10;n++)plant17(b,X+.28*Math.cos(n),.62,z-1+n*.98,.94,.43,n,11);
 for(let j of [-1,1])box9(b,3,pale9,X, .78,z+j*9,2.33,.31,.16)
}
function arbor17(b,f){
 let x=f.x,z=f.z+11.56;
 for(let y of [3.23,3.51])box9(b,3,oak9,x,y,z,4.78,.15,.19);
 for(let j=0;j<8;j++){
  let u=x-2.1+j*.6;
  box9(b,3,oak9,u,3.57,z,.12,.12,1.47);
  plant17(b,u,3.28,z,1.18,.72+hash(j,25)*.35,j,landFlower17(f.i),.88);
  if(j<2||j>5)fan17(b,u,2.97,z+.14,.85,.8,j,0,.92)
 }
}
// Blend high uplands down to a rolling valley well before the nearest cultivated terrace.
const valleys17=new Map();
for(let f of estates17){
 for(let u=Math.floor((f.x-173)/SIZE);u<=Math.floor((f.x+173)/SIZE);u++)for(let v=Math.floor((f.z-173)/SIZE);v<=Math.floor((f.z+173)/SIZE);v++){
  let n=u*4096+v;if(!valleys17.has(n))valleys17.set(n,[]);valleys17.get(n).push(f)
 }
}
function valley17(x,z,h){
 if(h<.65||mountainZone9(x,z))return h;
 let fields=valleys17.get(Math.floor(x/SIZE)*4096+Math.floor(z/SIZE));if(!fields)return h;
 let d=174;
 for(let f of fields)d=Math.min(d,Math.hypot(f.x-x,f.z-z));
 if(d>171)return h;
 let t=Math.max(0,d-22),base=.62+t*(.028+.122*noise(x*.024,z*.024,66));
 let blend=smooth(clamp((d-51)/120,0,1));
 return mix(Math.min(h,base),h,blend)
}
