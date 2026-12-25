// Architectural mesh construction. Geometry and collision consume the same portals.
function slab193(b,a,y,m,c){
 let pts=corners193(a);b.mat=m;
 for(let j=0;j<8;j++){
  let [x,z]=pts[j],[X,Z]=pts[(j+1)%8];
  if(x===X&&z===Z)continue;
  b.tri([a.x,y,a.z],[x,y,z],[X,y,Z],c,[0,1,0]);
  b.tri([a.x,y-.17,a.z],[X,y-.17,Z],[x,y-.17,z],col(c,.69),[0,-1,0]);
  b.quad([x,y,z],[X,y,Z],[X,y-.17,Z],[x,y-.17,z],col(c,.8))
 }
}
function skin193(b,p,e,f){
 let [wall,roof,wood,trim]=pigments192[p.i],style=style193[p.i],s=b.a.length,L=e.len,i=p.i;
 let m=medium193(f<0?style[3]:style[0]),face=f<0?col(base191,.83):wall;
 const box=(mat,c,x,y,z,w,h,d)=>box9(b,mat,c,x,y,z,w,h,d);
 if(f===p.top){
  box(m,face,0,.48,0,L+.06,.96,.38);
  box(5,trim,0,1,0,L+.18,.12,.57)
 }else if(e.door){
  box(m,face,0,4.48,0,L+.13,1.04,.48);
  for(let t of [-1,1])box(3,wood,t*(L*.5-.08),2.02,0,.17,4.04,.64);
  if(i===2||i===5||!i){
   box(3,wood,0,3.73,.17,L+.61,.36,.87);
   if(i===2)for(let a of [-1,1])lantern(b,a*L*.42,3.35,.7,.96)
  }else arch9(b,0,2.93,.2,L*.49,1.06,trim,.24);
  box(5,trim,0,3.99,-.29,L,.17,.21)
 }else{
  let n=f<0||L<3?0:Math.max(1,Math.floor(L/(i===1?6:4.1)));
  if(!n)box(m,face,0,2.47,0,L+.09,5.04,.39);
  else{
   let pitch=L/n,w=Math.min(pitch-.69,i===2||i===6?2.33:i===1?.55:1.19);
   box(m,face,0,.61,0,L+.08,1.27,.4);
   box(m,face,0,4.28,0,L+.08,1.5,.4);
   for(let j=0;j<n;j++){
    let x=-L/2+pitch*(j+.5);
    for(let a of [-1,1])box(m,face,x+a*(pitch+w)*.25,2.39,0,(pitch-w)*.5+.04,2.34,.4);
    // Deep reveals and a real opening, with bars, screens or shutters.
    for(let a of [-1,1])box(3,wood,x+a*w/2,2.4,0,.104,2.44,.51);
    box(3,wood,x,2.88,0,w,.073,.12);box(3,wood,x,2.39,0,.082,2.36,.11);
    box(m,trim,x,1.18,.11,w+.45,.19,.54);
    if(i===3||i===2)for(let a of [-1,1])box(3,wood,x+a*w*.28,2.38,0,.067,2.35,.09);
    if(i===3||i===4||i===6||i===7)arc193(b,x,3,.27,w*.52,.65,trim,.14);
    if(i===0||i===5||i===8)box(3,roof,x-w*.75,2.33,.33,w*.42,2.1,.14)
   }
  }
  box(m,f<0?base191:wood,0,4.77,.13,L+.14,.39,.6);
  if(f>=0){
   if(i===2||i===8)box(3,roof,0,4.62,.62,L+.42,.2,1.38);
   if(i===6||i===3||i===1){
    b.mat=m;b.cone(-L*.5,.2,.37,.36,.26,4.51,face,8);
    box(5,trim,-L*.5,4.43,.34,.8,.45,.78)
   }else box(3,i===2?hex(0x952f22):wood,-L*.5,2.43,.21,.36,5.02,.48);
   if(L>6&&f%2===0)banner(b,0,4.56,.69,roof,1.18)
  }
 }
 shift191(b,s,(e.x+e.X)/2,f*5,(e.z+e.Z)/2,e.dir,-e.dz)
}
function span193(b,p,a,f){
 let [wall,tile,wood,trim]=pigments192[p.i],y=f*5;
 let l=a.j?a.w:a.h,w=a.j?a.h:a.w;if(l<.01)return;
 let s=b.a.length;
 box9(b,medium193(style193[p.i][1]),f<0?base191:wood,0,-.18,0,w*2,.4,l*2);
 for(let t of [-1,1]){
  if(a.to===-1&&l<1)continue;
  let rail=b.a.length;
  let high=f<0?4.93:.94;
  box9(b,medium193(f<0?4:9),f<0?base191:tile,t*w,high,0,.18,.14,l*2);
  if(f<0)box9(b,medium193(4),base191,t*w,2.45,0,.22,5,l*2);
  else for(let k=0;k<=Math.ceil(l);k++){
   let z=l-2*l*k/Math.ceil(l);
   box9(b,3,wood,t*w,.51,z,.18,1.04,.18);
   if(!k||k===Math.ceil(l))lantern(b,t*w,1.33,z,.56)
  }
  if(a.to===-1)for(let j=rail;j<b.a.length;j+=10)b.a[j+2]=(b.a[j+2]+l)*(1-.65/l)-l
 }
 if(f<0)box9(b,4,base191,0,4.81,0,w*2,.27,l*2);
 if(!f&&p.i===2){
  for(let t of [-1,1])for(let z of [-l+.11,l-.11])box9(b,3,wood,w*t,1.9,z,.23,3.81,.23);
  eave192(b,0,3.8,0,w+.8,l+.3,.92,tile)
 }
 shift191(b,s,a.x,y,a.z,a.j?0:1,a.j?1:0)
}
function grandStair193(b,p,f){
 let s=b.a.length,[wall,tile,wood,trim]=pigments192[p.i];
 if(f<p.top)stair191(b,0,0,6,3,12,5,23,[0,2,5,7].includes(p.i)?3:4);
 for(let t of [-1,1]){
  box9(b,3,wood,1.57*t,.86,0,.14,.12,12);
  for(let z of [-6,0,6])box9(b,3,wood,1.57*t,.44,z,.14,.92,.14)
 }
 box9(b,5,trim,0,.035,6.35,2.88,.05,.17);
 for(let t of [-1,1])cord(b,[[0,.07,6.18],[t*.69,.07,6.97]],.049,gold9,4);
 shift191(b,s,p.sx,f*5,p.sz,p.dz,p.dx)
}
function stairHole193(p,x,z,w,h){
 let u=p.dx?6:1.5,v=p.dx?1.5:6;
 return [[x,z,w,p.sz-v-z],[x,p.sz+v,w,z+h-p.sz-v],[x,p.sz-v,p.sx-u-x,2*v],[p.sx+u,p.sz-v,x+w-p.sx-u,2*v]]
}
function cutSlab193(b,p,x,z,w,h,y,m,c){
 for(let [u,v,W,D] of stairHole193(p,x,z,w,h)){
  if(W>0&&D>0)box9(b,m,c,u+W/2,y-.12,v+D/2,W,.24,D)
 }
}
function floors193(b,p,f){
 let [wall,tile,wood,trim]=pigments192[p.i],page=p.levels[f];
 for(let a of page.halls){
  let m=medium193(f<0?style193[p.i][3]:style193[p.i][1]),c=f<0?base191:col(wall,.8);
  if(!a.id&&f>p.bottom)cutSlab193(b,p,a.x-a.w,a.z-a.h,2*a.w,2*a.h,f*5,m,c);
  else slab193(b,a,f*5,m,c);
  if(a.id&&f===a.n-1)slab193(b,a,a.n*5,m,wood);
  features193(b,p,a,f);
  if(a.id&&a.id===p.seal&&f===p.bottom){
   b.mat=5;b.sphere(a.x,.98+5*f,a.z,.37,.5,.37,gold9,10,6);
   box9(b,4,base191,a.x,.33+5*f,a.z,.9,.66,.9);lantern(b,a.x,5*f+3.63,a.z,.83)
  }
 }
 for(let e of page.walls)skin193(b,p,e,f);
 for(let s of page.spans)span193(b,p,s,f);
 for(let s of page.props)fitting193(b,p,s,f);
 grandStair193(b,p,f)
}
function fitting193(b,p,o,f){
 let a=p.rooms[o.id],i=p.i,[stone,tile,beam,trim]=pigments192[i],name=roomTitle193(p,a,f),s=b.a.length;
 let box=(m,c,x,y,z,w,h,d)=>box9(b,m,c,x,y,z,w,h,d);
 if(!f&&a.id===p.throne&&!o.kind){
  dais193(b,i,tile,beam,trim,stone)
 }else if(/suite|[Bb]edchamber|lodge/.test(name)){
  box(3,beam,0,.37,0,3,.68,1.57);box(10,lime191,0,.76,0,2.94,.21,1.55);
  box(10,tile,.37,.89,0,2.23,.11,1.54);box(10,lime191,-1.08,.96,0,.53,.23,1.14)
 }else if(/Library|archive|Scriptorium|Rune|Observatory/i.test(name)){
  box(3,beam,0,1.62,.24,2.91,3.25,.88);
  for(let j=0;j<4;j++)for(let k=0;k<7;k++)box(10,[tile,rose191,trim][(j+k)%3],k*.36-1.09,.57+j*.73,-.21,.29,.49+.15*hash(j,k),.27)
 }else if(/Armoury|Gaol|crypt|store|vault|gate/i.test(name)){
  for(let j of [-1,0,1]){
   b.mat=medium193(9);b.cone(j,.03,0,.47,.43,1.31,beam,9);
   for(let y of [.22,1.12]){b.mat=5;b.cone(j,y,0,.48,.48,.11,trim,9)}
  }
 }else if(/Bath|Well|Cistern|garden|nursery/i.test(name)){
  box(4,stone,0,.36,0,2.88,.73,1.35);box(.37,hex(0x3b9baf),0,.74,0,2.55,.05,1.11)
 }else{
  box(3,beam,0,.96,0,2.87,.16,1.41);
  for(let t of [-1,1])box(3,beam,t*1.1,.51,0,.23,.96,1);
  for(let j of [-1,0,1]){b.mat=5;b.cone(j*.81,1.07,0,.16,.29,.22,trim,9)}
  lantern(b,0,1.55,.24,.56)
 }
 shift191(b,s,o.x,f*5,o.z,Math.cos(o.t),Math.sin(o.t))
}
// Segmental stone trim, with a separate keystone and no hidden back faces.
function arc193(b,x,y,z,w,h,c,r){
 b.mat=4;
 function pt(t,d,e){return [x+(w+d)*Math.cos(t),y+(h+d)*Math.sin(t),z+e]}
 for(let k=0;k<7;k++){
  let a=k*PI/7,d=a+PI/7,H=k===3?1.58*r:r;
  b.quad(pt(a,-r,H),pt(a,H,H),pt(d,H,H),pt(d,-r,H),col(c,k%2?.84:1.1));
  b.quad(pt(a,-r,0),pt(a,-r,H),pt(d,-r,H),pt(d,-r,0),col(c,.73));
  b.quad(pt(a,H,H),pt(a,H,0),pt(d,H,0),pt(d,H,H),c)
 }
}
function drawRange193(m,shadow=false){
 if(!m.royalRanges)return gl.drawArrays(gl.TRIANGLES,0,m.count);
 let {plan:p,levels}=m.royalRanges,from=0;
 // Never cull roofs or adjacent landings from the shadow pass.
 let cut=eye[1]>p.y+6?0:eye[1]>p.y-1?-2:Math.floor((eye[1]-p.y)/5)-2;
 for(let a of levels){
  if(a.f>=cut)break;
  if(from<a.first)gl.drawArrays(gl.TRIANGLES,from,a.first-from);
  from=a.end
 }
 gl.drawArrays(gl.TRIANGLES,from,m.count-from)
}
