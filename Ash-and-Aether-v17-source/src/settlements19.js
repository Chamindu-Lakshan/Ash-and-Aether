// Stable serial numbers preserve leases and household ownership. Local plots
// are grouped around streets and greens, independent of the streaming grid.
function plots19(p){
 const i=p.k.i,hand=[-1,1,1,-1,1,-1,1,-1,1][i],bend=[3,-2,2,3,0,-3,-1,1,-2][i];
 const plots=p.v?[
  [3,-13,-9],[12,0,-12],[11,12,-8],[10,15,8],[6,-14,8],[12,3+hand,-24],
  [16,-28,-8+bend],[16,27,-6-bend],[16,-27,7],[16,27,10],
  [16,-24,22+bend],[16,24,24-bend],[16,-10+hand,28],[16,8,26],
  [18,-10,-29],[16,19,-29],[16,-26,-28]
 ]:[
  [0,0,-16],[1,-13,-14],[2,13,-17],[3,36,12],[4,-26,-18],[5,24,-13],
  [6,-35,9],[7,-37,-13],[8,36,-17],[9,-24,9],[10,24,9],[11,13,13],
  [12,-13,11],[13,0,-40],
  [12,-36,30],[12,-37,-35],[12,-25,34],[12,-25,-31],[12,-12,31],[12,-12,-38],
  [12,12,32],[12,12,-37],[12,24,29],[12,25,-32],[12,36,32],[12,36,-36],
  [12,-49,-32],[12,-47,-6],[12,-49,18],[12,-48,34],
  [12,49,-34],[12,48,-5],[12,48,20],[12,48,36],
  ...[-54,54].flatMap(s=>[57,71,87,100,116].map((z,j)=>[[12,11,5,3,12][j],s,z+(s<0?bend:-bend)])),
  [14,21.5,45.5],[15,33,45],
  [17,-17,-53],[17,18,-52],[18,33,-51],[17,-33,-52],[18,-48,-49],[17,48,-50],
  [16,-49,6],[16,49,7],[16,-48,-19],[16,48,-20],[16,-36,45],[16,-15,45]
 ];
 // Assign the market, temples and artisan streets according to each country's trade.
 const swaps=p.v?[
  [[0,2],[3,4]],[[2,4],[14,16]],[[2,3],[14,15]],[[0,4],[3,7]],[],
  [[0,2],[14,15]],[[2,3],[14,16]],[[0,4],[2,7]],[[0,3],[2,4]]
 ]:[
  [[1,7],[3,6],[48,49]],[[1,5],[4,8],[46,48]],[[1,2],[6,10],[48,51]],
  [[1,4],[5,7],[3,11]],[],[[1,8],[5,2],[46,49],[48,50]],
  [[2,4],[3,10],[46,50]],[[7,2],[3,11],[4,5],[48,51]],[[6,3],[2,8],[48,49],[4,7]]
 ];
 for(const [a,b] of swaps[i]){
  for(const axis of [1,2])[plots[a][axis],plots[b][axis]]=[plots[b][axis],plots[a][axis]]
 }
 const titles=['Willow','Potter’s','Laurel','Aspen','Swallow','Bell','Juniper','Ivy'];
 return plots.map(([u,x,z],j)=>{
  const lane=p.v?j!==1:j!==0&&j!==12&&j!==13&&j<34;
  if(lane){
   x+=.61*Math.sin(i*2.2+j);z+=.75*Math.cos(i*.92+j);
   if(p.v&&j>=6&&j<=11)x+=hand*1.25;
   if(!p.v&&j>=14&&j<26)z+=(j%2?-1:1)*bend*.54
  }
  if(p.v&&i===4&&z< -24)z=-24;
  const b=site9(p,u,x,z,j);
  if(u>=16){
   b.name=titles[(j+2*i)%titles.length]+' '+shops9[u][0];
   b.teacher=names9[i]+' '+['Vale','Lark','Ash','Bloom','Flint','Reed','Day','Snow'][j%8]
  }
  return b
 })
}
const lanes19=[
 [[0,-61],[0,-48]],[[0,-25],[1,-7],[0,2],[-1,20],[0,39],[0,52]],
 [[-58,0],[-35,-3],[-12,1],[0,1],[15,2],[31,-2],[58,0]],
 [[-56,-26],[-40,-24],[-25,-23],[-12,-25],[0,-24],[14,-25],[35,-25],[56,-26]],
 [[-54,25],[-38,20],[-17,25],[0,22],[17,21],[34,22],[56,27]],
 [[-56,42],[-29,40],[0,41],[16,38],[42,39],[56,44]],
 [[-42,-55],[-42,-30],[-42,-4],[-42,23],[-42,42],[-45,54],[-46,128]],
 [[42,-55],[42,-30],[42,-4],[42,23],[42,42],[45,54],[46,128]],
 [[-57,-42],[-36,-44],[-15,-45],[0,-47],[19,-45],[41,-43],[56,-42]]
];
const trails19=[
 [[-37,0],[-22,1],[-8,-2],[0,0],[13,0],[26,3],[37,0]],
 [[-4,-37],[-4,-25],[0,-18],[1,-6],[0,0],[1,12],[0,19],[0,37]],
 [[-34,16],[-18,17],[0,19],[22,17],[36,20]],
 [[-21,-4],[-20,10],[-18,19],[-17,30]],[[21,-5],[21,14],[16,26],[14,36]]
];
function streets19(p){
 if(p.streets)return p.streets;
 const paths=(p.v?trails19:lanes19).map(path=>path.map(v=>[...v]));
 if(!p.v){
  const c=precincts182[p.k.i];
  paths[1].at(-1)[0]=c.x-p.x;
  paths.push([[-55,128],[0,128],[55,128]])
 }
 for(const d of buildings9[p.id]){
  const x=d.x-p.x,z=d.doorZ-p.z;
  if(d.u===13)continue;
  if(z>52){paths.push([[x,z],[x,z+1.75],[Math.sign(x)*46,z+1.75]]);continue}
  const len=p.v?3.2:2.8;
  paths.push([[x,z],[x,z+len]])
 }
 p.paths=paths;
 p.streets=paths.flatMap((points,j)=>points.slice(1).map(([x,z],i)=>{
  const [u,v]=points[i],dx=x-u,dz=z-v,w=j<3?(p.v?1.92:3.2):points.length===2?1.25:1.77;
  return {u,v,dx,dz,w,left:Math.min(u,x)-w,right:Math.max(u,x)+w,top:Math.min(v,z)-w,bottom:Math.max(v,z)+w,l:dx*dx+dz*dz}
 }));
 return p.streets
}
function lane19(p,x,z){
 const u=x-p.x,v=z-p.z;
 if(u*u+v*v<(p.v?39:109))return true;
 for(const l of streets19(p)){
  if(u<l.left||u>l.right||v<l.top||v>l.bottom)continue;
  const a=u-l.u,b=v-l.v,f=clamp((a*l.dx+b*l.dz)/l.l,0,1);
  if((a-f*l.dx)**2+(b-f*l.dz)**2<l.w*l.w)return true
 }
 return false
}
function quarters19(p){
 const at=(name,j)=>{const d=buildings9[p.id][j];return [name,d.x-p.x,d.doorZ+1.84-p.z]};
 if(p.v)return [['Village green',0,2],at('Farmers’ market',2),at('Guest house',1),at('Wayside shrine',14),at('Cottage lane',7),['Kitchen gardens',15,-14],at('Honey yard',3)];
 const c=precincts182[p.k.i];
 return [['Grand market',0,3],at('Guild row',0),at('Artisans’ lane',5),at('Noble terraces',46),at('Temple close',48),at('Commoners’ court',52),at('Lantern quarter · 18+',44),['Harbor office',6,9],['Old keep',0,-31],['Royal summit',c.x-p.x,c.z-p.z-37],at('West trading road',35),['Stables',68,33]]
}
function gateTown19(b,p){
 const {x,z,k}=p,stone=hex(k.wall),trim=hex(k.trim),roof=hex(k.roof),wood=hex(k.beam);
 const box=(u,h,v,w,y,l,c=stone,m=4)=>box9(b,m,c,x+u,h,z+v,w,y,l);
 if(p.v){
  // The village well sits off the coach path, framed by a carved wooden canopy.
  const u=-5,v=6;
  b.mat=4;b.cone(x+u,0,z+v,1.13,1.1,.71,stone,16);
  b.cone(x+u,.706,z+v,.89,.89,.026,hex(0x438aa1),16);obstacle9(x+u,z+v,1.07,1.07);
  for(let s of [-1,1])box(u+s,.99,v,.15,2.66,.19,wood,3);
  box(u,2.16,v,2.48,.21,.2,wood,3);b.cone(x+u,2.34,z+v,1.86,.19,1,roof,8);
  cord(b,[[x+u,2.12,z+v],[x+u,.84,z+v]],.037,wood,6);
  for(let side of [-1,1]){
   for(let j=0;j<8;j++){
    const w=side*(12+j*1.43),v=19.71;
    box(w,.45,v,.13,.91,.13,wood,3);
    for(const y of [.33,.73])box(w+.7*side,y,v,1.48,.085,.09,wood,3);
    if(j%2)plant17(b,x+w,.02,z+v-.42,1.1,1.32,j,provinces17[k.i][1])
   }
  }
  return
 }
 for(let s of [-1,1]){
  const u=5.38*s;
  for(let v of [-59,44.5]){
   const w=v>0?6.6*s:u;
   box(w,2.98,v,2.74,5.96,2.94);
   box(w,5.96,v,3.37,.4,3.36,wood,3);
   b.mat=3;b.cone(x+w,6.19,z+v,2.66,.12,2.9,roof,8);
   banner(b,x+w,5.59,z+v+1.54,roof,1.5);lantern(b,x+w,3.06,z+v-1.61,.91);
   obstacle9(x+w,z+v,1.38,1.49)
  }
  box(s*31,1.5,-59,49,3,1.18);
  obstacle9(x+s*31,z-59,24.5,.59);
  for(let j=8;j<=55;j+=2)box(j*s,3.39,-59,1.04,.8,1.18);
  for(let j=0;j<3;j++){
   const v=[-42,-15,25][j];
   box(s*56.5,1.35,v,1.1,2.7,24);obstacle9(x+s*56.5,z+v,.55,12);
   for(let q=-11;q<=11;q+=2)box(s*56.5,3.05,v+q,1.14,.7,1.09)
  }
  // Draped cloth between market posts.
  for(let j=0;j<6;j++){
   const u=s*(4+j*1.37),y=4.32-.72*Math.sin(PI*j/5);
   box(u,y,-5,.86,.8,.052,j%2?trim:roof,10)
  }
  for(let j of [4,10.85])box(j*s,2.4,-5,.15,4.8,.15,wood,3);
  cord(b,Array.from({length:8},(_,i)=>[x+s*(4+i*.98),4.79-.72*Math.sin(PI*i/7),z-5]),.045,wood,6)
 }
 box(0,5.48,-59,8.4,1.68,1.42);
 arch9(b,x,3.35,z-59.82,4,1.41,trim,.22);
 box(0,6.43,-59,10,.34,2.12,roof,3);
 for(let j=-3;j<=3;j++)box(j*1.15,6.88,-59,.63,.75,1.12)
}
function residence19(b,d){
 const {x,z,p,u}=d,k=p.k,beam=hex(k.beam),trim=hex(k.trim),roof=hex(k.roof);
 for(let s of [-1,1]){
  for(let j=0;j<5;j++)plant17(b,x+s*(1.6+j*.63),.02,z+4.63,.64,.7+j%2*.27,j,provinces17[k.i][1]);
  if(u===17){
   box9(b,4,hex(k.wall),x+s*3.48,2.04,z+4.68,.42,4.08,.45);
   box9(b,5,trim,x+s*3.48,3.94,z+4.68,.66,.29,.73);
   obstacle9(x+s*3.48,z+4.68,.22,.23)
  }
 }
 if(u===17)box9(b,3,beam,x,4.25,z+4.73,7.7,.39,1.81);
 if(u===18){
  b.mat=4;b.cone(x,5.32,z,2.4,1.35,2.43,hex(k.wall),8);b.cone(x,7.75,z,1.92,.05,3.83,roof,8);
  b.mat=5;b.cone(x,11.5,z,.16,.03,1.12,trim,8)
 }
}
// A regional gazetteer. Changing the sheet never moves the character.
let sheet19=null;
function selectSheet19(j){sheet19=j;openPanel('plans19')}
function targetWard19(j,n){
 const p=places9[j],q=quarters19(p)[n];
 guide10({name:p.name+' · '+q[0],x:p.x+q[1],z:p.z+q[2]})
}
function plans19(){
 const p=places9[sheet19]||here9()||places9[capital9(P.x,P.z).i*2],k=p.k;
 streets19(p);
 const wards=quarters19(p);
 const sheet='<svg class="draft19" viewBox="'+(p.v?'-42 -42 84 84':'-65 -65 140 199')+'"><rect x="-63" y="-62" width="126" height="122" rx="12" fill="#2a4844"/>'+
 p.paths.map(path=>'<polyline stroke="#c3a469" stroke-width="1.45" fill="none" points="'+path.map(v=>v.join(',')).join(' ')+'"/>').join('')+
 buildings9[p.id].map(d=>'<rect x="'+(d.x-p.x-4)+'" y="'+(d.z-p.z-3.8)+'" width="8" height="7.6" fill="'+(d.u===17?'#bc90bd':d.u===16?'#bf966b':venue183(d)?'#ce7192':d.u===12?'#809981':'#e2c79a')+'"><title>'+d.name+'</title></rect>').join('')+
 (p.v?'':'<g transform="translate('+(precincts182[k.i].x-p.x)+' '+(precincts182[k.i].z-p.z)+')"><rect x="-41" y="-34" width="82" height="68" fill="#398196"/><rect x="-35" y="-27" width="70" height="54" fill="#345445" stroke="#b49c6e" stroke-width="3"/>'+precincts182[k.i].halls.map(h=>'<rect x="'+(h.u-h.w)+'" y="'+(h.v-h.l)+'" width="'+(h.w*2)+'" height="'+(h.l*2)+'" fill="#ceb585"/>').join('')+'</g>')+
 wards.map(([name,u,v],j)=>'<g><circle cx="'+u+'" cy="'+v+'" r="3.9" stroke="#e6c782" stroke-width=".45" fill="#102635"/><text x="'+u+'" y="'+(v+1.62)+'" font-size="4.8" text-anchor="middle" fill="white">'+(j+1)+'</text></g>').join('')+
 (here9()===p?'<circle cx="'+(P.x-p.x)+'" cy="'+(P.z-p.z)+'" r="1.8" stroke="white" stroke-width=".5" fill="#20caa4"/>':'')+'</svg>';
 return (p.id===8?'<button class="primary" onclick="openPanel(\'sol191\')">Solcourt · Expanded capital</button>':'')+'<div class="row"><select aria-label="Kingdom" onchange="selectSheet19(+this.value)">'+realms9.map(r=>'<option value="'+(r.i*2+p.v)+'" '+(r===k?'selected':'')+'>'+r.name+'</option>').join('')+
 '<button onclick="selectSheet19('+(p.id^1)+')">'+(p.v?k.city:k.village)+' →</button></div><div class="intro182"><small>'+(p.v?'VILLAGE':'CAPITAL')+' · '+k.style+'</small><h3>'+p.name+'</h3><p>Select a numbered destination to mark it on the compass.</p></div>'+
 (here9()===p&&!P.room?'<button class="primary" onclick="townTour19()">Survey from above</button>':'')+
 '<div class="route19"><div>'+sheet+'</div><div>'+wards.map(([name],j)=>'<button onclick="targetWard19('+p.id+','+j+')">'+(j+1)+' &nbsp; '+name+'</button>').join('')+'</div></div>'+
 (p.v?'':'<hr>'+palaceGuide19(k.i))
}
function townTour19(){
 const p=here9();
 if(!p||P.room||riding10()||arena||work10||swing||!land9())return notify('Stand outside near the market on foot.');
 if(dist(P,p)>31)return notify('Walk closer to the market first.');
 closePanel();
 tour17({id:'civic'+p.id,city19:true,village:p.v,name:p.name,description:p.k.style+' · '+p.k.name,x:p.x,z:p.z})
}
