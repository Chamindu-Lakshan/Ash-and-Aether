const first191=['Briar','Honor','River','Winter','Aster','Blaise','Calla','Ceri','Hollis','Emery','Grey','Arden','Florian','Juniper','Morgan','Avery','Alexis','Ash','Robin','Sage','Fern','Joss','Linden','Gale','Dara','Rue','Indigo','Ren','Eden','Rowen','Remi','Marin'];
const houses191='Mallow Finch Wren Bayne Verne Fell Linden Corbel Mercer Cross Quill Vale Stone Gable Holt Riverstone Valehart Thorne Goodwin Rosehill Green Marsh Bright Lark Solari Crane Clay Heath'.split(' ');
function guest191(){return P.time>=15&&P.time<17.75}
function citizen191(key,x,z,num,role,data){
 let id=data.king?'court19-4-'+data.index:'east-'+num;
 if(buddy?.id===id)return;
 let name=first191[num%32]+' '+houses191[Math.floor(num/32)%houses191.length],age=20+num*19%52;
 let r=data.king?roster19(precincts182[4])[data.index]:null;
 addActor({id,chunk:key,kind:'npc',civil:8,x,z,name:r?.name||name,role:r?.role||role,age:r?.age||age,bank191:data,
 color:[0x594573,0x2d5467,0x467c70,0x963d42,0x85513a,0x875c72][num%6]});
 let a=actors.at(-1);
 if(r){
  a.woman10=r.female;a.face10=subjects.map((_,i)=>i).filter(i=>i>=4&&!!feminine10(i)===r.female)[r.i+8];a.cut10=r.female?1:0
 }
 mind191(a,0)
}
function spawnBank191(b,key){
 for(let a of lots191)if(b.owns(a.x,a.z)){
  let role=({Residence:'Householder',Townhouse:'Merchant',Inn:'Innkeeper','Sun basilica':'Cleric',Smithy:'Smith','Grand library':'Archivist','Royal stables':'Groom'})[a.label]||a.label;
  citizen191(key,a.x,a.z,a.i,role,{home:a})
 }
 for(let [i,p] of walls191.entries())if(b.owns(p.u+480,p.z))citizen191(key,p.u+480,p.z,700+i,'Rampart guard',{wall:p});
 for(let [j,ring] of rings191.entries())for(let s of [-1,1]){
  let x=480+s*3.33,z=ring[0][1]+2.61;
  if(b.owns(x,z))citizen191(key,x,z,724+j*2+s,'Gate sentinel',{gate:true})
 }
 if(b.owns(480,-328)){
  for(let i=0;i<3;i++)citizen191(key,480,-342,740+i,'',{king:true,index:i});
  for(let f=-4;f<7;f++)for(let i=0;i<16;i++){
   let role=['Excavator','Crypt keeper','Royal warden','Palace cook','Herald','Councillor','Musician','Guest','Attendant','Chamberlain','Astronomer'][f+4];
   citizen191(key,480+(i<8?-1:1)*(i%8<4?13:27),-328+[-15.5,-6.5,6.5,15.5][i%4],800+16*(f+4)+i,role,{floor:f,index:i})
  }
 }
}
function mind191(a,dt){
 let d=a.bank191,oldX=a.x,oldZ=a.z,time=P.time;
 a.away=false;a.task='Standing watch';
 if(d.king){
  a.away=!guest191();if(a.away)return;
  a.x=479+d.index*1.88;a.z=-341+Math.min(8,(time-15)*14,(17.75-time)*14);
  a.task='Afternoon audience';a.line='The Old Court hears petitions at noon. We receive visitors here each afternoon.'
 }else if(d.wall){
  let w=d.wall,t=.5+.29*Math.sin(time*37/w.len*2.9+w.i);
  a.x=480+mix(w.u,w.U,t);a.z=mix(w.z,w.Z,t);
  a.task='Patrolling the wall';a.line='Climb the stair immediately west of each gate. Tower flights rise towards the south.'
 }else if(d.floor!=null){
  a.away=!city191()||!inKeep191(P.x,P.z,22)||Math.abs(d.floor-floor191())>0;
  if(a.away)return;
  let shift=(time+(d.index%3)*.52)%24;
  let walk=shift>=7&&shift<20;
  a.task=walk?'On duty':d.floor===-2?'Night watch':'Off duty';
  a.x=a.homeX+(walk?Math.sin(shift*5+a.homeZ)*.92:.71);a.z=a.homeZ;
  a.line='I work in '+floorTitles191[d.floor+4]+'. The stair in the main gallery climbs north. Come back along its west side.'
 }else if(d.home){
  let o=d.home,late=/inn/i.test(o.label),t=(time+(late?19:0))%24;
  let open=t>=7&&t<20;
  let L=open?clamp(Math.min(t-7,20-t)*4,0,1):0;
  let p=from191(o,L===1?Math.sin(time*8+o.i)*o.w*.37:0,mix(-.92,o.d/2+3.33,L));
  a.x=p.x;a.z=p.z;a.task=open?'Working':t<5?'Sleeping':'At home';
  a.line=open?'The avenue leads north to Lionspire. You can cross the Jade at any of the three bridges.':'The shops are quiet. My neighbours gather in Festival Square.'
 }else a.line='Keep to the centre of the bridge. The royal family holds audience here from three until a quarter to six.';
 a.y15=height(a.x,a.z)+(d.wall?d.wall.h:d.floor?d.floor*5:0);
 let m=Math.hypot(a.x-oldX,a.z-oldZ);
 a.moving=m>.0001&&m<1.5;
 if(a.moving){a.dir=Math.atan2(a.x-oldX,a.z-oldZ);a.stride=(a.stride||0)+m*2}
 else if(dist(P,a)<4)a.dir=bearing(a,P)
}
