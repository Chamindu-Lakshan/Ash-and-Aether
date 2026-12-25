function resident192(q,key,p,role,n){
 let i=q.k.i,king=p.royal!=null,r=king?roster19(precincts182[i])[p.royal]:null;
 let id=king?'court19-'+i+'-'+p.royal:'new-'+q.id+'-'+n;if(buddy?.id===id)return;
 let j=n+37*i+(+q.id||0)*7;
 let name=first191[j%32]+' '+houses191[Math.floor(j/32)%houses191.length];
 let d={q,p,n};
 addActor({id,chunk:key,kind:'npc',civil:i*2,x:p.x,z:p.z,name:r?.name||name,role:r?.role||p.label||role,age:r?.age||21+(j*17)%49,agent192:d,color:[q.k.roof,q.k.beam,0x6d5450,0x374e53,0x69588a,0xa2554b][j%6]});
 let a=actors.at(-1);
 if(r){
  a.woman10=r.female;a.face10=subjects.map((_,i)=>i).filter(i=>i>=4&&!!feminine10(i)===r.female)[r.i+8];a.cut10=r.female?1:0
 }
 mind192(a,0)
}
function spawnRoyal192(q,key){
 for(let i=0;i<3;i++)resident192(q,key,{x:q.cx,z:q.cz-13,royal:i},'Royal',1200+i);
 for(let f=q.bottom;f<q.top;f++)for(let i=0;i<16;i++){
  let title=f<0?['Excavator','Vault keeper','Treasurer','Palace cook'][Math.max(0,f+4)]:['Herald','Councillor','Musician','Scholar','Attendant','Chamberlain','Astronomer','Captain'][f];
  resident192(q,key,{x:q.cx+(i<8?-1:1)*(i%8<4?13:27),z:q.cz+[-15.5,-6.5,6.5,15.5][i%4],floor:f},title,1500+f*16+i)
 }
}
function mind192(a,dt){
 let {q,p,n}=a.agent192,time=P.time,T=(time+n%3*.28)%24,x=a.x,z=a.z,h=0;
 a.away=false;
 if(p.royal!=null){
  a.away=!guest191();if(a.away)return;
  a.x=q.cx-1+p.royal*1.88;a.z=q.cz-13+Math.min(8,(time-15)*14,(17.75-time)*14);
  a.task='Afternoon audience';a.line='Welcome to '+q.palace+'. Our morning court still meets in the old city.'
 }else if(p.patrol){
  let w=p.patrol,t=.5+.31*Math.sin(time*108/w.len+w.i);
  a.x=q.cx+mix(w.u,w.U,t);a.z=q.cz+mix(w.z,w.Z,t);h=w.h;
  a.task='Wall patrol';a.line='Take the stair west of the gate. Walk south through each tower to reach the lookout.'
 }else if(p.floor!=null){
  a.away=!inSeat192(q,P.x,P.z,13)||p.floor!==Math.round(P.lift191/5);if(a.away)return;
  let shift=T>=7&&T<19;
  a.x=p.x+(shift?.78*Math.sin(time*6+n):.44);a.z=p.z;h=p.floor*5;
  a.task=shift?'On duty':p.floor<0?'Night watch':'Off duty';
  a.line='This is the '+q.floorNames[p.floor-q.bottom]+'. Go north up the gallery stairs. The return aisle runs alongside.'
 }else if(p.label){
  let t=(T+(/Inn/.test(p.label)?19:0))%24;
  let L=clamp(Math.min(t-7,20-t)*3,0,1);
  let spot=from191(p,L===1?Math.sin(t*7+n)*p.w*.35:0,mix(-.85,p.d/2+2.8,L));
  a.x=spot.x;a.z=spot.z;a.task=L?'Working':t<5?'Sleeping':'At home';
  a.line=L?'Visit the '+p.label+' here in '+q.name+'. Step through the door to use the local services.':'We open in the morning. Try an inn for the night.'
 }else if(q.industry){
  let night=T<6||T>20,move=q.roaming&&!night?Math.sin((T-6)*PI/14)*10:0;
  a.x=p.x+move;a.z=p.z+Math.sin(T*4)*.66;
  a.task=night?(n?'Sleeping':'Night watch'):q.roaming?'On the trail':'Working';
  a.line=q.name+' is known for its '+q.industry.toLowerCase()+'. Follow the roads back to '+q.k.city+'.'
 }else{
  a.task='Guarding the bridge';a.line='The royal family receives visitors in the throne gallery from 15:00 to 17:45.'
 }
 a.y15=height(a.x,a.z)+h;
 let m=Math.hypot(a.x-x,a.z-z);a.moving=m>.0001&&m<1.5;
 if(a.moving){a.dir=Math.atan2(a.x-x,a.z-z);a.stride=(a.stride||0)+m*2}
 else if(dist(P,a)<4)a.dir=bearing(a,P)
}
