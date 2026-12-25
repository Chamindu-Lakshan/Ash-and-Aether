// New civic footprints are indexed by tile. Only the buildings occupying
// the active 5 x 5 window become meshes or active residents.
const roots192=['North','Stone','Crane','Dune','Gold','Moon','Rose','Tide','Fern'];
const surnames192='Hollow Reach Vale Haven Ford Cross Watch Dale Post Rest Gate Bay Brook March Hill Lake View Creek Run Peak Strand Hillock Weald Bend Farm Rock Hearth Moor Rise Mill Spring Field Glen Rain Star Ward Fair Ridge Walk Garden Crest Port Edge Wall Abbey Well Camp Court House Bridge Fort Wharf Bell Green Isle Bayou Shore'.split(' ');
const purposes192=['Timber yard','Ore works','Rice farm','Spice camp','Grain farm','Herb garden','Pottery','Fish market','Herb nursery'];
const camps192=['Scouts','Merchant caravan','Hunters','Excavation','Border watch','Herbalists','Adventurers','Trail wardens'];
const class192=['city','town','village','hamlet','camp'];
function pointSafe192(k,x,z,r){
 let margin=r+22;
 if(Math.abs(x)<322&&Math.abs(z)<490||x>235&&x<725&&z>-475&&z<580)return false;
 if(oceanCoast14(x,z)<margin||shore9(x,z)<margin||continentAt14(x,z)!==continentOfKingdom14(k.i)||capital9(x,z)!==k)return false;
 for(let s of [-1,1])for(let t of [-1,1])if(shore9(x+s*r,z+t*r)<6)return false;
 if(places9.some(a=>Math.hypot(a.x-x,a.z-z)<margin+(a.v?65:172))||estates17.some(a=>Math.hypot(a.x-x,a.z-z)<margin+65))return false;
 if([...frontier18,...islands16,...spots10].some(a=>Math.hypot(x-a.x,z-a.z)<margin+(a.r||70)))return false;
 if(sites192.some(a=>Math.abs(x-a.x)<margin+a.r&&Math.abs(z-a.z)<margin+a.r))return false;
 if(roadDist10(x,z)<Math.min(94,margin))return false;
 return true
}
function satellite192(q,n){
 let turn=q.id%4*PI/2,cos=Math.round(Math.cos(turn)),sin=Math.round(Math.sin(turn));
 let pair=(u,v)=>[u*cos+v*sin,-u*sin+v*cos];
 let i=q.k.i,product=purposes192[i],rows=[5,3,2,1][n],num=[4,3,2,2][n];
 for(let j=0;j<rows;j++){
  let z=(j-(rows-1)*.5)*32;
  road192(q,...pair(-q.r+6,z),...pair(q.r-6,z),n===0?9:6,1);
  for(let s of [-1,1])for(let t of [-1,1])for(let a=0;a<num;a++){
   if(n===1&&j===1&&a===2||n===3&&s===1&&a===1)continue;
   let u=t*(12+12*a+1.35*hash(q.x,j,t)),v=z+s*(9.6+hash(q.x,j)*1.19),f=hash(q.id,j*31+s,a+t*5);
   let name=!j&&!a?(t<0?s<0?'Inn':'Merchant':s<0?product:'Smithy'):null;
   plot192(q,...pair(u,v),8.1+1.64*f,7.84+f,turn+(s>0?PI:0),1+(n<2&&f>.32?1:0)+(n===0&&f>.8?1:0),name)
  }
 }
 road192(q,...pair(0,-q.r+1),...pair(0,q.r-1),n<2?10:6,2);
 q.props.push([5,0,'lamp'],[-5,0,'lamp']);
}
function populate192(){
 let start=started;started=false;
 for(let [index,n,j,x,z] of records192){
   let k=realms9[index],r=[91,59,43,35,23][n];
   let c=class192[n],a=roots192[k.i]+' '+surnames192[[0,3,8,18,30][n]+j];

   let q=addZone192(k,x,z,r,a,c);
   q.industry=n===4?camps192[j%8]:purposes192[k.i];q.goods=realms192[k.i]?.[11]||'grain';
   q.ground=clamp(rawHeight191(x,z),1.2,28);
   if(n<4)satellite192(q,n);
   else {q.props.push([0,0,'camp']);q.roaming=j%4===1}
   guides192.push({name:a,x,z:z+2,kind:'settle192',description:k.name+' · '+c+' · '+q.industry,site192:q.id})
 }
 started=start
}
function streets192(b,q,owns,key){
 let i=q.k.i,[stone,tile,beam,trim]=pigments192[i],base=q.ground;
 for(let a of q.houses)if(owns(a.x,a.z)){
  home192(b,a);resident192(q,key,a,'Citizen',a.serial)
 }
 if(!q.major&&owns(q.x,q.z)){
  if(q.kind==='camp'){
   let x=q.x,z=q.z;
   for(let j=0;j<4;j++){
    let t=j*PI/2+q.id%4*PI/8,s=b.a.length;
    b.mat=10;
    for(let k of [-1,1]){
     b.quad([2.6*k,0,2],[2.6*k,0,-2],[0,3,-2],[0,3,2],j%2?tile:stone,[k*.77,.67,0]);
     b.tri([0,3,2],[k*2.6,0,2],[k*.97,0,2],j%2?tile:stone,[0,0,1]);
     b.tri([0,3,-2],[k*2.6,0,-2],[0,0,-2],beam,[0,0,-1])
    }
    box9(b,10,beam,0,.1,0,1.77,.23,3.4);box9(b,10,stone,0,.31,-1,.98,.24,.69);
    shift191(b,s,x-8*Math.sin(t),base,z-8*Math.cos(t),Math.cos(t),Math.sin(t));
    resident192(q,key,{x:x+4*Math.sin(t),z:z+4*Math.cos(t)},q.industry,j)
   }
   for(let j=0;j<10;j++)box9(b,4,base191,x+Math.sin(j*TAU/10),base+.19,z+Math.cos(j*TAU/10),.58,.39,.54);
   b.mat=6;b.cone(x,base,z,.66,.16,1.46,hex(0xff8b39),8);
   b.cone(x,base,z,.79,.1,.74,light191,8);
   campKit192(b,q,base)
  }else{
   for(let t of [-1,1]){
    box9(b,3,beam,q.x+t*5,base+1.82,q.z,.19,3.64,.23);lantern(b,q.x+t*5,base+3.99,q.z,.94);
    banner(b,q.x+t*4.4,base+3.34,q.z+.21,tile,1)
   }
   countryYard192(b,q,base);
   if(q.kind!=='hamlet')for(let t of [-1,1]){
    let x=q.x+t*(q.id%2?0:q.r-13),z=q.z+t*(q.id%2?q.r-13:0);
    if(q.kind==='city')turret191(b,x,base,z,3.33,12);
    else bough17(b,x,base,z,6,i)
   }
  }
 }
}
function fieldFloor192(q,x,z){
 if(q.major)return null;
 let u=x-q.x,v=z-q.z;
 return q.lanes.some(a=>line191(a.x,a.z,a.X,a.Z,u,v)<a.w*.5)||q.kind==='camp'&&Math.hypot(u,v)<7
}
function clearSite192(x,z){
 return !!region192(x,z)||linksAt192(x,z)<3.9
}
// Additional teaching yards, working village greens and the old market gates
// live on the original map. Existing serials and building entrances are stable.
const academies192=[
 ['Field school','Axe practice','Riding yard','Apprentice forge','Ranger pavilion'],
 ['Merchant academy','Seal exchange','Royal mint','Gilders’ hall','Guild arcade'],
 ['Green sanctuary','Root shrine','Moon fountain','Herb school','Canopy walk'],
 ['Pass guard','Drill court','Winter lodge','Ice fort','Armory'],
 ['Ember court','Ash shrine','Infernal forge','Obsidian watch','Cinder hall']
];
function legacyDecor192(b,t,key){
 let j=towns.indexOf(t),i=[4,6,5,1,8][j],[stone,tile,beam,trim]=pigments192[i];
 let x=t.x,z=t.z,y=height(x,z);
 for(let n=0;n<5;n++){
  let X=x-15+n*7,Z=z-16,H=y+(j===0?3:5);
  if(j===1)for(let s of [-1,1]){
   box9(b,4,stone,X+2.34*s,y+2.25,Z+3.19,.39,4.51,.44);
   box9(b,5,trim,X+2.34*s,y+4.5,Z+3.19,.6,.34,.59)
  }
  if(j===2)bough17(b,X,y,Z-3,7+hash(n,i)*3,5);
  if(j===3||j===4){
   b.mat=4;b.cone(X,H+1,Z,1.79,1.61,2.18,j===4?dark191:base191,8);
   b.mat=3;b.cone(X,H+3,Z,2,.04,4.72,j===4?rose191:tile,8)
  }
  if(j===0||j===1)box9(b,10,n%2?tile:trim,X,y+2.65,Z+3.2,5.8,.27,1.88);
  banner(b,X-1.57,y+2.59,Z+2.86,n%2?tile:rose191,.88);
  for(let s of [-1,1])box9(b,3,beam,X+s*2.6,y+1.42,Z+2.69,.16,2.9,.23)
 }
 for(let s of [-1,1]){
  box9(b,4,stone,x+4.5*s,y+2.58,z+16,1.2,5.19,1.2);
  box9(b,4,base191,x+4.5*s,y+5.28,z+16,1.66,.41,1.57);
  banner(b,x+4.5*s,y+4.52,z+16.7,tile,1.83)
 }
 arch9(b,x,y+4.86,z+16,4.5,2.7,stone,.53);
 if(j===0){
  for(let [u,h,d] of [[-10,1,.4],[-5,1.62,1.09],[0,2.19,.73],[5,2.38,1.05],[10,3.4,.95]])barrier192(b,x+u,height(x+u,z+22),z+22,3.42,h,d,u===-10)
 }else for(let s of [-1,1])barrier192(b,x+s*8,y,z-9.7,4.1,j===3?2.16:1.19,.69,j===2)
}
function village192(b,p,key){
 let x=p.x,z=p.z,i=p.k.i,[stone,tile,beam,trim]=pigments192[i];
 for(let t of [-1,1]){
  let X=x+t*5.2;
  box9(b,3,beam,X,2.24,z+31,.48,4.48,.58);
  box9(b,4,stone,X,.55,z+31,.88,1.1,.94);
  banner(b,X,4.28,z+31.35,tile,1.5);
  lantern(b,X,4.74,z+31,.82);
  barrier192(b,x+t*10,0,z+31,7.8,1.12,.2,true)
 }
 let start=b.a.length;
 styleRoof192(b,i,6,1.34,4.63,1.75,tile,i);
 shift191(b,start,x,0,z+31);
 for(let a of buildings9[p.id].filter(a=>a.u===16)){
  let x=a.x,z=a.z;
  box9(b,3,beam,x,2.82,z+4.74,3.46,.18,1.66);
  for(let s of [-1,1])box9(b,3,beam,x+1.56*s,1.37,z+5.33,.14,2.78,.14);
  if(a.serial%2)for(let s of [-1,1])plant17(b,x+2.32*s,.16,z+4.3,1.4,1.6,s,landFlower17(i))
 }
 resident192({id:'v'+i,k:p.k,name:p.name,industry:purposes192[i]},key,{x:x+2.8,z:z+29},purposes192[i],0)
}

// Farm yards sit beside the central street, clear of the outward-facing doors.
function countryYard192(b,q,y){
 let i=q.k.i,[stone,tile,beam,trim]=pigments192[i],swap=q.id%2;
 let orient=(u,v)=>[q.x+(swap?v:u),q.z+(swap?u:v)];
 for(let s of [-1,1]){
  let [X,Z]=orient(s*(q.kind==='city'?62:q.kind==='town'?46:q.kind==='village'?29:23),q.kind==='city'?43:19);
  if(i===0||i===1||i===6){
   for(let j=0;j<4;j++)for(let n=0;n<4-j;n++){
    let x=X+n*.72+j*.36;
    if(i===0)cord(b,[[x,y+j*.67+.31,Z-2],[x,y+j*.67+.31,Z+2]],.33,beam,7);
    else box9(b,4,i===1?base191:stone,x,y+j*.64+.32,Z,.71,.63,2.11)
   }
  }else{
   for(let j=-2;j<=2;j++){
    let x=X+j*.83;box9(b,1,hex(0x6b5039),x,y+.12,Z,.69,.26,6.12);
    for(let n=-3;n<=3;n++)plant17(b,x,y+.18,Z+n*.85,.8,.69,.33*n,landFlower17(i))
   }
  }
  if(i===5||i===8||i===2)bough17(b,X-2.83,y,Z-3.38,6.2,i);
  else if(i===7||i===3)waterGarden191(b,X,y,Z-6.5)
 }
}
function campKit192(b,q,y){
 let i=q.k.i,[stone,tile,beam,trim]=pigments192[i],x=q.x,z=q.z,style=camps192.indexOf(q.industry);
 let h=[1.14,1.55,1.21,2.14,2.23,1.09,1.14,1.22][style];
 barrier192(b,x-6,y,z+13,4.36,h,.58,[0,2,5,7].includes(style));
 if(style===0||style===4||style===7){
  for(let s of [-1,1]){
   box9(b,3,beam,x+s*5,y+2.14,z-13,.25,4.33,.25);
   banner(b,x+5.76*s,y+4,z-12.79,tile,1.45);
   lantern(b,x+5*s,y+4.2,z-13,1)
  }
  box9(b,3,beam,x,y+4.15,z-13,10.81,.22,.33)
 }else if(style===5||style===2){
  for(let n=-4;n<=4;n++)for(let t of [0,1,2])plant17(b,x+11+t,y,z+n,.88,.91,t*.65,landFlower17(i));
  bough17(b,x-12,y,z-4,7.25,i)
 }else if(style===3){
  for(let n=0;n<7;n++)outcrop(b,x+10+n*.86,y,z+3*Math.sin(n),1.3,1+n*.32,1.4,n*.12)
 }else{
  for(let s of [-1,1]){
   let X=x+12,Z=z+s*4;
   box9(b,3,beam,X,y+.91,Z,3.14,.32,4.56);
   for(let t of [-1,1]){
    box9(b,3,beam,X+t*1.46,y+2,Z,.18,3.31,.18);
    for(let n of [-1,1])box9(b,4,woodTint192(i),X+t*1.43,y+.58,Z+n*1.56,.27,1.16,1.12)
   }
   for(let a=-3;a<=3;a++)box9(b,10,a%2?tile:stone,X+a*.53,y+3.14-.072*a*a,Z,.57,.21,4.72)
  }
 }
}
function woodTint192(i){return col(pigments192[i][2],.62)}
