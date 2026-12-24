// Age is authoritative; cosmetic body profiles cannot grant access to relationship actions.
function adult14(a){
 if(!a||!Number.isFinite(a.age)||a.age<18)return false;
 if(/^family14-\d+-[0-3]$/.test(a.id||''))return false;
 return true
}
function identity14(a){
 if(a.family14){a.woman10=!!a.gender14;a.race10=a.civil!=null?places9[a.civil].k.i===1?2:places9[a.civil].k.i===5?1:a.race10:0;
 if(a.age>=18){let faces=subjects.map((_,i)=>i).filter(i=>!!feminine10(i)===a.woman10);a.face10=faces[(a.civil*7+a.age)%faces.length]}
 a.cut10=a.woman10?1:0;if(a.age>=65)a.dye10=0xc8c4bc;
 }else if(a.civil!=null&&a.silk13==null&&!a.groom10){
 let k=places9[a.civil].k.i;if(k===1)a.race10=2;if(k===5)a.race10=1;
 }
}
function ageLabel14(a){return a.age<3?'Baby / toddler':a.age<13?'Child':a.age<18?'Teen':a.age<25?'Young adult':a.age>=60?'Elder':'Adult'}
function ageShape14(a,b){
 if(!a.family14||adult14(a))return b;
 let scale=a.age<3?.35:a.age<13?.58+(a.age-7)*.046:.83;
 return {...b,s:scale*(a.race10===2?.9:1),wide:a.age<13?.88:.94,waist:1.02,pelvis:.97,limb:.87}
}
const youthHead14=meshFrom(b=>{
 oval(b,0,0,0,.139,.164,.135,white,34,22);
 for(let j of [-1,1]){oval(b,j*.125,-.02,.002,.025,.043,.03,white,12,8);oval(b,j*.054,.01,.126,.032,.023,.009,hex(0xfff5e2),15,10);oval(b,j*.053,.008,.136,.014,.017,.005,hex(0x4b563e),14,10);oval(b,j*.053,.008,.141,.006,.011,.003,hex(0x293137),12,8);oval(b,j*.048,.016,.143,.004,.004,.002,white,9,6);cord(b,[[j*.081,.042,.119],[j*.055,.046,.132],[j*.032,.04,.127]],.004,hex(0x694c39),7)}
 oval(b,0,-.034,.138,.02,.023,.017,white,14,10);cord(b,[[-.026,-.075,.128],[0,-.081,.133],[.026,-.075,.128]],.0038,hex(0xa26859),8);
});
const swaddle14=meshFrom(b=>{
 b.mat=10;oval(b,0,-.15,0,.116,.25,.111,hex(0xf2e7ce),30,16);
 for(let j=0;j<5;j++){let y=-.32+j*.064,fac=1-.11*Math.abs(j-2);cord(b,Array.from({length:29},(_,i)=>[Math.cos(i*TAU/28)*.113*fac,y+.038*Math.sin(i*TAU/28),Math.sin(i*TAU/28)*.111*fac]),.011,hex(0xcaa98a),8)}
});
function drawBaby14(a,y){
 let g=actors.find(b=>b.id===a.guardian14),dir=g?.dir??a.dir;
 let root=pose(model(a.x,y+(g?1.11:.42)+.018*Math.sin(worldTime*2),a.z,dir,.68,.68,.68),0,0,0,.12,0,-.31);
 draw(swaddle14,root);draw(youthHead14,scaled7(pose(root,0,.064,0),.77,.77,.77),hex(0xe5b49b));
 draw(simpleHair[0],scaled7(pose(root,0,.068,0),.76,.66,.74),hex(a.dye10))
}
function youthFace14(a,neck,skin,hair){
 let scale=a.age<13?1.16:1.03,nx=scaled7(neck,scale*.92,scale*.85,scale*.91);
 draw(youthHead14,nx,skin);draw(simpleHair[a.woman10?1:0],scaled7(nx,1.09,1.08,1.05),hair)
}
const fluid14=new WeakMap();
function motionCloth14(a,player=false){
 let key=player?P:a,state=fluid14.get(key);
 let dt=state?clamp(worldTime-state.t,0,.066):0;
 if(!state){state={t:worldTime,angle:player?playerYaw:a.dir,back:0,side:0,bv:0,sv:0};fluid14.set(key,state)}
 if(dt>0){let turn=clamp(angleDiff(player?playerYaw:a.dir,state.angle)/dt,-7,7),speed=player?Math.hypot(velX,velZ):bodyCache.get(a)?.speed||0;
 let wind=wind12(),target=clamp(speed*.035+(P.room?0:wind.strength*.18)+clamp(-(player?vy:0)*.025,-.06,.15),0,.33),side=clamp(turn*.034+(P.room?0:wind.strength*.15)*Math.sin(wind.bearing-state.angle),-.23,.23);
 const n=Math.min(8,Math.max(P.profile.clothSteps||2,Math.ceil(dt*60))),h=dt/n;
 state.trail??=0;state.tv??=0;
 for(let i=0;i<n;i++){
  state.tv+=(86*(state.side-side*.24-state.trail)-12*state.tv)*h;
  state.trail=clamp(state.trail+state.tv*h,-.18,.18)
 }
 for(let i=0;i<n;i++){state.bv+=(target-state.back)*126*h-state.bv*14*h;state.back=clamp(state.back+state.bv*h,-.08,.32);state.sv+=(side-state.side)*108*h-state.sv*13*h;state.side=clamp(state.side+state.sv*h,-.24,.24)}
 state.angle=player?playerYaw:a.dir;state.t=worldTime
 }return state
}
// Dynamic folds are layered outside the opaque garment; no exposed body surfaces.
const hem14=meshFrom(b=>{
 b.mat=10;for(let j=0;j<48;j++){let u=j*TAU/48,v=(j+1)*TAU/48,p=(a,y,r)=>[Math.sin(a)*r,y+.014*Math.sin(a*9),Math.cos(a)*r*.79];
 b.quad(p(u,-.39,.278),p(v,-.39,.278),p(v,-.47,.315),p(u,-.47,.315),col(white,.82+.16*Math.cos(u*12)));b.mat=5;b.quad(p(u,-.456,.31),p(v,-.456,.31),p(v,-.47,.315),p(u,-.47,.315),gold);b.mat=10}
});
function skirtMotion14(a,bones){
 if(a.family14&&!adult14(a))return;
 let i=a.silk13??a.face10;if(i%5===4||i%3!==1)return;
 let f=motionCloth14(a);
 draw(hem14,pose(scaled7(bones.hips,bones.cfg.pelvis,1,1),0,0,0,-f.back*.35,0,f.side*.29),hex(a.color).map(v=>.3+v))
}
// Eyelid and eyebrow animation uses face surface samples, not floating facial geometry.
const faceExpressions14=new Map();
function expressionMesh14(i,kind){
 let k=i+'/'+kind;if(faceExpressions14.has(k))return faceExpressions14.get(k);
 let m=meshFrom(b=>{
 let tone=hex(subjects[i][8]),w=subjects[i][7];
 if(kind==='blink')for(let j of [-1,1]){
  let a=j*.48;
  for(let h=0;h<8;h++){let u=a-.25+h*.5/8,v=u+.5/8,pt0=(t,y)=>{let p=profile(i,t,y)[0];p[2]+=.003;return p};
   b.quad(pt0(u,-.012),pt0(v,-.012),pt0(v,.014),pt0(u,.014),col(tone,.91));
  }
  cord(b,Array.from({length:14},(_,h)=>{let t=a-.25+h*.5/13,p=profile(i,t,-.009-.003*Math.sin(h*PI/13))[0];p[2]+=.004;return p}),.0016,hex(0x51382e),5)
 }
 if(kind==='smile'){
  cord(b,Array.from({length:17},(_,h)=>{let t=(h-8)*.047,p=profile(i,t,-.096+.007*Math.abs(t)/.38)[0];p[2]+=.0026;return p}),.0013,hex(0x855047),6)
 }
 });if(faceExpressions14.size>64){let key=faceExpressions14.keys().next().value;gl.deleteBuffer(faceExpressions14.get(key).b);faceExpressions14.delete(key)}faceExpressions14.set(k,m);return m
}
function expression14(a,neck,player,i,gain){
 if(!adult14(player?{age:25}:a)||(!player&&dist(a,P)>4&&!scene12&&!closeup))return;
 let phase=(worldTime+(a.phase||1)*1.17)%4.8,blink=phase<.14||scene12?.gesture==='kiss'&&scene12.t>2&&scene12.t<4;
 if(blink)draw(expressionMesh14(i,'blink'),neck,player?gain:white);
 if(scene12?.gesture&&scene12.gesture!=='kiss'||!player&&P.bonds[a.id]?.value>=65||player&&studio6()&&lab7.clip==='Idle')draw(expressionMesh14(i,'smile'),neck)
}
// Player opt-in is self-confirmation, not identity verification.
function mode14(mode){
 if(!Object.hasOwn(modes12,mode)||mode!=='off'&&!P.profile.ageConfirmed14)return notify('Confirm age in Bonds first.');
 P.profile.intimacyMode=mode;save(true);renderPanel()
}
function ageConfirm14(yes){P.profile.ageConfirmed14=!!yes;if(!yes)P.profile.intimacyMode='off';save(true);renderPanel()}
function familyPanel14(){
 let a=activeNpc;if(!a?.family14||adult14(a))return '<p>This community member is unavailable.</p>';
 return '<div class="where9"><small>'+ageLabel14(a)+' · '+a.age+' years</small><h3>'+esc(a.name)+'</h3><p>'+esc(a.line)+'</p><p>'+esc(a.task||'With family')+'</p></div><button onclick="closePanel()">Say hello and leave</button>'
}
function gestureAllowed14(a){
 if(!a||!adult14(a)||!P.profile.ageConfirmed14||P.profile.intimacyMode==='off'||!nearby13().some(v=>v.id===a.id)||!land14Safe()||!available13(a))return false;
 let r=relation12(a);return r.romanceFlag&&r.affinity>=65&&getBond(a).value>=70&&r.boundary!=='off'&&!a.away&&!a.dead&&P.time>=7&&P.time<22
}
function land14Safe(){return !arena&&!P.vault&&!P.ex&&!riding10()&&!work10&&!swing&&P.hp>0&&!actors.some(a=>a.kind==='enemy'&&!a.dead&&dist(a,P)<19)&&!water9()}
let gesturePending14=null;
const gestureNames14={hold:'Hold hands',hug:'Share a hug',kiss:'Share a kiss',walk:'Walk hand in hand',dance:'Dance together',sit:'Sit together',cuddle:'Sit and cuddle'};
function gesturesPanel14(a){
 if(!adult14(a))return '';
 return '<section class="hearth"><h3>Shared moments</h3><p>Spend time together in person. Ask before each gesture.</p><div class="row">'+Object.entries(gestureNames14).map(([id,name])=>'<button onclick="askGesture14(\''+id+'\')" '+(!gestureAllowed14(a)?'disabled':'')+'>'+name+'</button>').join('')+'</div></section>'
}
function askGesture14(id){if(P.room&&['walk','dance'].includes(id))return notify('Find an open space outside.');if(modal!=='dialogue'||!Object.hasOwn(gestureNames14,id)||!gestureAllowed14(activeNpc))return;
 if(id==='walk'){let q={gesture:id,a:activeNpc};preparePair15(q);if(q.path<.75)return notify('Find enough space outside for a walk.')}
 gesturePending14={id,npc:activeNpc.id};openPanel('gesture14')
}
function gestureConfirm14(){return gesturePending14?'<div class="where9"><h3>'+esc(activeNpc.name)+'</h3><p>“Yes, I would like that.”</p></div><button class="primary" onclick="startGesture14()">Confirm · '+gestureNames14[gesturePending14.id]+'</button> <button onclick="openPanel(\'dialogue\')">Not now</button>':''}
function startGesture14(){
 let p=gesturePending14,a=activeNpc;if(modal!=='gesture14'||!p||p.npc!==a?.id||!gestureAllowed14(a))return;
 gesturePending14=null;clearKeys12();closePanel();modal='scene12';
 let beats=[[0,gestureNames14[p.id]],[2,({dance:'“One more turn?”',walk:'“Let’s take the long way home.”',sit:'“Can we stay a little longer?”',cuddle:'“I’m glad you’re here.”'})[p.id]||'A quiet moment together.'],[4,'“Thank you.”']];
 scene12={gesture:p.id,sceneId:'gesture',cameraRig:'twoShot',lighting:'amber',duration:5.5,beats,a,t:0,pose:playerYaw,cam:yaw,drawn:P.road.drawn,grip:swingArm10.value};
 if(p.id==='dance'||p.id==='cuddle'||p.id==='sit')scene12.duration=8;preparePair15(scene12);
 $('line12').style.backgroundImage='';$('curtain12').style.opacity=0;$('line12').textContent=beats[0][1];swingArm10.value=0;P.road.drawn=false;velX=velZ=0;document.body.classList.add('evening');$('hud').inert=true;$('scene12').hidden=false;$('leave12').focus?.();
}
// Solve a two-segment arm toward a shared point, retaining world-space shoulder anchors.
function armReach14(m,k,target,amount){
 let [upper,fore,wrist]=m.arms[k],s=m.cfg.s,L=.323*s,R=.321*s,A=pt(upper),old=pt(wrist),B=lerp7(old,target,amount),d=sub(B,A),len=Math.hypot(...d);
 if(len<.025)return;let f=unit(d),n=Math.min(len,L+R-.005),along=(L*L-R*R+n*n)/(2*n),h=Math.sqrt(Math.max(.0001,L*L-along*along));
 let side=unit(cross(f,[0,0,1]));if(!side.every(Number.isFinite)||Math.abs(f[2])>.95)side=unit(cross(f,[1,0,0]));
 if(side[1]>0)side=times7(side,-1);
 let E=vAdd(A,vAdd(times7(f,along),times7(side,h))),W=vAdd(A,times7(f,n));
 function bone(A,B){let up=unit(sub(A,B)),right=unit(cross(up,[0,0,1]));if(Math.abs(up[2])>.95)right=unit(cross(up,[1,0,0]));let ahead=unit(cross(right,up));return joint7(A,right,up,ahead,s)}
 m.arms[k]=[bone(A,E),bone(E,W),bone(W,vAdd(W,times7(unit(sub(W,E)),.16)))];
}
function gestureRig14(a,m,player){
 let s=scene12;if(!s?.gesture)return m;
 let p=s.gesture,t=smooth(clamp(s.t/.95,0,1))*smooth(clamp((s.duration-s.t)/.9,0,1)),other=player?s.partner:s.hero,otherSize=other?physique(other,!player).s:m.cfg.s;
 if(p==='hold'){
 let k=player?1:0;armReach14(m,k,[P.x,py+.71*Math.min(m.cfg.s,otherSize),P.z+.13],t)
 }else{
 const depth=p==='hug'?.095:.035;
 let x=other.x+(player?depth:-depth)*otherSize,y=py+1.11*Math.min(m.cfg.s,otherSize);
 const adjust=clamp((otherSize-m.cfg.s)*.74,-.095,.095)*t;
 m.neck=pose(m.neck,0,adjust*.45,0,-adjust*1.65,0,0);
 armReach14(m,0,[x,y,P.z+(player?.22:-.22)],t*(p==='hug'?1:.63));armReach14(m,1,[x,y+.12,P.z+(player?-.22:.22)],t*(p==='hug'?1:.63));
 m.neck=pose(m.neck,0,0,t*(p==='kiss'?.066:.023),t*(p==='kiss'?.09:.045),0,(player?1:-1)*t*.065)
 }
 return settle7(m)
}
function feminineBody14(a,player){return player?P.profile.bodyType==='feminine':a.woman10&&adult14(a)}
// Fitted, layered tunics with sewn waist, shoulder and collar seams. Body skin is not exposed.
function tailoredGeometry14(b,t){
 let fabric=finishes[t][0],dark=finishes[t][1],trim=t?finishes[t][3]:hex(0xa18f73);
 b.mat=10;
 loft(b,[[-.064,.203,.15],[-.039,.209,.146],[.016,.178,.137],[.083,.167,.123],[.148,.178,.131],[.223,.195,.141],[.305,.227,.159],[.387,.247,.153],[.448,.254,.133],[.477,.191,.116],[.518,.099,.095],[.53,.07,.073]],(i,j)=>col(fabric,.8+.18*Math.sin(i*.75)**2+.045*Math.cos(j*2)),48,(p,a,j)=>{
 let delta=.006*Math.sin(a*8+j*.46)+.002*Math.sin(a*19-j*.35);
 p[0]+=delta*Math.sin(a);p[2]+=delta*Math.cos(a);p[1]+=(j<9?.005:.001)*Math.sin(a*5+j);return p
 });
 for(let s of [-1,1]){
 seam6(b,[[s*.081,.516,.05],[s*.114,.482,.088],[s*.149,.429,.123],[s*.129,.332,.148],[s*.113,.203,.127],[s*.102,.04,.113]],.0047,trim,10);
 seam6(b,[[s*.24,.428,-.026],[s*.229,.419,.063],[s*.19,.369,.106]],.005,dark,10);
 for(let y=.14;y<.42;y+=.058){let x=s*(.095+.065*y);seam6(b,[[x-.012*s,y,.141],[x,y+.015,.143],[x+.013*s,y,.144]],.0022,trim,10)}
 }
 b.mat=10;loft(b,[[.486,.125,.118],[.51,.106,.104],[.53,.091,.089],[.544,.078,.078]],(i,j)=>j===1?trim:col(fabric,.76),44);
 for(let j=0;j<6;j++){b.mat=5;oval8(b,0,.133+j*.052,.144+(j>2?.013:0),.009,.009,.006,t?trim:dark)}
}
const tailored14=[0,1].map(t=>({cover:bind7(b=>tailoredGeometry14(b,t),y=>smooth(clamp((.24-y)/.23,0,1))),top:meshFrom(b=>tailoredGeometry14(b,t))}));
