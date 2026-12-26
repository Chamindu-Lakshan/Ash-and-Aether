function restore193(x,z,h){
 let p=plan193(x,z);if(!p)return;
 h=Number.isFinite(h)?h:0;
 let f=floorAt193(p,h);
 if(blockPlan193(p,x,z,.32,h)||Math.abs(lift193(p,x,z,h)-h)>.29){
  let a=p.rooms[0];x=p.cx+a.x;z=p.cz+a.z;h=f*5
 }
 P.x=x;P.z=z;P.lift191=h
}
function atSeal193(p){
 return floorAt193(p)===p.bottom&&roomSide193(p.rooms[p.seal],P.x-p.cx,P.z-p.cz)
}
function courtLife193(a,p,rank,f,n){
 let royal=rank!=null,oldX=a.x,oldZ=a.z;
 if(royal)f=0;
 a.away=royal?!guest191():!at193(p,P.x,P.z,13)||f!==floorAt193(p);
 if(a.away)return;
 let time=P.time,shift=(time+(n%3)*.26)%24,night=shift<6||shift>=20;
 let rooms=p.levels[f].halls,slot=n%16,k=rooms.length;
 let o=royal?p.rooms[p.throne]:rooms[(slot+Math.floor(shift/6))%k];
 if(!royal&&(slot>=k*3||night&&slot%2||guest191()&&o.id===p.throne)){a.away=true;return}
 let t=(Math.floor(slot/k)-1)*2.25;
 let u=royal?(rank-1)*2.3:o.id?t:0,v=royal?Math.sin((time-15)*1.14)*1.64:o.id?Math.sin(shift*3+slot)*1.24:t;
 if(!o.id){u=p.dx*v-p.dz*.8;v=p.dz*v+p.dx*.8}
 if(royal){
  let seat=p.levels[0].props.find(s=>s.id===p.throne);
  let c=Math.cos(seat.t),s=Math.sin(seat.t),step=1.87+v;
  u=seat.x-o.x+c*(rank-1)*1.86-s*step;
  v=seat.z-o.z-s*(rank-1)*1.86-c*step
 }
 a.x=p.cx+o.x+u;a.z=p.cz+o.z+v;a.y15=p.y+f*5;
 a.task=royal?'Afternoon audience':night?'Night watch':f<0?'Checking the stores':shift<12?'Opening the court':shift<17?'Receiving guests':'Closing the galleries';
 a.line=royal?'Welcome to '+p.name+'. We receive visitors until a quarter to six.':roomTitle193(p,o,f)+' · '+a.task+'. '+(f<0?'The royal seal lies below '+p.rooms[p.seal].name+'.':p.note);
 let m=Math.hypot(a.x-oldX,a.z-oldZ);a.moving=m>.0001&&m<1.5;
 if(a.moving){a.dir=Math.atan2(a.x-oldX,a.z-oldZ);a.stride=(a.stride||0)+m*2}
 if(dist(P,a)<4)a.dir=bearing(a,P)
}
function floorInk193(g,p){
 let b=p.levels[at193(p,P.x,P.z)?floorAt193(p):0];
 if(!b.f){
  g.fillStyle=p.i===1?'#f87520':'#3098a9';
  for(let a of poolsM(p))g.fillRect(a.x,a.z,a.X-a.x,a.Z-a.z)
 }
 for(let a of b.areas){
  g.fillStyle=a.id<0?'#ebc285':a.id?'#b67755':'#dc9b51';
  g.beginPath();for(let [x,z] of corners193(a))g.lineTo(x,z);g.fill()
 }
 g.beginPath();g.moveTo(p.sx+p.dx*6,p.sz+p.dz*6);g.lineTo(p.sx-p.dx*6,p.sz-p.dz*6);g.lineWidth=2.5;g.strokeStyle='#ffdf7e';g.stroke()
}

function shell193(p,f){
 let water=f?'':poolsM(p).map(a=>'<rect x="'+a.x+'" y="'+a.z+'" width="'+(a.X-a.x)+'" height="'+(a.Z-a.z)+'" fill="'+(p.i===1?'#f87520':'#3098a9')+'"/>').join('');
 return water+p.levels[f].areas.map(a=>'<polygon fill="'+(a.id===0?'#905732':a.id<0?'#796348':'#335252')+'" points="'+corners193(a).join(' ')+'"/>').join('')
}
function floorKey193(f){return f<0?'B'+(-f):f?'L'+f:'G'}
function atlas193(p,f){
 let floor=p.levels[f],x=p.sx,z=p.sz;
 let out='<svg class="sheet191" style="width:100%;max-height:38vh" viewBox="-37 -26 74 54" role="img" aria-label="Floor '+floorKey193(f)+', north up"><rect x="-37" y="-26" width="74" height="54" fill="#10222c"/>'+shell193(p,f);
 for(let e of floor.walls)if(!e.door)out+='<path d="M'+e.x+' '+e.z+'L'+e.X+' '+e.Z+'" stroke="#d7c7a4" stroke-width=".48"/>';
 out+='<g transform="translate('+x+' '+z+') rotate('+(-90*p.stair)+')" fill="#ffd373"><rect x="-1.5" y="-6" width="3" height="12"/><path d="M0 4V-4M-1 -2L0 -4L1 -2" stroke="#613e1d" fill="none" stroke-width=".46"/></g>';
 let key=[];
 for(let a of floor.halls){
  out+='<text x="'+(a.id?a.x:x-4.1*p.dz)+'" y="'+((a.id?a.z:z+4.1*p.dx)+1.12)+'" text-anchor="middle" fill="#fff3dc" font-size="3.8">'+(a.id+1)+'</text>';
  key.push((a.id+1)+' · '+roomTitle193(p,a,f))
 }
 if(at193(p,P.x,P.z)&&floorAt193(p)===f)out+='<circle cx="'+(P.x-p.cx)+'" cy="'+(P.z-p.cz)+'" r="1" fill="#4dffe0" stroke="white" stroke-width=".24"/>';
 return out+'</svg><p>'+key.join(' &nbsp; / &nbsp; ')+'</p>'
}
function show193(i,f){$('folio193').innerHTML=folio193(plans193[i],f)}
function folio193(p,f){
 let out='<div class="bar9" style="flex-wrap:wrap">';
 for(let l=p.bottom;l<=p.top;l++)out+='<button class="'+(f===l?'primary':'')+'" onclick="show193('+p.i+','+l+')">'+floorKey193(l)+'</button>';
 return out+'</div>'+atlas193(p,f)
}
function guide193(p,f){
 return '<h3>'+p.title+'</h3><p>'+p.note+'</p><div id="folio193">'+folio193(p,f)+'</div><p>North is up. Follow the gold stair '+['north','west','south','east'][p.stair]+' to climb. Return beside the rail for the next flight.</p><p>'+p.garden+' · Audience in '+p.rooms[p.throne].name+' from 15:00 to 17:45. Find the seal beneath '+p.rooms[p.seal].name+' on '+floorKey193(p.bottom)+'.</p>'
}
