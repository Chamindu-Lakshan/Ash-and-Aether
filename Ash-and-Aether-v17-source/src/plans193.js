// Site coordinates in metres. First hall contains the main stair.
// Rooms are [name, x, z, width, depth, raised storeys, corner cut, basements].
// Each bridge joins two specified faces. Its lane is measured along that face.
const blueprints193=[
 {stair:2,entry:3, throne:1,seal:4, title:'The lodge of the great stag',garden:'Old pines & archery green',
 rooms:[
 ['Fire watch',-23,0,16,22,6,2,3],['Hearth hall',2,-9,26,16,2,3,2],['Smokehouse',26,-8,12,14,1,1,1],
 ['Hunting lodge',18,12,22,12,3,2,1],['Ranger gallery',-6,10,16,12,3,1,3]],
 links:[[0,1,'x',-6],[1,2,'x',-8],[2,3,'z',24],[1,4,'z',-5],[3,4,'x',12],[0,4,'x',7,2.4]],
 note:'From the hunting lodge follow the low gallery west to the fire watch. The feast hall opens to the north.'},
 {stair:1,entry:3,throne:1,seal:4,title:'The hall beneath the glacier',garden:'Steam vents & winter gardens',
 rooms:[
 ['Lift bastion',-23,-3,20,16,8,3,5],['Anvil dais',1,-3,18,18,3,5,5],['Rune works',23,-3,16,20,3,4,5],
 ['Mine head',-16,15,24,10,2,2,2],['Cold treasury',20,15,20,10,2,2,5],['Blast gallery',0,-18,28,8,2,2,2]],
 links:[[0,1,'x',-3],[1,2,'x',-3],[0,3,'z',-21],[2,4,'z',22],[3,4,'x',15],[1,5,'z',1]],
 note:'Climb west to the lift bastion or descend to the geothermal galleries. The molten channel surrounds the dais.'},
 {stair:0,entry:3,throne:1,seal:2,title:'Three courts of the crane',garden:'Moon pond & cherry walk',
 rooms:[
 ['Keep of bells',23,-8,16,22,7,2,3],['Screen hall',-2,-12,24,14,3,0,3],['Tea pavilion',-25,-6,12,24,2,0,3],
 ['Bent gate',-20,15,20,10,1,0,1],['Lantern veranda',10,14,32,10,2,0,1]],
 links:[[0,1,'x',-12],[1,2,'x',-10],[2,3,'z',-24],[3,4,'x',14],[4,0,'z',21]],
 note:'Turn west after the bent gate to visit the tea pavilion, or cross the canal to the eastern keep. Sliding screens mark the hall.'},
 {stair:3,entry:3,throne:1,seal:2,title:'The palace of three wells',garden:'Citrus quarter & cooling rills',
 rooms:[
 ['Wind tower',18,-11,22,14,6,2,4],['Sun chamber',-8,-10,20,18,3,6,4],['Bath vault',-27,-2,10,22,2,1,4],
 ['Caravan court',-16,16,26,10,1,1,1],['Perfume arcade',15,14,26,12,2,2,2],['Well house',25,2,12,8,1,1,1]],
 links:[[3,2,'z',-25,3],[2,1,'x',-6],[1,0,'x',-10],[0,5,'z',24],[5,4,'z',24],[4,3,'x',15],[4,0,'z',12]],
 note:'Enter the shaded caravan court, turn through the baths and follow the arcade east to the wind tower.'},
 {stair:0,entry:3,throne:1,seal:2,title:'The old keep and the new crown',garden:'The fountain parterre',
 rooms:[
 ['Crown stair',1,0,16,22,7,2,4],['Hall of the Sun',22,0,20,24,4,5,4],['Chapel crypt',23,-18,16,10,3,2,4],
 ['Petition court',0,18,22,10,2,1,2],['Old round keep',-22,-3,22,22,5,6,3],['Banquet wing',-24,15,14,10,2,1,2]],
 links:[[0,1,'x',0],[1,2,'z',23],[0,3,'z',0],[0,4,'x',-2],[4,5,'z',-22],[3,5,'x',16]],
 note:'Cross the petition court. The chapel is behind the eastern audience hall. A bridge links the old round keep west of the stair.'},
 {stair:2,entry:3,throne:1,seal:2,title:'Five trees of the living court',garden:'Suspended orchid nursery',
 rooms:[
 ['Root archive',-21,-5,16,22,7,4,4],['Living throne',1,-12,18,18,5,5,4],['Observatory',24,-6,16,20,4,5,4],
 ['Sapling lodge',-14,15,22,12,2,4,2],['Orchid nursery',17,14,22,12,3,4,2]],
 links:[[0,1,'x',-10],[1,2,'x',-9],[0,3,'z',-19],[3,4,'x',15],[4,2,'z',21]],
 note:'Take the western root stair and cross a suspended walk to the living throne. The nursery bridge closes the southern loop.'},
 {stair:1,entry:3,throne:1,seal:4,title:'The crescent tribunal',garden:'Cypress walk & vine terraces',
 rooms:[
 ['Bell tower',21,-7,22,16,6,2,3],['Tribunal',-1,-4,16,20,3,4,3],['Senate',-23,-4,18,20,2,6,3],
 ['East portico',21,15,20,10,2,1,1],['Wine gallery',-10,15,32,10,2,2,3],['Scriptorium',-12,-19,34,6,1,1,1]],
 links:[[0,3,'z',21],[4,3,'x',15],[4,2,'z',-20],[2,1,'x',-4],[1,0,'x',-4],[2,5,'z',-22],[1,5,'z',-3]],
 note:'Take the south colonnade to the senate or follow the bell tower stair. The tribunal looks across the stepped assembly.'},
 {stair:3,entry:3,throne:1,seal:2,title:'Four islands of the tide',garden:'Reef pools & salt gardens',
 rooms:[
 ['Beacon island',-14,-12,22,16,6,4,4],['Chart pavilion',16,-8,22,20,3,6,4],['Sea gate',22,15,16,12,2,3,4],
 ['Customs house',-18,12,24,14,2,3,2]],
 links:[[0,3,'z',-17],[1,0,'x',-10],[1,2,'z',20],[2,3,'x',14]],
 note:'Cross the jetty to customs, then follow the high bridges to the lighthouse. The royal seal lies beneath the sea gate.'},
 {stair:0,entry:3,throne:1,seal:4,title:'Three sanctuaries of rain',garden:'Cascades & lotus basins',
 rooms:[
 ['Rain observatory',-23,-7,16,22,7,2,4],['High sanctuary',1,-11,24,16,4,3,4],['Rain court',24,1,14,22,3,2,4],
 ['Orchid terrace',-18,16,26,10,1,2,2],['Cascade shrine',15,18,26,8,2,1,4]],
 links:[[3,4,'x',16],[4,2,'z',22,3],[2,1,'x',-6],[1,0,'x',-10],[3,0,'z',-21]],
 note:'Ascend past the orchid beds and follow the sound of falling water to the rain court. A dry passage leads west.'}
];
const plans193=[],ns193=[[0,1],[1,0],[0,-1],[-1,0]];
function buildPlans193(){
 for(let [i,d] of blueprints193.entries()){
  let q=cities192[i],p={...d,i,cx:q?.cx??480,cz:q?.cz??-328,y:q?.heights??53,top:q?.top??7,bottom:q?.bottom??-4,levels:[],name:q?.palace??'Lionspire'};
  plans193[i]=p;
  p.rooms=d.rooms.map(([name,x,z,w,h,n,k,b],id)=>({name,x,z,w:w/2,h:h/2,n,k,b,id}));
  let a=p.rooms[0],[sx,sz]=ns193[d.stair];
  // t increases toward the foot of the stair. The return passage stays beside it.
  p.dx=sx;p.dz=sz;p.sx=a.x+2*sz;p.sz=a.z-2*sx;
  p.extent=6;
  p.sealX=p.rooms[p.seal].x;p.sealZ=p.rooms[p.seal].z;
  for(let f=p.bottom;f<=p.top;f++)p.levels[f]=planFloor193(p,f)
 }
}
function roomSide193(a,x,z,r=0){
 let u=Math.abs(a.x-x),v=Math.abs(a.z-z);
 return u<=a.w+r&&v<=a.h+r&&u+v<=a.w+a.h-a.k+r*1.4143
}
function corners193(a){
 let {x,z,w,h,k}=a;
 return [[x-w+k,z+h],[x+w-k,z+h],[x+w,z+h-k],[x+w,z-h+k],[x+w-k,z-h],[x-w+k,z-h],[x-w,z-h+k],[x-w,z+h-k]]
}
function planFloor193(p,f){
 let halls=p.rooms.filter(a=>f>=-a.b&&(f<a.n||!a.id&&f===p.top)),spans=[],walls=[],doors=[],props=[];
 let byId=id=>halls.find(h=>h.id===id);
 function portal(a,side,x,z,w){doors.push({id:a.id,side,x,z,w})}
 function connect(a,b,axis,lane,w=4){
  let ew=axis==='x',j=ew?1:0;
  if(b&&a[axis]>b[axis])[a,b]=[b,a];
  let low=a[axis]+(ew?a.w:a.h),high=b?b[axis]-(ew?b.w:b.h):25;
  if(high<low)throw Error('Overlapping link '+p.i+' '+a.name);
  let m=(low+high)/2,l=(high-low)/2;
  portal(a,j,ew?low:lane,ew?lane:low,w);
  if(b)portal(b,j+2,ew?high:lane,ew?lane:high,w);
  spans.push({id:-1,x:ew?m:lane,z:ew?lane:m,w:ew?l:w/2,h:ew?w/2:l,k:0,j,from:a.id,to:b?.id??-1})
 }
 if(!f)connect(byId(p.entry),null,'z',byId(p.entry).x,5);
 for(let [a,b,axis,lane,w] of p.links)if(byId(a)&&byId(b)&&f!==p.top)connect(byId(a),byId(b),axis,lane,w);
 for(let a of halls){
  let v=corners193(a);
  for(let l=0;l<8;l++){
   let [x,z]=v[l],[X,Z]=v[(l+1)%8],len=Math.hypot(X-x,Z-z);if(!len)continue;
   let dir=(X-x)/len,dz=(Z-z)/len,pos=0;
   function edge(t,u,door=false){
    if(u-t<.001)return;
    walls.push({x:x+dir*t,z:z+dz*t,X:x+dir*u,Z:z+dz*u,len:u-t,dir,dz,door,a,l})
   }
   for(let g of doors.filter(g=>g.id===a.id&&g.side*2===l).sort((r,s)=>dir*(r.x-s.x)+dz*(r.z-s.z))){
    let m=dir*(g.x-x)+dz*(g.z-z),t=Math.max(pos,m-g.w/2),u=Math.min(len,m+g.w/2);
    if(u<=t)throw Error('Missed doorway '+p.i+' '+a.name);
    edge(pos,t);edge(t,u,true);pos=u
   }
   edge(pos,len)
  }
  if(f===p.top||!a.id)continue;
  // Use wall bays away from the entrances. The middle of every hall stays open.
  let usable=walls.filter(e=>e.a===a&&!e.door&&e.len>=5&&!(e.l%2));
  if(!usable.length)usable=walls.filter(e=>e.a===a&&!e.door&&e.len>=4&&!(e.l%2));
  for(let e of usable.slice(0,3)){
   let x=(e.x+e.X)/2+e.dz*1.06,z=(e.z+e.Z)/2-e.dir*1.06;
   props.push({x,z,t:Math.atan2(-e.dz,e.dir),id:a.id,kind:props.filter(s=>s.id===a.id).length,span:e.len})
  }
 }
 return {f,halls,spans,walls,doors,props,areas:halls.concat(spans)}
}
function at193(p,x,z,r=0){return !!p&&Math.abs(x-p.cx)<=35+r&&Math.abs(z-p.cz)<=25+r}
function plan193(x=P.x,z=P.z,r=0){
 if(!ready192||!land9())return null;
 let p=plans193[city191(x,z)?4:region192(x,z)?.k.i];return at193(p,x,z,r)?p:null
}
function floorAt193(p,h=P.lift191||0){return clamp(Math.round(h/5),p.bottom,p.top)}
function stairCoord193(p,x,z){
 let u=x-p.sx,v=z-p.sz;return [u*p.dz-v*p.dx,u*p.dx+v*p.dz]
}
function lift193(p,x,z,h){
 let [u,v]=stairCoord193(p,x-p.cx,z-p.cz);
 if(Math.abs(u)<1.51&&Math.abs(v)<6)return flight191(v,h,6,-6,5,p.bottom,p.top);
 return 5*floorAt193(p,h)
}
function poolShapeM(p,x,z){
 if(z>=24)return false;
 if(p.i===7)return z<24&&Math.abs(x)<34;
 if(p.i===2)return Math.abs(x+4)<2.1&&z>0||Math.abs(z-5)<2&&x<20;
 if(p.i===8)return Math.abs(x+1)<2.6&&z>-3||x>11&&Math.abs(z-6)<2;
 if(p.i===1)return Math.abs(x)<12&&Math.abs(z+3)<11;
 return false
}

// Split at room and bridge bounds before filling courtyard pools. Keep
// the walking surface and the rendered footprint on the same rectangles.
function poolsM(p){
 if(p.poolsM)return p.poolsM;
 let list=[],xs=[-35,-12,-6.1,-3.6,-1.9,1.6,11,12,20,34,35,-34],
 zs=[-25,-14,-3,0,3,4,7,8,24];
 for(let a of p.levels[0].areas){
  xs.push(a.x-a.w,a.x+a.w);zs.push(a.z-a.h,a.z+a.h)
 }
 function intervals(A,lo,hi){
  let sorted=[...new Set(A)].filter(v=>v>=lo&&v<=hi).sort((a,b)=>a-b);
  return sorted.slice(1).map((v,j)=>[sorted[j],v])
 }
 for(let [x,X] of intervals(xs,-35,35))for(let [z,Z] of intervals(zs,-25,24)){
  let u=(x+X)/2,v=(z+Z)/2;
  if(poolShapeM(p,u,v)&&!p.levels[0].areas.some(a=>Math.abs(a.x-u)<a.w&&Math.abs(a.z-v)<a.h))list.push({x,X,z,Z})
 }
 return p.poolsM=list
}
function waterCourt193(p,x,z){
 return poolsM(p).some(a=>a.x<=x&&x<=a.X&&a.z<=z&&z<=a.Z)
}
function blockPlan193(p,X,Z,r,h=P.lift191||0){
 let x=X-p.cx,z=Z-p.cz,f=floorAt193(p,h),b=p.levels[f],a=b.areas.find(a=>roomSide193(a,x,z));
 if(!a&&(f||waterCourt193(p,x,z)))return true;
 if(a?.id===-1&&(a.to!==-1||z<24)&&((a.j?Math.abs(a.z-z):Math.abs(a.x-x))>(a.j?a.h:a.w)-r-.1))return true;
 let [u,v]=stairCoord193(p,x,z);
 if(Math.abs(v)<6&&Math.abs(Math.abs(u)-1.51)<r+.04)return true;
 for(let e of b.walls){
  if(e.door||x<Math.min(e.x,e.X)-r-.25||x>Math.max(e.x,e.X)+r+.25||z<Math.min(e.z,e.Z)-r-.25||z>Math.max(e.z,e.Z)+r+.25)continue;
  if(line191(e.x,e.z,e.X,e.Z,x,z)<r+.19)return true
 }
 if(a&&a.id>0)for(let s of b.props){
  if(s.id!==a.id)continue;
  let dx=x-s.x,dz=z-s.z;
  if(Math.abs(dx*Math.cos(s.t)-dz*Math.sin(s.t))<1.51+r&&Math.abs(dx*Math.sin(s.t)+dz*Math.cos(s.t))<.78+r)return true
 }
 return false
}
function label193(p,x=P.x,z=P.z){
 let f=floorAt193(p),b=p.levels[f],a=b.halls.find(a=>roomSide193(a,x-p.cx,z-p.cz));
 return (f<0?'B'+(-f):f?'L'+f:'G')+' · '+(!a?f<0?'Tunnel':f?'Bridge':p.garden:f===p.top?'Lookout':roomTitle193(p,a,f))
}
function roomTitle193(p,a,f){
 if(!f)return a.name;
 if(p.i===1&&f===-5&&a.id===1)return 'Magma forge';
 if(p.i===7&&f===-2&&a.id===3)return 'Smugglers’ gallery';
 if(p.i===5&&f===-2&&a.id===1)return 'Root vault';
 if(p.i===4&&f===1&&a.id===4)return 'Royal library';
 if(p.i===6&&f===-1&&a.id===4)return 'Wine cellar';
 if(f===1&&p.throne===a.id)return 'Royal bedchamber';
 if(!a.id)return f===p.top?'Lookout':a.name;
 if(f===p.bottom&&p.seal===a.id)return 'Seal vault';
 if(f<0)return ['Royal crypt','Armoury','Cold store','Gaol','Secret archive','Cistern'][(a.id-f+p.i)%6];
 return ['Bedchamber','Banquet hall','Council','Library','Family suite','Guest lodge','Observatory'][(p.i+a.id+f)%7]
}

