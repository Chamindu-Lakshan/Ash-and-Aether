// Routes are evaluated from the campaign clock, including after time skips,
// unloading and save recovery. Each stop uses the actual portal of its hall.
const dynasties19=[
 ['Alderhart','Osric','Freya','Ylva','Rune','Garda','Birch','Einar'],
 ['Deepanvil','Durinor','Hilda','Brand','Edda','Borin','Vala','Dag'],
 ['Asanagi','Isao','Kaede','Rei','Toma','Nami','Yori','Sachi'],
 ['Miraj','Zahir','Amina','Idris','Leila','Nasir','Nura','Tariq'],
 ['Valemont','Alaric','Leonora','Sabine','Edmund','Belen','Mabel','Cedric'],
 ['Luyin','Qiran','Yuelan','Jin','Xiu','Bo','Jiao','Wen'],
 ['Rosetti','Lucan','Viola','Isola','Aldo','Marco','Nina','Sandro'],
 ['Nacre','Dorian','Selene','Leander','Daphne','Niko','Maia','Orin'],
 ['Orchid','Arun','Malini','Tara','Ravi','Indra','Uma','Devan']
];
const daily19=[
 [[0,2,'Sleeping'],[7,2,'Family breakfast'],[9,3,'Council'],[12,0,'Open audience'],[14,3,'Reviewing petitions'],[16,5,'Garden walk'],[18,0,'State dinner'],[20,2,'Family time'],[22,3,'Private study'],[23.5,2,'Sleeping']],
 [[0,2,'Sleeping'],[7,2,'Family breakfast'],[9,5,'Inspecting the gardens'],[11,3,'Receiving envoys'],[13,0,'Open audience'],[16,3,'Treasury review'],[18,0,'State dinner'],[20,2,'Family time'],[23,2,'Sleeping']],
 [[0,2,'Sleeping'],[7,2,'Family breakfast'],[9,4,'Arms practice'],[11,1,'Inspecting the watch'],[13,3,'Lessons in law'],[16,5,'Garden walk'],[18,0,'State dinner'],[20,2,'Family time'],[22,2,'Sleeping']],
 [[0,1,'Sleeping'],[7,4,'Inspection'],[9,3,'Council'],[12,0,'Presenting petitions'],[15,5,'Meeting tenants'],[18,0,'State dinner'],[21,1,'Visiting quarters']],
 [[0,1,'Sleeping'],[6,4,'Taking inventory'],[8,3,'Keeping accounts'],[11,0,'Preparing audience'],[14,1,'Assigning shifts'],[17,0,'Supervising dinner'],[20,3,'Balancing accounts'],[22,1,'Sleeping']],
 [[0,1,'Sleeping'],[5,2,'Preparing rooms'],[7,2,'Serving breakfast'],[9,0,'Cleaning the hall'],[12,1,'Kitchen duty'],[15,2,'Changing linen'],[18,0,'Serving dinner'],[20,1,'Off duty'],[22,1,'Sleeping']],
 [[0,1,'Sleeping'],[6,5,'Pruning the beds'],[11,4,'Collecting tools'],[13,5,'Watering flowers'],[17,3,'Reporting harvest'],[19,1,'Off duty'],[22,1,'Sleeping']]
];
function courtStop19(p,index,i){
 if(index===5)return [i%2?-11:11,-3.22];
 const h=p.halls[index];
 // Chairs, beds and the dais all have a free approach from the door.
 const row=index===3?3.52:index===2?1.64:index===0?-.8:1.7;
 return [h.u+((i%3)-1)*(index===0?2.1:1.04),h.v+h.face*(row+(i>=3?.81:0))]
}
function courtRoute19(p,a,b,i){
 const src=courtStop19(p,a,i),dest=courtStop19(p,b,i),r=[src];
 if(a!==b){
  if(a!==5)r.push([p.halls[a].u,src[1]],[p.halls[a].u,-3.22]);
  if(b!==5)r.push([p.halls[b].u,-3.22],[p.halls[b].u,dest[1]]);
  r.push(dest)
 }
 return measure19(r)
}
function measure19(points){
 let length=0,segments=[];
 for(let i=1;i<points.length;i++){
  const [u,v]=points[i-1],[x,z]=points[i],l=Math.hypot(x-u,z-v);
  if(l>.01){segments.push({u,v,x,z,l,at:length,dir:Math.atan2(x-u,z-v)});length+=l}
 }
 return {length,segments,start:points[0]}
}
function follow19(route,d){
 const s=route.segments.find(s=>s.at+s.l>=d)||route.segments.at(-1);
 if(!s)return [...route.start,0];
 const f=clamp((d-s.at)/s.l,0,1);
 return [mix(s.u,s.x,f),mix(s.v,s.z,f),s.dir]
}
const patrol19=measure19([[-34.5,-27],[34.5,-27],[34.5,27],[-34.5,27],[-34.5,-27]]);
function roster19(p){
 if(p.roster)return p.roster;
 const [house,...names]=dynasties19[p.k.i],j=p.k.i;
 const jobs=['King','Queen',j%2?'Crown prince':'Crown princess',j%2?'Duchess':'Duke','Royal steward','Chamber attendant','Gardener'];
 const a=names.map((name,i)=>{
  const day=daily19[i].map(([hour,room,task],n)=>{
   const next=daily19[i][(n+1)%daily19[i].length];
   const route=courtRoute19(p,room,next[1],i);
   const until=next[0]||24;
   return {hour,room,task,route,until,leave:until-Math.min((until-hour)*.88,route.length/43),next:next[1]}
  });
  return {i,name:name+(i<3?' '+house:''),role:jobs[i],age:[53,49,24,42,47,31,39][i]+j%4,female:[false,true,j%2===0,j%2===1,j%3===0,true,false][i],day}
 });
 for(let i=0;i<4;i++)a.push({i:i+7,role:'Wall guard',name:['Peregrine','Sera','Cairn','Rill'][i]+' '+house,age:26+j+i,female:i%2===1});
 return p.roster=a
}
function order19(p,r,hour=P.time){
 if(!r.day){
  const d=(time9()*38+(r.i-7)*patrol19.length/4)%patrol19.length;
  const [u,v,dir]=follow19(patrol19,d);
  return {u,v,dir,task:hour<6||hour>=18?'Night patrol':'Day patrol',where:p.walk,moving:true}
 }
 const s=r.day.find(s=>hour<s.until)||r.day[0],moving=s.route.length>0&&hour>s.leave;
 const [u,v,dir]=follow19(s.route,moving?s.route.length*(hour-s.leave)/(s.until-s.leave):0);
 const hall=p.halls[moving?s.next:s.room];
 return {u,v,dir:moving?dir:hall?.face<0?PI:0,task:moving?'Walking to '+(hall?.name||p.court):s.task,where:hall?.name||p.court,moving}
}
function courtMind19(a,dt){
 const p=precincts182[a.civil/2],r=p.roster[a.rank19],q=order19(p,r);
 a.y15=courtLift19(p)+(a.watch18?wallY19:0);a.x=p.x+q.u;a.z=p.z+q.v;a.dir=q.dir;a.task=q.task;a.moving=q.moving;
 if(q.moving)a.stride=(a.stride||0)+dt*6.7;
 a.line=q.moving?'My rounds take me through '+q.where+'.':[
 'You have my ear. What news from the roads of '+p.k.name+'?',
 'The court hears of victories. I would rather hear how the villages fare.',
 'I hope to learn every street of '+p.k.city+' before I inherit this crown.',
 'A season of peace is worth more than a cartload of silver.',
 'Council convenes at nine. The king takes petitions at noon.',
 'We light the lamps before the royal dinner at six.',
 'I raised these flowers from seeds gathered outside '+p.k.village+'.'
 ][a.rank19];
 if(a.watch18)a.line='Take the short outer flight to each lookout. Both courtyard stairs are on the north half of the walls.'
}
function spawnCourt19(p,key){
 for(const r of roster19(p)){
  const watch=r.i>=7;
  addActor({id:'court19-'+p.k.i+'-'+r.i,kind:'npc',role:r.role,name:r.name,age:r.age,chunk:key,civil:p.k.i*2,court19:true,rank19:r.i,
   watch18:watch?1:0,y15:watch?wallY19:0,x:p.x+r.i,z:p.z,color:r.i===0?p.k.roof:r.i===1?0x973659:r.i===2?0x356998:r.i===3?0x77518a:r.i===5?0x6a787c:p.k.beam});
  const a=actors.at(-1);if(!a?.court19||a.rank19!==r.i)continue;
  a.woman10=r.female;
  const faces=subjects.map((_,i)=>i).filter(i=>i>=4&&!!feminine10(i)===r.female);
  a.face10=faces[(p.k.i*13+r.i*7)%faces.length];a.cut10=r.female?1:0;
  courtMind19(a,0)
 }
}
const diadem19=meshFrom(b=>{
 b.mat=5;
 for(let j=0;j<16;j++){
  const u=j*TAU/16,x=.139*Math.sin(u),z=.145*Math.cos(u);
  b.cone(x,.305,z,.032,.031,.039,gold,7);
  if(j%2===0)b.cone(x,.34,z,.028,.002,j%4?.051:.083,gold,6)
 }
 oval8(b,0,.333,.173,.018,.026,.009,hex(0x24bba7))
});
function audience19(p){
 const a=nearby13().find(a=>a.court19&&dist(P,a)<2.65&&(P.walk19||clearLine(a,P)));
 if(a)return {x:a.x,z:a.z,name:a.name,label:a.task==='Sleeping'?'Resting · '+a.name:'Speak to '+a.name,action9:()=>a.task==='Sleeping'?notify('Return after sunrise.'):talk13(a)}
}
function courtLift19(p){return [2.2,4.4,3.6,1.7,3.1,2.7,2.1,1.4,3.7][p.k.i]}
function terrace19(city,x,z){
 if(city.v||z-city.z<39)return 0;
 const p=precincts182[city.k.i],u=Math.abs(p.x-x),v=z-p.z;
 const run=9-4.5*smooth(clamp((u-7)/7,0,1));
 return courtLift19(p)*smooth(clamp((47-u)/5,0,1))*smooth(clamp((v+35+run)/run,0,1))*smooth(clamp((38-v)/4,0,1))
}
function overview19(p){
 const here=h=>Math.abs(P.x-h.x)<h.w&&Math.abs(P.z-h.z)<h.l;
 const rect=(x,y,w,h,col)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx=".4" fill="'+col+'"/>';
 let plan='<svg class="draft19" role="img" aria-label="Castle plan with the drawbridge at the top" viewBox="-44 -40 88 76">';
 plan+=banksM(p).map(poly=>'<polygon fill="#33768a" points="'+poly.map(([x,z])=>[x-p.x,z-p.z]).join(' ')+'"/>').join('')+rect(-36,-28,72,56,'#c4b59a')+rect(-32.7,-25.3,65.4,50.6,'#355f4f')+rect(-2.65,-37,5.3,53,'#e6c386')+rect(-31.5,-4.3,63,2.2,'#c7ab75');
 for(let s of [-1,1]){
  for(let t of [-1,1]){
   plan+=rect(s*35.3-4,t*27-3.3,8,6.6,'#776653')+rect(s*38.2-1.3,t*19.5-4.5,2.6,9,'#ecb767');
   plan+='<circle cx="'+34.5*s+'" cy="'+27*t+'" r="1.6" fill="#eac787"/>';
  }
  plan+=rect(s*31.55-1.2,-20,2.4,14,'#ffbb5f');
  for(let z=-19;z<=-6;z+=1.4)plan+=rect(s*31.55-1.2,z,2.4,.3,'#473728')
 }
 for(const h of p.halls){
  plan+=rect(h.u-h.w,h.v-h.l,h.w*2,h.l*2,here(h)?'#f8c662':'#eee1c1');
  plan+=rect(h.u-1.4,h.v+h.face*h.l-.7,2.8,1.4,'#784d34');
  plan+='<text x="'+h.u+'" y="'+(h.v+1.6)+'" font-size="5" fill="#342415" text-anchor="middle">'+(h.i+1)+'</text>'
 }
 for(let r of roster19(p)){
  const q=order19(p,r);plan+='<circle cx="'+q.u+'" cy="'+q.v+'" r=".87" fill="'+(r.day?'#a63c3c':'#233a58')+'"/>'
 }
 if(p===palaceAt182())plan+='<circle cx="'+(P.x-p.x)+'" cy="'+(P.z-p.z)+'" r="1.35" fill="#53ffde" stroke="#19373f" stroke-width=".4"/>';
 return plan+'</svg>'
}
function palaceGuide19(i){
 const p=precincts182[i],here=palaceAt182()===p;
 return '<div class="intro182"><small>'+p.k.city+' · '+p.k.name+'</small><h3>'+p.name+'</h3><p>'+p.court+' · '+p.description+'</p></div>'+
 '<div class="route19"><div>'+overview19(p)+'<small>North ↑ &nbsp; • &nbsp; Gold stairs &nbsp; • &nbsp; Blue watch &nbsp; • &nbsp; Red household</small></div><div>'+
 p.halls.map((h,j)=>'<button onclick="markCourt19('+i+','+j+')">'+(1+j)+' &nbsp; '+h.name+'</button>').join('')+
 '<button onclick="markCourt19('+i+',5)">North bridge</button><button onclick="markCourt19('+i+',6)">West stairs</button><button onclick="markCourt19('+i+',7)">East stairs</button></div></div>'+
 '<p>Enter from the north. Turn at the crosspath just before the fountains. Climb either set of steps facing north and turn out onto the wall. Outer flights lead to the four lookouts.</p>'+
 (here?'<button class="primary" onclick="palaceTour182()">View castle from above</button>':'')+
 '<h3>House '+dynasties19[i][0]+' · '+String(Math.floor(P.time)).padStart(2,'0')+':'+String(Math.floor(P.time%1*60)).padStart(2,'0')+'</h3>'+
 roster19(p).map(r=>{
  const a=order19(p,r);
  return '<details class="fold182"><summary>'+r.name+' · '+r.role+' · '+a.task+'</summary><p>'+a.where+' · '+r.age+' years</p>'+
   (r.day?r.day.map(s=>'<div class="shift19"><span>'+String(Math.floor(s.hour)).padStart(2,'0')+':'+String(Math.round((s.hour%1)*60)).padStart(2,'0')+'</span><span>'+s.task+'</span><span>'+(p.halls[s.room]?.name||p.court)+'</span></div>').join(''):'<p>Day watch from 06:00. Night watch from 18:00. Follow the wall walk past the four corner towers.</p>')+
   '<button onclick="markCourt19('+i+','+(8+r.i)+')">Mark current position</button></details>'
 }).join('')
}
function markCourt19(i,n){
 const p=precincts182[i],h=p.halls[n],r=roster19(p)[n-8],a=r&&order19(p,r);
 guide10(h?{name:h.name,x:h.x,z:h.z+h.face*(h.l+1.6)}:r?{name:r.name+' · '+r.role,x:p.x+a.u,z:p.z+a.v}:n===5?{name:p.name,x:p.x,z:p.z-37}:{name:p.walk+' stairs',x:p.x+(n===6?-31.55:31.55),z:p.z-4})
}
// The landmarks sit on the foundations of the two garden beds in front of the
// throne wing. The crosspath remains open between them and the outer halls.
function landmarkCourt19(b,p,box,cone,crown){
 const {k,x,z}=p,beam=hex(k.beam),roof=hex(k.roof),trim=hex(k.trim),stone=hex(k.wall);
 for(let s of [-1,1]){
  const u=13.35*s;
  if(k.i===0){
   for(let i=0;i<11;i++){
    box(u,.65+2.45,20+(i-5)*.52,.61,5.1,.48,beam,3);
    cone(u,5.64,20+(i-5)*.52,.34,.012,.86,beam,3,8)
   }
   box(u,3.14,20,.81,.27,5.89,trim,5)
  }else if(k.i===1){
   for(let j=0;j<8;j++)box(u,.8+j*1.4,19,4.4-j*.32,1.44,5.9-j*.42,j%2?stone:col(stone,.77));
   for(let j=0;j<3;j++)box(u,2+j*2.8,15.96+j*.41,.69,1.32,.15,hex(0xf89039),6);
   cone(u,11.19,19,1.55,.11,4.77,trim,5,4)
  }else if(k.i===2){
   for(let v of [6,13,20]){
    box(u,3.38,v,.45,6.76,.45,roof,3);box(u,6.72,v,1.5,.38,.71,beam,3);
    for(let side of [-1,1])lantern(b,x+u+.57*side,6.1,z+v,.9)
   }
   box(u,6.86,13,2,.26,16.76,roof,3)
  }else if(k.i===3){
   for(let j=0;j<3;j++){
    let r=2.15-.45*j;
    cone(u,1+j*4.5,20,r,r-.23,4.6,stone);
    cone(u,5.5+j*4.5,20,r+.38,r+.38,.39,trim,5);
    for(let d of [-1,1])box(u,3.51+j*4.5,20+d*(r-.11),.58,2.35,.18,beam,3)
   }
   crown(u,14.68,20,1.44)
  }else if(k.i===4){
   cone(u,.53,20,2.12,1.67,10,stone);
   for(let j of [1,5.86,10.26])cone(u,j,20,2.16,2.12,.38,trim,5);
   crown(u,10.64,20,2.38);
   banner(b,x+u,9.6,z+17.85,roof,1.65)
  }else if(k.i===5){
   const gem=hex(0x6edac8);
   for(let j=0;j<5;j++){
    const a=u+1.24*Math.sin(TAU*j/5),w=19+1.35*Math.cos(TAU*j/5),h=5+1.6*j;
    cone(a,.53,w,.84,.53,h,col(gem,1-j*.09),5,6);cone(a,h+.53,w,.53,.01,2,gem,6,6)
   }
  }else if(k.i===6){
   for(let j=0;j<4;j++){
    cone(u,0,5+5*j,.39,.37,5.71,stone,4,12);
    cone(u,5.52,5+5*j,.66,.67,.31,trim,5,12)
   }
   box(u,5.97,12.5,2.76,.49,17,stone);box(u,6.3,12.5,3.1,.25,17.5,roof,3)
  }else if(k.i===7){
   for(let j=0;j<8;j++)cone(u,.42+j*1.34,20,2.02-.1*j,1.92-.1*j,1.34,j%2?stone:roof);
   cone(u,11,20,1.95,1.97,.52,trim,5);
   cone(u,11.52,20,1.1,1.1,2.61,hex(0xffcd79),6);
   for(let a=0;a<6;a++)cone(u+1.12*Math.sin(TAU*a/6),11.48,20+1.12*Math.cos(TAU*a/6),.085,.085,2.71,beam,3,6);
   crown(u,14.2,20,1.47)
  }else{
   for(let j=0;j<6;j++){
    box(u,.85+j*1.14,19,4.5-j*.42,1.14,6-j*.57,stone);
    for(let t=0;t<5;t++)plant17(b,x+u-1.75+j*.16+t*(.85-.08*j),1.45+j*1.14,z+16.15+j*.29,1,.93,t,provinces17[8][1])
   }
   crown(u,7.1,19,1.46)
  }
 }
}
