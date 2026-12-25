// Swept, grounded vaults. Ordinary jump is the fallback in open space.
let climbing192=null;
function barrier192(b,x,y,z,w,h,d,rail){
 let top=y+h;
 if(rail){
  for(let a of [-.47,0,.47])box9(b,3,oak9,x+w*a,y+h/2,z,.18,h,.18);
  for(let a of [.36,.86])box9(b,3,pale9,x,y+a*h,z,w,.16,.13)
 }else{
  box9(b,4,base191,x,y+h*.47,z,w,h*.94,d);
  box9(b,4,lime191,x,top-.08,z,w+.07,.16,d+.08)
 }
 colliders.push({x,z,rx:w/2,rz:d/2,climb192:true,top192:top})
}
function touches192(c,x,z,r){return Math.abs(c.x-x)<c.rx+r&&Math.abs(c.z-z)<c.rz+r}
function aim192(){
 let lateral=Number(!!(keys.d||keys.arrowright))-Number(!!(keys.a||keys.arrowleft))+joy[0]+padMove11[0];
 let forward=Number(!!(keys.s||keys.arrowdown))-Number(!!(keys.w||keys.arrowup))+joy[1]+padMove11[1];
 let a=Math.hypot(lateral,forward)>.1?yaw+Math.atan2(lateral,forward):playerYaw;
 let dx=Math.sin(a),dz=Math.cos(a),best,near=1.36;
 for(let c of colliders){
  if(!c.climb192||!touches192(c,P.x,P.z,1.45)||(c.x-P.x)*dx+(c.z-P.z)*dz<=0)continue;
  for(let t=.05;t<near;t+=.05)if(touches192(c,P.x+dx*t,P.z+dz*t,.09)){best=c;near=t;break}
 }
 return best?{c:best,a,dx,dz,near}:null
}
function tryClimb192(){
 if(climbing192)return true;
 if(!started||modal||!land9()||P.room||P.walk19||P.lift191||P.road.trip||riding10()||work10||scene12||vy||swing||guard||stagger>0||dodgeT>0||Math.abs(py-floorY15())>.18)return false;
 let ray=aim192();if(!ray)return false;
 let {c,a,dx,dz,near}=ray,h=c.top192-py,reach=1.88*physique(P,true).s+.66,cost=h<1.46?7:14;
 if(h>reach||h<.12)return false;
 if(P.sta<cost){notify('Catch your breath · '+cost+' stamina needed');return true}
 let r=Math.max(.34,race11().radius||.28),t=0,x,z;
 for(;t<near+4.43;t+=.1){
  x=P.x+t*dx;z=P.z+t*dz;
  if(blocked(x,z,r,true,c)||height(x,z)>c.top192+.08){notify('No clear way across');return true}
  if(t>near&&!touches192(c,x,z,r+.19))break
 }
 let y=height(x,z);
 if(t>=near+4.43||water9(x,z)||Math.abs(py-y)>1.3||house192(x,z,.3)||lotAt191(x,z)){notify('No safe landing');return true}
 P.sta-=cost;playerYaw=a;velX=velZ=vy=0;
 climbing192={x:P.x,z:P.z,y:py,X:x,Z:z,Y:y,top:c.top192+.23,h,t:0,ms:.32+.17*h+.047*t};
 return true
}
function advanceClimb192(dt){
 let a=climbing192,t=a.t=clamp(a.t+dt/a.ms,0,1);
 let pull=a.h>1.46,up=pull?.42:.32;
 let p=.14*smooth(clamp(t/up,0,1))+.86*smooth(clamp((t-up+.1)/(.97-up),0,1));
 P.x=mix(a.x,a.X,p);P.z=mix(a.z,a.Z,p);
 py=t<.61?mix(a.y,a.top,1-(1-clamp(t/(up+.08),0,1))**2):mix(a.top,a.Y,((t-.61)/.39)**2);
 playerYaw=Math.atan2(a.X-a.x,a.Z-a.z);velX=velZ=vy=0;
 if(t>=1){P.x=a.X;P.z=a.Z;py=a.Y;landing=.51;climbing192=null}
}
