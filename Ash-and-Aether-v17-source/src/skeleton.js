// Distances are in metres in the neutral pose. Pose state is deliberately excluded from saved games.
const bodyCache=new WeakMap();
const bodyPlans={A:[1,.98,1,.99],B:[.89,.89,.87,.98],C:[1.11,1.12,1.16,1.06],D:[.93,1.06,.95,1.08]};
function baseBody12(a,player){if(!player&&a.face10!=null)return frame10(a);
 const preset=bodyPlans[player?P.body:a.role==='Camp marshal'?'C':a.kind==='npc'?(faceFor(a)%2?'B':'A'):'A']||bodyPlans.A;
 let s=player?(P.stature||100)/100:a.boss?1.76:a.trial?1.25:1;
 let build=player?(P.muscle||100)/100:1;if(player){let r=race11();s*=r.height;build*=r.build}
 return {s,wide:preset[0]*Math.pow(build,.42),waist:preset[1]*Math.pow(build,.29),limb:preset[2]*build,pelvis:preset[3]*Math.pow(build,.3)}
}
const vAdd=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],times7=(a,t)=>[a[0]*t,a[1]*t,a[2]*t],lerp7=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)];
const scaled7=(m,x,y,z)=>mul(m,model(0,0,0,0,x,y,z));
function joint7(p,right,up,ahead,k=1){
 return new Float32Array([right[0]*k,right[1]*k,right[2]*k,0,up[0]*k,up[1]*k,up[2]*k,0,ahead[0]*k,ahead[1]*k,ahead[2]*k,0,...p,1])
}
function floor7(x,z){if(P.room){let d=room9();return support15(d,x,z,P.room.elevation)+.025}
 let t=townNear(x,z);
 return height(x,z)+(t&&Math.abs(x-t.x)<13.9&&Math.abs(z-t.z)<11.8?.07:0)
}
function newBody7(a){
 let o={x:a.x,z:a.z,angle:a===P?playerYaw:a.dir,phase:0,speed:0,turn:0,side:0,forward:0,dir:0,land:0,landV:0,lean:0,sway:0,bend:0,bendV:0,roll:0,rollV:0,neck:0,neckV:0,feet:[null,null],flight:0,dy:0};
 bodyCache.set(a,o);return o
}
function spring7(o,k,v,f,drag,dt){
 o[v]+=(-f*o[k]-drag*o[v])*dt;o[k]+=o[v]*dt
}
function kick7(a,angle,power){
 if(a!==P&&a.kind!=='enemy'&&a.kind!=='npc')return;
 let o=bodyCache.get(a)||newBody7(a),diff=angle-(a===P?playerYaw:a.dir),q=clamp(power,-12,12);
 o.bendV=clamp(o.bendV+Math.cos(diff)*q*.81,-9,9);o.rollV=clamp(o.rollV-Math.sin(diff)*q*.65,-8,8);
 o.neckV=clamp(o.neckV-Math.cos(diff)*q*.91,-8,8)
}
function stepParams(speed){
 let t=clamp((speed-1.7)/5.2,0,1),hz=.78+.16*Math.min(speed,2.6)+.64*t+.082*Math.max(0,speed-6);
 let duty=clamp(.56-.27*t-.019*Math.max(0,speed-6),.195,.56);
 duty=Math.min(duty,.803*hz/Math.max(.1,speed));
 return {hz,duty,reach:Math.min(.4,speed*duty/(2*hz)),t}
}
function advanceBody7(a,dt){
 let player=a===P,angle=player?playerYaw:a.dir,o=bodyCache.get(a)||newBody7(a),cfg=physique(a,player),s=cfg.s;
 let dx=a.x-o.x,dz=a.z-o.z,len=Math.hypot(dx,dz);
 if(len>1.34)return newBody7(a);
 let speed=Math.min(11.4,len/dt/s),f=1-Math.exp(-16*dt);
 o.x=a.x;o.z=a.z;o.turn=mix(o.turn,clamp(angleDiff(angle,o.angle)/dt,-7,7),f);o.angle=angle;
 let old=o.speed;
 o.speed=mix(old,speed,f);o.lean=mix(o.lean,clamp((o.speed-old)/dt*.003,-.104,.12),f);
 if(speed>.06)o.dir=Math.atan2(dx,dz);
 let relative=angleDiff(o.dir,angle);o.forward=Math.cos(relative);o.side=Math.sin(relative);
 o.sway=mix(o.sway,clamp(-o.turn*.018*o.speed/4,-.17,.17),f);
 spring7(o,'bend','bendV',146,15,dt);spring7(o,'roll','rollV',156,14,dt);spring7(o,'neck','neckV',198,15,dt);
 spring7(o,'land','landV',194,17,dt);
 let lift=player?Math.max(0,py-floorY15()):0;
 o.flight=smooth(clamp(lift/.8,0,1));o.dy=player?vy:0;
 let p=stepParams(o.speed),before=o.phase;
 o.phase=(o.phase+dt*p.hz*clamp(o.speed/.55,0,1)*(1-.84*o.flight))%1;
 for(let i=0;i<2;i++){
 let u=(o.phase+i*.5)%1,j=i*2-1;if(player&&u<(before+i*.5)%1&&!o.flight&&o.speed>1&&!riding10())emit11("step",P);
 if(u>=p.duty||o.flight>.01||o.speed<.25||player&&dodgeT>0){o.feet[i]=null;continue}
 let heel=o.feet[i];
 if(!heel||Math.hypot(heel.x-a.x,heel.z-a.z)>.61*s||u<(before+i*.5)%1){
 let r=(.12*cfg.pelvis)*j,d=p.reach*(1-2*u/p.duty),x=r+o.side*d,z=o.forward*d;
 let wx=a.x+s*(Math.cos(angle)*x+Math.sin(angle)*z),wz=a.z+s*(Math.cos(angle)*z-Math.sin(angle)*x);
 o.feet[i]={x:wx,z:wz}
 }
 }
}
function footPlan7(a,o,k,p,cfg,root,studio,air,dodge,guarding){
 let j=k*2-1,u=(o.phase+k*.5)%1,q=clamp((u-p.duty)/(1-p.duty),0,1);
 let step=Math.sin(PI*q),stride=u<p.duty?1-2*u/p.duty:-Math.cos(q*PI)+.17*Math.sin(q*TAU*-1);
 let move=clamp(o.speed/1.28,0,1),s=cfg.s;
 let x=j*(.119*cfg.pelvis+.036*(1-move)+.035*guarding)+o.side*stride*p.reach;
 let z=j*(.062+.131*guarding)*(1-move)+o.forward*stride*p.reach;
 let plant=o.feet[k],h=(.109+.213*p.t)*step**1.32*(1.23-.56*q)*move;
 if(plant&&!studio&&u<p.duty){
 let dx=plant.x-a.x,dz=plant.z-a.z,cs=Math.cos(o.angle),sn=Math.sin(o.angle);
 x=mix(x,(dx*cs-dz*sn)/s,move);z=mix(z,(dx*sn+dz*cs)/s,move)
 }
 let falling=smooth(clamp(.5-o.dy*.084,0,1));
 x=mix(x,j*.154,air);z=mix(z,k?.197+.095*falling:-.228+.117*falling,air);
 h=mix(h,k?.344-.245*falling:.086+.119*Math.sin(PI*falling),air)+.13*dodge*(k?1:.31);
 let w=pt(root,x,0,z),cs=Math.cos(o.angle),sn=Math.sin(o.angle),delta=0,slope=0,bank=0;
 if(!studio){
 let g=floor7(w[0],w[2]);
 if(a===P&&P.room&&P.x-room9().x>2.13&&Math.abs(P.z-room9().z)<2.25){
 h+=.093*step*move;
 g=Math.ceil((g-.025)*18/rise15)*rise15/18+.02;
 }
 delta=clamp((g-floor7(a.x,a.z))/s,-.28,.28)*(1-air);
 let along=(floor7(w[0]+sn*.17,w[2]+cs*.17)-floor7(w[0]-sn*.08,w[2]-cs*.08))/.25;
 let across=(floor7(w[0]+cs*.09,w[2]-sn*.09)-floor7(w[0]-cs*.09,w[2]+sn*.09))/.18;
 slope=-Math.atan(clamp(along,-.64,.64))*(1-air);bank=Math.atan(clamp(across,-.41,.41))*(1-air)
 }
 let flex=move*(.31+.58*p.t)*step*(1-1.12*q)*o.forward+.33*air;
 let rollOff=u<p.duty?smooth(clamp((u/p.duty-.71)/.29,0,1)):1-smooth(clamp(q/.28,0,1));
 flex+=rollOff*move*(.24+.13*p.t)*(1-air)*o.forward;
 let theta=slope+flex;
 let sole=.119+.015*Math.abs(bank)+Math.max(0,Math.sin(flex)*.185,-Math.sin(flex)*.079);
 return {x,z,y:sole+h+delta,theta,bank,weight:1-smooth(clamp(step*4,0,1)),step,travel:stride,side:j}
}
// Analytic inverse kinematics with a pole in front of the body. Both leg segments retain their rest length.
function leg7(root,hips,foot,cfg){
 let j=foot.side,l1=.427,l2=.421;
 let start=pt(hips,.111*j*cfg.pelvis,-.022,0),v=sub([foot.x,foot.y,foot.z],start),axis=unit(v);
 let d=clamp(Math.hypot(...v),.061,l1+l2-.0001),L=(l1*l1-l2*l2+d*d)/(2*d);
 let pole=[.134*j,0,1],right=unit(cross(pole,axis)),dir=unit(cross(axis,right));
 let knee=vAdd(start,vAdd(times7(axis,L),times7(dir,Math.sqrt(Math.max(0,l1*l1-L*L))))),ankle=vAdd(start,times7(axis,d));
 function part(x,y){
 let up=unit(sub(x,y)),z=unit(cross(right,up));
 return mul(root,joint7(x,right,up,z))
 }
 return [part(start,knee),part(knee,ankle),pose(root,...ankle,foot.theta,.096*j,foot.bank)]
}
function gait(a,root,run,phase,player){
 let studio=player&&studio6(),o=studio?previewBody7():bodyCache.get(a)||newBody7(a),cfg=physique(a,player);
 let p=stepParams(o.speed),stride=o.phase*TAU,air=o.flight,breath=Math.sin((studio?lab7.time:worldTime)*2.28+(a.phase||0));
 let guardOn=player&&!studio&&guard?1:0,evade=player&&!studio?Math.sin(PI*clamp(dodgeT/.34,0,1)):0;
 let strike=player?(studio?labSwing7():swing):null,swingPhase=strike?clamp(strike.age/strike.duration,0,1):0;
 let v=clamp(o.speed/2,0,1)*(1-air),ph=clamp(o.speed/6,0,1),run7=p.t;
 if(player&&!studio&&motion11.blend<1&&['walk','idle','run'].includes(motion11.state)){
 let blend=smooth(motion11.blend);v=mix(motion11.previous==='idle'?0:1,v,blend);
 run7=mix(motion11.previous==='run'?1:0,run7,blend)
 }
 let wind=0,turn=0,slash=0,ang=0;
 if(strike){
 let f=swingPhase;
 wind=smooth(clamp(f/.29,0,1))*(1-smooth(clamp((f-.68)/.32,0,1)));slash=smooth(clamp((f-.29)/.36,0,1));
 ang=(1.16-slash*2.25)*strike.side;turn=ang*.52*wind
 }else if(!player&&(a.wind>0||a.release>0)){
 wind=a.wind>0?clamp(1-a.wind/.56,0,1):clamp(a.release/.34,0,1);ang=a.wind>0?1.35:-.8;turn=ang*.48*wind
 }
 let feet=[0,1].map(k=>footPlan7(a,o,k,p,cfg,root,studio,air,evade,guardOn));
 let vault=player&&climbing192?Math.sin(PI*climbing192.t):0;
 if(vault)for(let [k,f] of feet.entries()){f.y+=vault*(k?.25:.45);f.z+=vault*(k?-.19:.29)}
 let pendulum=clamp((feet[0].travel-feet[1].travel)*.57,-1,1)*v*o.forward;
 if(!strike&&!guardOn&&!air&&v>.01)pendulum=mix(pendulum,Math.cos(stride-.56)*v*o.forward,.18);
 let dip=.036*wind*Math.sin(PI*slash)+clamp(o.land,-.03,.24)+.209*evade+.064*guardOn+(!player&&a.stun>0?.113:0);
 let y=.965-.03*v-.084*ph+.006*breath-dip-.048*air;
 y-=v*(.021+.014*run7)*Math.cos(2*stride-TAU*p.duty);
 let sideStep=-(.033+.012*(1-run7))*v*Math.sin(stride+.53)+.005*breath+.006*v*Math.sin(stride),twist=pendulum*.165+.42*turn;
 let offsetZ=-.39*dip+.084*wind*slash;
 for(let foot of feet){
 let j=foot.side,xx=foot.x-sideStep-j*.111*cfg.pelvis*Math.cos(twist),zz=foot.z-offsetZ+j*.111*cfg.pelvis*Math.sin(twist);
 let maxY=foot.y+.02+Math.sqrt(Math.max(.18,.843**2-xx*xx-zz*zz));
 y=Math.min(y,maxY)
 }
 let hp=pose(I,sideStep,y,offsetZ,0,twist,0),hips=mul(root,hp);
 let lean=(player||a.field17==null||a===buddy||scene12?0:(a.gesture17_1||0)*(.43+.19*Math.sin(worldTime*3+a.phase)))+.029+.21*ph+o.lean+.61*evade+.69*dip+.12*guardOn+(.12+.016*o.dy)*air+o.bend+(a.stun>0?.19:0);
 let tilt=.017*pendulum+.009*breath*(1-v)+o.roll+o.sway+.042*v*Math.sin(stride+.11)-.08*turn;
 lean+=.51*vault;let chest=pose(hp,0,0,0,lean,-.31*pendulum+turn,tilt);
 let spine=mul(root,chest);
 let glance=player?(!studio&&focus?clamp(angleDiff(bearing(P,focus),playerYaw),-.6,.6):.033*Math.sin(worldTime*1.14)):dist(a,P)<5?.8*clamp(angleDiff(bearing(a,P),a.dir),-.59,.59):.018*breath;
 let neck=pose(spine,0,.706+breath*.004,.009,-lean*.74+o.neck*.63+.019*breath,.173*pendulum-turn*1.12+glance,-tilt*.58);
 let legs=feet.map(f=>leg7(root,hp,f,cfg));
 let arms=[];
 for(let k=0;k<2;k++){
 let j=k*2-1,hand=k===0,raised=hand?wind:wind*.25;
 let walkA=pendulum*(.60+.36*run7)*-j+.11*v*Math.sin(stride+.54)*-j;
 let shoulderY=.414+breath*.004+raised*.022+.008*Math.abs(walkA);
 let width=cfg.wide*.238+(player?race11().socket:0);
 let arm=pose(spine,width*j,shoulderY,.006+raised*.024,mix(walkA-.08-.12*ph,-1.28,raised)-.69*guardOn+(.73+.044*o.dy)*air*j-.22*air,hand?ang*.49*wind:0,j*(.107+.18*raised+.17*air+.041*ph+.052*guardOn)+o.roll*.36);
 if(vault)arm=pose(spine,width*j,shoulderY,.03,-2.43*vault,0,j*.24);
 let elbow=pose(arm,0,-.323,0,-.31-.67*ph-.112*v*j*pendulum-.84*guardOn-.39*raised-.35*air-.19*v*Math.sin(stride+.38)*j);
 let wrist=pose(elbow,0,-.321,0,.19+.32*ph+1.69*raised-.11*guardOn,0,.041*j);
 arms.push([arm,elbow,wrist])
 }
 let m={hips,spine,neck,legs,arms,blade:pose(arms[0][2],0,0,0,mix(.475,-.14,wind),turn*.42-.18,0),cfg,breath,wind,v,air,tilt,lean};
 if(player&&!studio&&riding10()&&!closeup)return seat10(root,cfg);if(player&&!studio&&water9()&&!strike)return settle7(swim9(m,o));
 if(studio&&lab7.clip==='Idle'&&!lab7.unarmed){
 let m0=pose(m.spine,-.252*cfg.wide,.413,.0,-.08,.06,-.37),m1=pose(m0,0,-.323,0,-.44),m2=pose(m1,0,-.321,0,.27);
 m.arms[0]=[m0,m1,m2];m.blade=mul(pose(m2,0,0,0,P.classId==='Ranger'?.19:-.92,P.classId==='Ranger'?-1.66:-.93,P.classId==='Artificer'?1.28:.14),model(0,0,0,0,.84,.84,.8));
 return settle7(m)
 }
 if(player&&!(studio&&lab7.unarmed)&&(strike||casting>0||guardOn)&&(P.classId==='Ranger'||P.classId==='Arcanist')){
 let bow=P.classId==='Ranger',u=swingPhase||clamp(1-casting/.46,0,1);
 let amt=swingPhase||casting>0?smooth(clamp(u/.24,0,1))*(1-smooth(clamp((u-.38)/.62,0,1))):0;
 let pull=amt*clamp(1-(u-.29)*9,0,1);
 for(let k=0;k<2;k++){
 let i=k*2-1;
 let upper=pose(m.spine,i*.249*cfg.wide,.413,0,-.21-amt*(bow?1.24:.92),-i*amt*(k?.92:.34),i*(.12+amt*.16));
 let elbow=pose(upper,0,-.323,0,-.49+amt*.4-(k?pull*1.89:0));
 let wrist=pose(elbow,0,-.321,0,.48+amt*1.07+(k?pull*1.88:0));
 m.arms[k]=[upper,elbow,wrist]
 }
 m.blade=pose(m.arms[0][2],0,0,0,bow?.01:-.93+.6*amt,0,-.12)
 }else if(player&&!strike){
 if(casting>0){
 let t=Math.sin(PI*casting/.46),u=pose(m.spine,-.3,.417,0,-.32-1.63*t,.45*t,-.17),e=pose(u,0,-.323,0,-.49),w=pose(e,0,-.321,0,.34+.86*t);
 m.arms[0]=[u,e,w];m.blade=pose(w,0,0,0,.81-.97*t)
 }else m.blade=pose(m.arms[0][2],0,0,0,guard?-.98:.475,guard?.45:-.19)
 }
 if(!player&&a.field17!=null&&(!a.moving||a.load17))workArms17(a,m);
 if(player&&!studio)actionPose10(m,o,strike,guardOn);return settle7(m)
}
