// Local work, deliveries and dispatches. Keep actor slots stable when a chunk streams out.
const fieldNames17=['Maren','Sol','Kaia','Finn','Yuri','Nell','Silva','Elio','Asha','Noel','Rue','Rowen','Sera','Eli','Tavi','Kiri','Aven','Mei','Juno','Vale','Ira','Lio','Dara','Seren','Kim','Remy','Oren','Bao','Ari','Lynn'];
const fieldJobs17=['Grower','Seed keeper','Market porter','Cook','Island steward'];
function staff17(f,key){
 for(let j=0;j<(f.hamlet?5:3);j++){
  let x=f.x+(j===0?-2:j===1?2:j===2?0:j===3?-5:5),z=f.z+(j===2?-9:j>2?11:2);
  let label=fieldNames17[(f.id*7+j*13)%30]+' '+['Reed','Dell','River','Gale','Cairn','Brook','Lark','Brookfield','Song','Shore','Hill'][(f.id+j*7)%11];
  addActor({kind:'npc',id:'harvest'+f.id+'-'+j,field17:f.id,post17:j,age:23+(f.id*13+j*7)%46,x,z,name:label,chunk:key,role:fieldJobs17[j],
   line:'Welcome to '+f.name+'. We grow '+stuff9[crops17[f.crop][2]][0].toLowerCase()+' here.',color:[realms9[f.i].roof,0x667955,0x95503c,0x42757a,0x865475][j]})
 }
}
function workPlan17(a,f,d){
 let j=a.post17,t=P.time,k=f.i,product=crops17[f.crop][2],job=crops17[f.crop][3];
 let post=(x,z,task,pose=0,line='')=>({x:f.x+x,z:f.z+z,task,pose,line});
 let threat=actors.find(q=>q.kind==='enemy'&&!q.dead&&!q.away&&dist(q,a)<11);
 let rest=post(-8+j,-14,'Sheltering under the eaves',0,'Come under the roof until it clears.');
 if(threat){a.alarm17=worldTime+5;for(let n of actors)if(n.field17===f.id&&n!==a)n.alarm17=worldTime+5}
 if(a.alarm17>worldTime)return {...rest,task:'Seeking safety',line:'Stay clear of the fields. Something is hunting out there.'};
 if(d<2.15)return post(a.x-f.x,a.z-f.z,'Greeting you',3,P.life.cool['help17-'+f.id]>time9()?'Your delivery is already on its way. Thank you.':'We need two portions of '+stuff9[product][0].toLowerCase()+'. Bring them to our packing stand on the north side.');
 if(t<5.65||t>=20.5)return post(-8.8+j*.91,-14,'Off duty',0,'We open the stand after sunrise.');
 if(skyState8().rain&&f.crop!=='rice')return rest;
 if(t>=11.8&&t<13.1||t>=18.5){
  let turn=TAU*j/(f.hamlet?5:3);
  return post(-7+Math.cos(turn)*1.36,-14+Math.sin(turn)*1.36,'Sharing a meal',3,'We eat together here. Look for '+provinces17[k][0].toLowerCase()+' along the path.')
 }
 if(j===3)return post(-8,13.12,'Preparing the catch',1,'Bring rice and herbs to the Hearth Kitchen for a pilaf.');
 if(j===4)return post(5,14,'Welcoming visitors',3,'The signal post by the landing calls the return ferry.');
 if(j===2){
  let id='cart17-'+f.id,loaded=a.load17;
  if(loaded)return post(5.2,-11.43,'Taking produce to the stand',2,'A full basket sells quickly in '+realms9[k].city+'.');
  if(P.life.cool[id]>time9())return post(8,-11.4,'Sorting orders',1,'Our first shipment has already left.');
  return post(1,7,stock11(k,product)<10?'Filling a shortage':'Collecting the harvest',0)
 }
 let slot=Math.floor(t*2+f.id*.37)%2,bed=f.beds[slot*2+j];
 if(P.life.cool[bed.id]>time9())bed=f.beds[(1-slot)*2+j];
 if(P.life.cool[bed.id]>time9()||winter17(k))return post(-7+j*1.28,-13.7,'Sorting seeds',1,'We save seed for the next planting.');
 return post((j?1:-1)*2.32,bed.z-f.z,job,1,'Pick from the rows on either side of the lane. The cut beds will recover tomorrow.')
}
function mind17(a,dt,d){
 let f=estates17[a.field17];
 if(!a.goal17||worldTime>=a.next17||a.hour17!==Math.floor(P.time*2)||d<2.15&&a.task!=='Greeting you'){
  a.goal17=workPlan17(a,f,d);a.next17=worldTime+.49+a.phase*.08;a.hour17=Math.floor(P.time*2);
 }
 let q=a.goal17;a.task=q.task;a.line=q.line||'We send the day’s harvest to '+realms9[f.i].city+'.';
 let far=dist(a,q)>.5;
 if(far)walk(a,q.x,q.z,a.task==='Seeking safety'?4.1:a.load17?1.16:1.61,dt);
 else{
  let dir=a.task==='Sharing a meal'?bearing(a,{x:f.x-7,z:f.z-14}):a.task==='Greeting you'?bearing(a,P):q.pose===1?(a.post17?1.57:-1.57):0;
  a.dir+=angleDiff(dir,a.dir)*(1-Math.exp(-5*dt));
  if(a.post17===2){
   let id='cart17-'+f.id;
   if(q.z===f.z+7&&!a.load17&&!(P.life.cool[id]>time9())){a.load17=true;a.next17=0}
   else if(a.load17&&q.pose===2){
    if(!(P.life.cool[id]>time9())){stockChange11(f.i,crops17[f.crop][2],2);P.life.cool[id]=24*P.day}
    a.load17=false;a.next17=0
   }
  }
 }
 let pose=a.load17?2:far?0:q.pose;
 for(let j=1;j<=3;j++){let key='gesture17_'+j;a[key]=mix(a[key]||0,+(pose===j),1-Math.exp(-7*dt))}
}
function ready17(f,bed){return !winter17(f.i)&&!(P.life.cool[bed.id]>time9())}
function reap17(f,bed){
 if(!land9()||riding10()||work10||swing||casting||P.room||!ready17(f,bed)||dist(P,bed)>7.7)return;
 let rank=rankTool10('Farming'),item=crops17[f.crop][2];
 if(mass11()+1.5>capacity11())return notify('Make space in your pack.');
 guard=false;playerYaw=bearing(P,bed);velX=velZ=0;
 work10={a:{j:f.crop==='rice'||f.crop==='wheat'?5:2,x:bed.x,z:bed.z,field:f.id},rank,age:0,duration:1.72-rank*.31,done12(){
  if(!land9()||dist(P,bed)>7.7||!ready17(f,bed))return;
  let count=2+rank+(level9('Farming')>=3?1:0);
  give9(item,count);train9('Farming',2);P.life.cool[bed.id]=24*P.day;
  sound('level');notify(stuff9[item][0]+' +'+count+' · Bed '+(bed.j+1)+' picked');save(true)
 }}
}
function order17(f){
 let id='help17-'+f.id,k=crops17[f.crop][2];
 if(!land9()||P.room||riding10()||Math.hypot(P.x-f.x-7,P.z-f.z+11.4)>3.7||P.life.cool[id]>time9()||qty9(k)<2||P.time<6||P.time>=19)return;
 let coins=stuff9[k][1]*2+8;give9(k,-2);P.gold+=coins;P.life.cool[id]=24*P.day;
 stockChange11(f.i,k,2);rep11(f.i,1);train9('Commerce',1);
 for(let a of actors)if(a.field17===f.id){a.next17=0;remember(a,'you helped us fill the order from '+realms9[f.i].city+'.')}
 sound('level');save(true);notify('Order delivered · '+coins+' gold · Reputation +1')
}
function fieldPrompt17(){
 if(!land9()||P.room||riding10()||arena||work10)return;
 let f=estate17(P.x,P.z,1);if(!f)return;
 let x=P.x-f.x,z=P.z-f.z,k=crops17[f.crop][2],item=stuff9[k][0];
 function prompt(x,z,label,action9){return {x,z,label,name:label,action9}}
 if(Math.hypot(x-7,z+11.4)<3.5){
  let message=P.time<6||P.time>=19?'Stand opens from 06:00 to 19:00':P.life.cool['help17-'+f.id]>time9()?'Order filled today':qty9(k)<2?'Needed here · 2 '+item:'Deliver 2 '+item+' · '+(stuff9[k][1]*2+8)+' gold';
  return prompt(f.x+7,f.z-11.4,message,()=>message.startsWith('Deliver')?order17(f):notify(message))
 }
 if(Math.abs(x)<2.24&&z>9.8&&z<15.4)return prompt(f.x,f.z+11.6,'Scenic view · '+f.name,()=>tour17(f));
 let bed=f.beds.find(q=>Math.abs(P.x-q.x)<5.66&&Math.abs(P.z-q.z)<4.49);
 if(bed&&ready17(f,bed))return prompt(bed.x,bed.z,'Gather '+item+' · Bed '+(bed.j+1),()=>reap17(f,bed))
}
