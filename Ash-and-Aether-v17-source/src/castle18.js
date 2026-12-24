// Compact ward on the capital's north terrace. Coordinates relative to the great hall.
function royalKeep18(b,d,h){
 const {x,z,p}=d,k=p.k,stone=hex(k.wall),roof=hex(k.roof),gold=hex(k.trim);
 const grey=hex(0x888079),dark=hex(0x302b32),ivory=hex(0xe4d7b9);
 const box=(u,y,v,w,H,D,c=stone,m=4)=>box9(b,m,c,x+u,y,z+v,w,H,D);
 const drum=(u,y,v,r,R,H,c,m=4)=>{b.mat=m;b.cone(x+u,y,z+v,r,R,H,c,20)};
 function tower(u,v,r,H,spire){
  obstacle9(x+u,z+v,r*.91,r*.91);
  drum(u,0,v,r+.16,r,1.2,grey);
  drum(u,1.2,v,r,r,H-1.2,stone);
  for(let y of [1.2,H-1.3])drum(u,y,v,r+.07,r+.07,.14,ivory);
  drum(u,H-.7,v,r,r+.26,.46,grey);
  drum(u,H-.24,v,r+.26,r+.26,.44,stone);
  for(let j=0;j<10;j++){
   let a=j*TAU/10;
   box(u+(r+.04)*Math.cos(a),H+.47,v+(r+.04)*Math.sin(a),.49,.63,.49);
  }
  for(let y=2.15;y<H-1.6;y+=3.2)box(u,y,v+r,.13,.93,.04,dark,5);
  if(spire){
   drum(u,H+.26,v,r+.37,r*.75,.85,roof,3);
   drum(u,H+1.11,v,r*.75,.04,3.7,roof,3);
   drum(u,H+4.79,v,.1,.025,1.3,gold,5);
   banner(b,x+u,H+5.92,z+v+.1,roof,.75)
  }
 }
 // Keep and projecting corner turrets
 for(let s of [-1,1]){
  tower(s*5.72,-2.75,1.64,15.4,true);
  tower(s*5.48,3.24,1.36,11.35,false);
  for(let y of [1.68,5,8.25,11.46])for(let n of [-1,1]){
   let u=s*2.37+n*.34;
   box(u,y,4.06,.51,1.48,.11,grey);
   box(u,y,4.14,.32,1.3,.08,y<3?dark:hex(0xe7b776),y<3?5:6);
   arch9(b,x+u,y+.65,z+4.15,.22,.28,ivory,.08)
  }
  box(s*1.19,1.42,4.22,.29,2.84,.41,ivory);
  for(let v of [-4,4])for(let i=0;i<4;i++)box(s*(i+.5)*1.1,h+.47,v,.65,.95,.57);
  for(let i=0;i<7;i++)box(s*4.1,h+.47,i*1.1-3.3,.56,.95,.65);
  // Side walls and parapets leave two lateral entrances into the ward.
  for(let v of [6.1,11.8]){
   block9(b,4,stone,x+s*6.12,1.34,z+v,.63,2.68,3.6);
   for(let i=-1;i<=1;i++)box(s*6.12,3,v+i*1.32,.67,.68,.72)
  }
  tower(s*4.45,13,1.65,6.5,false);
  block9(b,4,stone,x+s*2.61,2,z+13,.94,4,1.5);
  banner(b,x+s*4.45,5.44,z+14.76,roof,1.19);
  lantern(b,x+s*2.54,3.26,z+13.91,.85);
  // Raised knot gardens with a walk between beds.
  for(let v of [6.72,10.56]){
   let u=s*3.63;
   block9(b,4,ivory,x+u,.19,z+v,3.24,.38,2.38);
   box(u,.39,v,3.04,.07,2.18,nightWood9,3);
   for(let side of [-1,1]){
    box(u,.57,v+side*.98,3,.42,.23,hex(0x496436),0);
    box(u+side*1.41,.57,v,.23,.42,1.98,hex(0x496436),0)
   }
   for(let i=0;i<20;i++)plant17(b,x+u+(i%5-2)*.48,.41,z+v+((i>>2)-1.5)*.39,.8,.68+hash(i,v)*.35,i*2.4,i%4?provinces17[k.i][1]:6);
   drum(u,.4,v,.14,.12,1,oak9,3);
   for(let j=0;j<3;j++)drum(u,1+j*.49,v,.55-j*.1,.04,.97,hex(0x345536),0)
  }
 }
 box(0,h-.23,0,9.14,.52,8.55,grey);
 box(0,h+.8,0,5.7,1.6,5.1);
 roof9(b,x,h+1.6,z,3.4,k,true);
 arch9(b,x,2.73,z+4.23,1.19,1.02,ivory,.19);
 banner(b,x,10.8,z+4.36,roof,2.22);
 // Gate arch built from successive stone courses, with a raised portcullis.
 for(let j=0;j<18;j++){
  let u=(j-8.5)*.24,y=3.18+1.74*Math.sqrt(1-(u/2.16)**2);
  box(u,(y+5.5)/2,13,.245,5.5-y,1.52);
  if(j%2===0)box(u,y-.14,13,.085,.48,.1,dark,5)
 }
 arch9(b,x,3.18,z+13.81,2.16,1.74,ivory,.18);
 box(0,5.58,13,6,.24,1.78,grey);
 for(let j=-2;j<=2;j++)box(j*1.09,6,13.48,.6,.74,.66);
 box(0,.035,8.78,3.92,.07,9.1,grey);
 for(let j=0;j<12;j++)box(0,.077,4.8+j*.73,1.48,.022,.72,roof,10);
 b.mat=0
}
function watch18(d,key){
 for(let s of [-1,1]){
  const k=d.p.k;
  addActor({id:'watch-'+d.p.id+'-'+s,kind:'npc',role:'Gate guard',watch18:s,
   name:(s<0?'Captain ':'Warden ')+names9[k.i],civil:d.p.id,chunk:key,
   x:d.x+s*1.85,z:d.z+14.55,color:k.roof,
   line:s<0?'The royal library is one flight up. The council meets above it.':'The gardens flank the processional walk. Take either side passage to the city.'})
 }
}
const watchPike18=meshFrom(b=>{
 b.mat=3;b.cone(0,0,0,.032,.032,2.23,oak9,8);
 b.mat=5;b.cone(0,2.23,0,.095,0,.39,hex(0xbcc8cc),8)
});
function castlePrompt18(){
 if(!land9()||P.room||riding10()||arena||work10)return;
 const p=place9(P.x,P.z);if(!p||p.v)return;
 const d=buildings9[p.id].find(a=>a.u===13);
 if(!d||Math.hypot(P.x-d.x,P.z-d.z-9)>1.85)return;
 const label='View the royal ward';
 return {x:d.x,z:d.z+9,label,name:label,action9:()=>tour17({...d,id:'ward-'+p.id,ward:true,name:p.name+' · Royal castle'})}
}
