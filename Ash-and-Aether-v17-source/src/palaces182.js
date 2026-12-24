// The south precinct is continuous with the old capital. All plan offsets are metres.
const crowns182=[
 ['Hartwood Citadel',6,13,3,0,1,'Pine roofs and a timber hall'],
 ['Ironfrost Hold',4,16,1,2,2,'Stepped granite bastions'],
 ['Crane Palace',8,12,3,1,3,'Three tiers of vermilion eaves'],
 ['Sun Court',6,11,1,-1,4,'Desert terraces and gold finials'],
 ['Lionspire Castle',16,15,1,0,5,'Round towers and green spires'],
 ['Jade Pavilion',10,14,2,2,6,'Flared jade roofs and lantern walks'],
 ['Rose Citadel',12,12,1,-2,7,'Copper onion domes'],
 ['Pearl Palace',16,11,1,1,8,'White arcades and blue cupolas'],
 ['Orchid Fortress',8,13,2,-1,9,'Reed peaks and carved timber']
];
const precincts182=realms9.map(blueprint19);
function palaceAt182(x=P.x,z=P.z){
 if(!land9())return;
 const p=precincts182[capital9(x,z).i];
 return Math.abs(p.x-x)<46&&Math.abs(p.z-z)<42?p:null
}
function palaceMap182(){
 return precincts182.flatMap(p=>[
  {name:p.name+' · '+p.k.city,kind:p.k.i===4?'district':'palace',description:p.description,x:p.x,z:p.z-35},
  ...[-1,1].map(s=>({name:p.k.city+' · '+(s<0?'West':'East')+' wall stairs',kind:'watch',x:p.x+s*31.55,z:p.z-4.4,description:p.walk})),
  ...p.halls.map(h=>({name:p.k.city+' · '+h.name,kind:'court',description:'Enter through '+p.name,x:h.x,z:h.z+h.face*(h.l+1.6)}))
 ])
}
function courtRoom182(p){
 return p?.halls.find(h=>Math.abs(P.x-h.x)<h.w&&Math.abs(P.z-h.z)<h.l)
}
function bridgeTick182(dt){
 const p=palaceAt182();if(!p)return;
 if(Math.abs(P.x-p.x)<2.75&&Math.abs(P.z-p.z+31.4)<3.5){p.angle=0;return}
 const atGate=Math.abs(P.x-p.x)<9&&Math.abs(P.z-p.z+30)<14;
 p.angle=clamp(p.angle+(atGate?-1:1)*dt*1.38,0,1.35)
}
const deck182=meshFrom(b=>{
 for(let j=0;j<14;j++)box9(b,3,j%2?oak9:hex(0x976b48),0,.073,-.25-j*.5,5.4,.146,.492);
 for(let s of [-1,1]){
  box9(b,5,iron,s*2.53,.19,-3.5,.17,.14,7);
  for(let j=0;j<8;j++)box9(b,5,iron,s*2.53,.26,-.32-.9*j,.09,.07,.09)
 }
});
function bridges182(){
 if(!land9())return;
 for(const p of precincts182){
  if(Math.abs(P.x-p.x)>100||Math.abs(P.z-p.z+28)>98)continue;
  const pivot=model(p.x,courtLift19(p),p.z-27.9,0);
  draw(deck182,pose(pivot,0,0,0,p.angle))
 }
}
function bridgeBlock182(x,z,r){
 const p=palaceAt182(x,z);
 return p&&Math.abs(x-p.x)<2.95+r&&Math.abs(z-p.z+31.4)<3.45+r&&p.angle>.035&&Math.abs(P.z-p.z+31.4)>3.5
}
function courtPrompt182(){
 const p=palaceAt182();if(!p||P.room||riding10()||arena)return;
 const h=courtRoom182(p);
 const person=audience19(p);
 if(person&&!h)return person;
 let label;
 if(h)label='Explore · '+h.name;
 else if(P.walk19)label=wallLabel19(p)+' · Watch roster';
 else if(Math.abs(Math.abs(P.x-p.x)-31.55)<2&&Math.abs(P.z-p.z+5)<3)label='Walk north up the steps · View plan';
 else if(Math.hypot(P.x-p.x,P.z-p.z+37)<3.25)label='Survey '+p.name;
 else if(Math.hypot(P.x-p.x,P.z-p.z)<2.8)label='Royal gardens · Court plan';
 if(!label)return;
 return {x:P.x,z:P.z,label,name:label,action9:()=>openPanel('court182')}
}
function palaceTour182(){
 const p=palaceAt182();if(!p)return;
 closePanel();tour17({...p,id:'palace'+p.k.i,palace:true,i:p.k.i})
}
function courtPanel182(){
 const p=palaceAt182();if(!p)return '';
 const person=audience19(p);
 return (person?'<button class="primary" onclick="audience19(palaceAt182())?.action9()">'+esc(person.label)+'</button>':'')+palaceGuide19(p.k.i)
}
function hallRoute182(i){
 const p=palaceAt182(),h=p?.halls[i];if(h)guide10({name:h.name,x:h.x,z:h.z+h.face*(h.l+1.6)})
}
// Emit into the central chunk so the building geometry and solids have one lifetime.
function palaceMesh182(b,cx,cz,key){
 if(!land9())return;
 for(const p of precincts182){
  const {x,z,k,high,sides,style}=p;
  if(Math.floor(x/SIZE)!==cx||Math.floor(z/SIZE)!==cz)continue;
  const firstVertex=b.a.length;
  const wall=hex(k.wall),timber=hex(k.beam),roof=hex(k.roof),trim=hex(k.trim);
  const stone=col(wall,.72),moss=hex(0x456738),aqua=hex(0x39869b);
  function box(u,y,v,w,h,l,c=wall,m=4,solid=false){
   box9(b,m,c,x+u,y,z+v,w,h,l);
   if(solid)obstacle9(x+u,z+v,w/2,l/2)
  }
  function cone(u,y,v,r,R,h,c,m=4,n=sides){b.mat=m;b.cone(x+u,y,z+v,r,R,h,c,n)}
  function crown(u,y,v,r){
   const top=(a,b,h,c)=>{cone(u,y,v,a*r,b*r,h*r,c,3);y+=h*r};
   if(style===2||style===4){
    for(let i=0;i<(style===2?3:2);i++){top(1.15-i*.24,1.15-i*.24,.22,i%2?trim:stone);top(1-i*.24,.92-i*.24,.42,wall)}
    if(style===4)top(.75,.12,.78,trim)
   }else if(style===7||style===8){
    top(1.08,1.08,.18,trim);
    for(let j=0;j<8;j++){
     let radius=t=>Math.cos(t*PI/16)*(1+(style===7?.44:.02)*Math.sin(t*PI/8));
     top(radius(j),radius(j+1),style===7?.2:.13,roof)
    }
   }else{
    for(let j=0;j<p.tiers;j++){
     let f=1-j*.2;
     top(f*1.36,.82*f,.24,roof);
     top(.82*f,.38*f,style===9?.91:.52,roof);
     if(j<p.tiers-1)top(.67*f,.66*f,.31,wall)
    }
    top(.48,.015,style===5?1.85:style===1?.85:.6,roof)
   }
   cone(u,y,v,.16,.025,1.24,trim,5)
  }
  // A continuous moat with a single movable crossing on the city side.
  for(let s of [-1,1]){
   box(s*38.8,.033,0,5.8,.06,68,aqua,.37,true);
   box(0,.033,s*31,72,.06,6,aqua,.37,s>0);
   if(s<0)for(let j of [-1,1])obstacle9(x+j*19.38,z-31,16.62,3);
   for(let i=0;i<44;i++){
    const t=hash(k.i,i,3),v=hash(k.i,i,17);
    box(s*(36.6+4.5*t),.074,v*64-32,.6,.013,.16,hex(0x72bcca),0);
    box(v*68-34,.074,s*(28.5+5*t),1.3,.013,.1,hex(0x74b5bf),0)
   }
   for(const n of [-1,1]){
    const u=s*5.7,d=-27+n*1.49;
    box(u,7.75,d,.38,5.1,.36,timber,3)
   }
   cone(s*5.7,9.84,-27,2.5,2.25,high-8,wall);
   crown(s*5.7,high+1.84,-27,2.68);
   banner(b,x+s*5.7,high+1.5,z-29.38,roof,1.72);
   lantern(b,x+s*3.19,3.86,z-28.5,1.35);
   box(s*2.91,2.6,-27.1,.55,5.2,2.25,wall,4,true);
   box(s*2.55,.09,-9,.22,.08,33,trim,5);
   for(let i=0;i<4;i++){
    const u=s*(i%2?13.5:7.7),v=i<2?-15.5:-7.7;
    garden(u,v,i)
   }
   for(let v of [6,13,20])garden(s*13.35,v,3);
   for(let j of [-1,1]){
    const u=s*(j<0?27.8:6.8);
    box(u,.065,0,3.2,.12,2.7,stone);
    for(let n=0;n<3;n++)cone(u,.12+n*.5,0,1.32-n*.38,1.32-n*.38,.31,wall);
    cone(u,.45,0,.22,.21,1.6,trim,5);
    cone(u,1.19,0,.46,.8,.19,aqua,0);
    obstacle9(x+u,z,1.2,1.2)
   }
  }
  buildWalls19(b,p,box,cone,crown);
  function garden(u,v,i){
   box(u,.23,v,4.65,.46,6.25,wall,4,true);
   if(v===20)return;
   // Gardens also form the ritual spaces framing the entrance processional.
   if((style===4&&i<3)||(style===8&&i%2===1)||(style===3&&i===0)){
    box(u,.48,v,4.38,.14,5.98,aqua,.37);
    for(let j of [-1,1]){
     box(u+2.16*j,.57,v,.18,.21,6.18,trim,5);box(u,.57,v+2.99*j,4.28,.21,.16,trim,5);
     for(let l=0;l<5;l++)oval(b,x+u+j*(.7+hash(i,l)),.59,z+v+(l-2)*.88,.28,.046,.26,moss,8,4)
    }
    for(let t=0;t<9;t++)box(u+hash(t,3)*2-1,.57,v-2.55+.61*t,.58,.015,.056,hex(0x9fdfde),0);
    return
   }
   if(style===2&&i<2){
    for(let j=0;j<4;j++)box(u,.55+.47*j,v,4.42-j*.7,.49,6-j*.89,j%2?stone:wall);
    for(let s of [-1,1]){
     cone(u,2.17,v+s*1.06,.63,.24,3.6,stone,4,8);
     cone(u,5.71,v+s*1.06,.28,.02,1.74,trim,6,8)
    }
    return
   }
   box(u,.48,v,4.5,.14,6.13,moss,0);
   if((style===6||style===9||style===1)&&i===1){
    cone(u,.52,v,1.17,.55,10,timber,3,11);
    const foliage=hex(style===6?0x3c9a91:style===9?0x47994b:0x316448);
    for(let l=0;l<7;l++){
     const a=l*TAU/7,dx=Math.cos(a),dz=Math.sin(a);
     cord(b,[[x+u,4,z+v],[x+u+1.86*dx,6,z+v+1.86*dz],[x+u+3*dx,8.6,z+v+3*dz]],.28,timber,7);
     oval(b,x+u+dx*2.61,9.3+hash(i,l)*2.4,z+v+dz*2.61,2.68,2.32,2.4,col(foliage,.76+hash(12,l)*.5),10,6);
     lantern(b,x+u+2.6*dx,7.4,z+v+2.6*dz,1)
    }
    oval(b,x+u,12,z+v,3.5,2.7,3.5,foliage,12,7);return
   }
   for(let side of [-1,1]){
    box(u+side*2.18,.69,v,.32,.38,6.1,moss,0);
    box(u,.69,v+side*2.93,4.4,.38,.32,moss,0)
   }
   for(let j=0;j<32;j++)plant17(b,x+u+(j%4-1.5)*.91,.49,z+v+((j>>2)-3.5)*.7,1.27,.68+hash(j,i)*.65,j*2.4,j%5?provinces17[k.i][1]:6);
   cone(u,.5,v,.16,.12,1.7,timber,3,8);
   for(let j=0;j<3;j++)oval(b,x+u,2+j*.69,z+v,1.06-j*.16,1.15,1.06-j*.16,col(moss,1+j*.13),10,6)
  }
  for(let j=0;j<22;j++)box(0,.051,-26.2+j*1.5,5.17,.085,1.49,j%2?stone:col(stone,1.11));
  for(let s of [-1,1]){
   addActor({id:'bridge182-'+k.i+'-'+s,kind:'npc',role:'Palace guard',watch18:s,civil:k.i*2,name:names9[k.i]+(s<0?' Pike':' Shield'),x:x+s*3.35,z:z-35.85,chunk:key,color:k.roof,line:'The drawbridge lowers as you approach. Cross the rose walk for the throne room.'})
  }
  // Each court has its own skyline and garden landmark.
  for(const s of [-1,1]){
   const u=18*s;
   if(style===2||style===5)for(const v of [4,-4]){
    cone(u,0,v,.68,.5,4,stone);cone(u,4,v,.76,.6,.3,trim,5);crown(u,4.3,v,1.03)
   }
   if(style===1||style===9)for(let j=0;j<4;j++){
    let v=-17+j*4;
    cone(u,0,v,.28,.18,3,timber,3,8);obstacle9(x+u,z+v,.25,.25);
    for(let n=0;n<3;n++)cone(u,2+n*1.6,v,1.73-n*.35,.07,3.1,moss,0,10)
   }
   if(style===3||style===6)for(let j=0;j<3;j++){
    let v=-19+j*6;
    box(s*3.5,2.54,v,.27,5.08,.3,timber,3,true);
    box(s*2.02,4.66,v,4.05,.25,.41,roof,3);
    box(s*2.5,5.17,v,5.02,.37,.68,trim,5);
    lantern(b,x+s*2.75,4.32,z+v,.81)
   }
   if(style===4||style===7||style===8)for(let j=0;j<4;j++){
    let v=2.9+j*5.4;
    cone(u,0,v,.38,.3,4.6,wall);
    obstacle9(x+u,z+v,.38,.38);
    if(j<3)box(u,4.84,v+2.7,.92,.63,5.4,stone);
    if(style!==7||j%3===0)crown(u,5.1,v,1.37)
   }
  }
  landmarkCourt19(b,p,box,cone,crown);
  for(let h of p.halls)hall182(b,p,h,box,cone,crown);
  spawnCourt19(p,key);
  for(let n=firstVertex+1;n<b.a.length;n+=10)b.a[n]+=courtLift19(p);
  b.mat=0
 }
}
function hall182(b,p,h,box,cone,crown){
 const {u,v,w,l,face,i}=h,{k}=p;
 const wall=hex(k.wall),trim=hex(k.trim),timber=hex(k.beam),roof=hex(k.roof);
 const H=i?5.45:10.6,F=v+l*face,door=i?1.5:2.25;
 const add=(a,y,c,W,Y,L,color=timber,m=3,solid=false)=>box(u+a,y,v-face*c,W,Y,L,color,m,solid);
 box(u,.07,v,w*2,.13,2*l,hex(0xb29470),3);
 box(u,H,v,w*2+1.5,.4,l*2+1.5,roof,3);
 box(u,H/2,v-l*face,2*w,H,.42,wall,4,true);
 box(u,(H+3.8)/2,F,2*door,H-3.8,.45,wall);
 for(let s of [-1,1]){
  box(u+s*w,H/2,v,.44,H,2*l,wall,4,true);
  box(u+s*(w+door)/2,H/2,F,w-door,H,.45,wall,4,true);
  box(u+s*door,2,F+face*.21,.31,4,.48,timber,3);
  for(let j of [-1,1]){
   cone(u+s*(w-.38),0,v+j*(l-.36),.53,.46,H,timber,3,10);
   crown(u+s*(w-.38),H+.25,v+j*(l-.36),i?.98:1.42)
  }
  for(let j=0;j<(i?1:2);j++){
   const pos=u+s*(door+1.76+j*2.57);
   for(let a of [-1,1]){
    box(pos,2.49,F+a*.29,1.36,2.39,.13,timber,3);
    box(pos,2.49,F+a*.38,1.07,2.09,.06,hex(0xedbb73),6);
    box(pos,2.49,F+a*.44,.096,2.11,.04,timber,3)
   }
  }
  lantern(b,p.x+u+s*(door+.42),3.53,p.z+F+face*.72,1.08)
 }
 arch9(b,p.x+u,2.96,p.z+F+face*.37,door,.94,trim,.153);
 if(!i&&p.style===5){
  for(let j=-2;j<=2;j++){
   const a=u+3.53*j;
   box(a,H+2.18,v,3.13,4.34,2*l-1,wall);
   for(let t of [-1,1]){
    box(a,H+2.08,v+t*(l-.44),1.51,3.28,.22,timber,3);
    box(a,H+2.08,v+t*(l-.32),1.14,2.99,.15,hex(0xf1c179),6)
   }
   crown(a,H+4.33,v,2.13)
  }
  crown(u,H+4.33,v,4.4)
 }else if(!i&&(p.style===9||p.style===3)){
  for(let j=0;j<3;j++){
   box(u,H+1.1+2.3*j,v,w*2-2*j,2.2,l*2-2*j,wall);
   box(u,H+2.18+2.3*j,v,w*2+1.6-2*j,.31,l*2+1.6-2*j,roof,3);
   for(let n=-1;n<=1;n++)box(u+n*2.5,H+1.1+2.3*j,v-l+j,.75,1.49,.19,timber,3)
  }
  crown(u,H+6.86,v,3.75)
 }else crown(u,H+.17,v,i?3.66:6.45);
 add(0,.157,0,i?2.13:3.8,.035,l*2-.58,roof,10);
 for(let s of [-1,1])add(s*(i?.94:1.73),.18,0,.075,.015,l*2-.59,trim,5);
 if(i===0){
  for(let s of [-1,1])for(let j=-1;j<=1;j++){
   cone(u+s*5,.12,v+j*4,.53,.41,H,wall);
   cone(u+s*5,.13,v+j*4,.81,.76,.52,trim);
   cone(u+s*5,H-.69,v+j*4,.66,.91,.52,trim);
   obstacle9(h.x+s*5,h.z+j*4,.58,.58);
   banner(b,h.x+s*5,6.6,h.z+j*4-.6,roof,1.5)
  }
  add(0,.42,4.7,6,.61,3.7,wall,4,true);
  add(0,1.16,4.9,2.5,1.16,1.9,trim,5);
  add(0,2.77,5.74,2.61,3.35,.29,trim,5);
  add(0,2.72,5.54,2.29,2.97,.16,roof,10);
  add(0,1.82,4.72,2.25,.34,1.65,roof,10);
  for(let s of [-1,1]){
   add(s*1.24,1.83,4.78,.29,1.31,1.72,trim,5);
   banner(b,h.x+s*2.41,7.85,h.z+6.45,roof,2.62)
  }
  for(let j=-2;j<=2;j++)cone(u+j*.51,4.41,v+5.67,.27,.01,1.36-.28*Math.abs(j),trim,5);
 }else if(i===1||i===2){
  for(let s of [-1,1])for(let j=0;j<(i===1?3:1);j++){
   const a=i===1?s*3.73:s*1.14,c=i===1?-3.3+3.13*j:2.58;
   add(a,.49,c,2.21,.86,2.81,timber,3,true);
   add(a,1,c,2.18,.21,2.8,white,10);
   add(a,1.14,c-.32,2.2,.13,1.94,roof,10);
   oval8(b,h.x+a,1.21,h.z-face*(c+1),.79,.16,.33,white)
  }
  if(i===2){
   for(let s of [-1,1])for(let j of [1,4.1])add(s*2.34,2.06,j,.16,4,.16,trim,5);
   add(0,4.14,2.52,5.14,.29,3.72,roof,10);
   add(4.81,.67,-1.5,1.31,1.2,3.8,timber,3,true);lantern(b,h.x+4.7,1.94,h.z+face*1.4,.91)
  }
 }else if(i===3){
  add(0,.75,.37,6.28,1.25,2.61,timber,3,true);
  add(0,1.43,.37,4.62,.13,1.72,pale9,10);
  for(let s of [-1,1])for(let j=-1;j<=1;j++)add(j*2,.59,.37+s*2,1.12,.91,1.05,timber,3,true)
 }else{
  for(let s of [-1,1]){
   add(s*4.72,.6,0,1.34,1.12,7,timber,3,true);
   for(let j=-3;j<=3;j++){
    cone(u+s*4.65,1.14,v+j,.068,.065,2.2,timber,3,8);
    cone(u+s*4.65,3.3,v+j,.18,.005,.51,iron,5,8);
    oval(b,h.x+s*4.16,1.83,h.z+j,.13,.58,.45,j%2?iron:roof,10,7)
   }
  }
 }
}
