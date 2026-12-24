// All distances are metres. Bodies, necks and each pair of joints have their own local transforms.
const tawny=hex(0xbb7745),milk=hex(0xffebca),ink8=hex(0x211829),amber8=hex(0xffaf35),teal8=hex(0x75eddb);
function oval8(b,x,y,z,w,h,d,c){oval(b,x,y,z,w,h,d,c,11,7)}
function deerPart8(hare){
 return {
 torso:meshFrom(b=>{
 oval8(b,0,0,0,.253,.305,.582,tawny);oval8(b,0,-.097,.056,.219,.241,.48,milk);
 oval8(b,0,.02,-.329,.274,.317,.337,tawny);oval8(b,0,.047,.324,.241,.307,.32,tawny);
 oval8(b,0,.104,-.624,.105,.136,.096,milk);
 for(let j of [-1,1])for(let i=0;i<9;i++){
 let u=i*.84;oval8(b,j*(.224+.021*Math.cos(u)),.126+.053*Math.sin(u*2),-.43+i*.08,.018,.025,.036,milk)
 }
 }),
 neck:meshFrom(b=>{
 cord(b,[[0,-.028,0],[0,.197,.058],[0,.504,.16],[0,.623,.205]],[.207,.173,.111,.122],tawny,13);
 cord(b,[[0,.06,.145],[0,.244,.21],[0,.49,.264]],[.103,.073,.042],milk,9)
 }),
 face:meshFrom(b=>{
 oval8(b,0,0,.032,.146,.174,.206,tawny);
 oval8(b,0,-.067,.164,.107,.102,.159,tawny);
 oval8(b,0,-.104,.235,.084,.06,.094,milk);
 oval8(b,0,-.073,.308,.063,.039,.043,ink8);
 for(let j of [-1,1]){
 oval8(b,j*.117,.018,.119,.029,.04,.052,ink8);oval8(b,j*.134,.032,.146,.009,.011,.011,white);
 let h=hare?.62:.243,w=hare?.122:.306;
 cord(b,[[j*.064,.071,0],[j*w*.74,h*.73,-.068],[j*w,h,-.088]],[.042,.069,.003],tawny,10);
 cord(b,[[j*.088,.097,.025],[j*w*.74,h*.73,-.039],[j*w,h,-.077]],[.019,.047,.001],hex(0xffbc9a),8)
 }
 }),
 antler:meshFrom(b=>{
 for(let j of [-1,1]){
 let c=hex(0x78492b);
 cord(b,[[j*.067,.084,0],[j*.138,.278,-.124],[j*.318,.405,-.18],[j*.445,.584,-.166],[j*.457,.743,-.092]],[.039,.033,.024,.013,.001],c,9);
 for(let i=0;i<3;i++){
 let x=[.138,.259,.377][i]*j,y=[.278,.36,.484][i];
 cord(b,[[x,y,-.136],[x*.89,y+.105,-.083],[x*.77,y+.218,.01]],[.024,.014,.001],c,7)
 }
 }
 }),
 thigh:meshFrom(b=>{cord(b,[[0,0,0],[0,-.17,-.017],[0,-.374,.017]],[.113,.097,.051],tawny,11);oval8(b,0,-.377,.014,.055,.067,.056,tawny)}),
 shin:meshFrom(b=>{cord(b,[[0,0,0],[0,-.218,-.025],[0,-.398,.011]],[.046,.033,.03],leather,9);oval8(b,0,-.396,.043,.047,.056,.088,ink8)})
 }
}
const deer8=deerPart8(false),hare8=deerPart8(true);
const boar8=meshFrom(b=>{
 oval8(b,0,.02,0,.381,.454,.704,hex(0x63423a));oval8(b,0,.051,.49,.322,.331,.401,hex(0x573830));
 oval8(b,0,-.033,.806,.193,.153,.235,hex(0x80554a));oval8(b,0,-.05,1,.15,.105,.068,hex(0xaa6e5e));
 for(let i=0;i<11;i++){
 let z=.54-i*.103,h=.43+.15*Math.sin(i*.27);
 cord(b,[[0,.261,z],[0,h,z-.08],[0,h+.072,z-.126]],[.138,.065,.001],hex(0x392734),6)
 }
 for(let j of [-1,1]){
 oval8(b,j*.058,-.04,1.056,.027,.032,.014,ink8);oval8(b,j*.22,.105,.744,.041,.037,.042,amber8);
 cord(b,[[j*.128,-.141,.84],[j*.248,-.098,.927],[j*.322,.02,.942],[j*.347,.103,.891]],[.057,.046,.031,.001],milk,10);
 cord(b,[[j*.169,.241,.486],[j*.334,.443,.446]],[.09,.002],hex(0x402835))
 }
});
const drakeFace8=meshFrom(b=>{
 let blue=hex(0x385e88),sky=hex(0x72afc7);
 oval8(b,0,.02,.071,.199,.168,.258,blue);
 oval8(b,0,-.028,.252,.142,.105,.238,sky);
 oval8(b,0,-.11,.251,.133,.057,.219,ink8);
 oval8(b,0,-.137,.241,.131,.046,.211,sky);
 for(let j of [-1,1]){
 oval8(b,j*.083,.005,.424,.041,.023,.039,ink8);
 oval8(b,j*.165,.053,.173,.036,.039,.074,amber8);
 oval8(b,j*.195,.055,.175,.01,.032,.016,ink8);
 cord(b,[[j*.099,.079,.24],[j*.179,.117,.136],[j*.216,.159,-.12],[j*.244,.29,-.405]],[.042,.059,.05,.001],sky,10);
 for(let k=0;k<3;k++)cord(b,[[j*.12,.06-.078*k,.063],[j*.278,.13-.076*k,-.093],[j*.34,.16-.086*k,-.252]],[.074,.049,.002],blue,8);
 for(let k=0;k<5;k++)cord(b,[[j*(.123-.005*k),-.064,.267+k*.031],[j*(.135-.005*k),-.142,.286+k*.031]],[.019,.001],milk,7)
 }
}),wing8=meshFrom(b=>{
 let rows=[[0,.17],[.36,.355],[.68,.386],[1.04,.24],[1.86,-.38],[1.38,-.33],[1.29,-.71],[1.06,-.56],[.89,-.93],[.659,-.72],[.41,-.86],[.26,-.5],[0,-.46]];
 for(let i=1;i<rows.length-1;i++){
 let p=([x,z])=>[x,.28*Math.sin(2*x)+.115*Math.sin(4*z),z];
 b.tri(p(rows[0]),p(rows[i]),p(rows[i+1]),col(hex(0x65bfd6),1-i*.052),[0,1,0]);
 if(i>2&&i%2===0)cord(b,[[0,0,.17],[.63,.258,.26],p(rows[i])],[.026,.036,.004],hex(0x243852),7)
 }
 cord(b,rows.slice(0,5).map(([x,z])=>[x,.27*Math.sin(2*x),z]),[.064,.053,.04,.025,.003],hex(0x304463),8)
});
const scale8=meshFrom(b=>{
 for(let i=0;i<10;i++){
 let z=.47-i*.131;
 cord(b,[[0,.26,z],[0,.42,z-.061],[0,.556-.012*i,z-.116]],[.099,.054,.001],teal8,8)
 }
 cord(b,[[0,.05,-.43],[0,-.014,-.94],[.18,.136,-1.46],[.45,.22,-1.74]],[.196,.12,.064,.005],hex(0x427998),12)
});
function mammal8(a,y){
 let hare=a.form==='hare',boar=a.form==='boar',drake=a.form==='drake'||a.form==='wyrm',spirit=a.form==='hart',body=hare?hare8:deer8;
 let s=(a.chief?1.37:1)*(hare?.39:boar?1.02:drake?1.07:spirit?1.13:.93),t=worldTime,f=a.stride||0,m=a.moving?1:0;
 let rise=hare?.28*Math.max(0,Math.sin(f*1.57))*m:drake?.17+.125*Math.sin(3*t+a.phase):.046*Math.abs(Math.sin(f))*m;
 let coat=a.hit>0?[1.51,.44,.38]:a.form==='wyrm'?[1.6,.51,.29]:drake?[.51,1.35,2]:spirit?[.68,1.54,1.92]:hare?[.91,.97,1.03]:white;
 let wind=a.special?1:0,base=model(a.x,y+s*((boar?.627:hare?.534:.897)+rise),a.z,a.dir,s,s,s);
 let root=pose(base,0,0,0,.029*Math.sin(f)*m+wind*(boar?.18:-.13));
 if(boar)draw(boar8,root,coat);
 else{
 draw(body.torso,root,coat);
 let lean=hare?.38:drake?.9:spirit?.42:.31+(.52+.54*Math.sin(t*.95+a.phase))*(1-m);
 let neck=pose(root,0,.095,.359,lean-.19*wind,.16*Math.sin(.9*t+a.phase),0);
 draw(body.neck,scaled7(neck,1,hare?.55:1,1),coat);
 let face=pose(neck,0,hare?.34:.6,.186,-lean*.64+.18*m-.23*wind);
 if(drake)draw(drakeFace8,face,a.form==='wyrm'?[2.25,.63,.52]:white);else draw(body.face,scaled7(face,hare?1.38:1,hare?1.27:1,1),coat);
 if(!hare&&!drake&&(a.antler||spirit))draw(body.antler,face,spirit||drake?[1.25,2.7,3.3]:coat);
 if(drake){
 draw(scale8,root,coat);
 for(let j of [-1,1])draw(wing8,scaled7(pose(root,j*.136,.202,.245,0,0,j*(.32+.52*Math.sin(4*t+a.phase))),j,1,1),a.form==='wyrm'?[2.7,.44,.24]:white)
 }
 }
 for(let j of [-1,1])for(let k of [-1,1]){
 let phase=hare?f*1.57+k*1.5:f+j*k*PI/2;
 let q=.48*Math.sin(phase)*m,flex=(.57*Math.max(0,Math.cos(phase))*m+.137)*k+(drake?.41:0);
 let hip=pose(root,j*(boar?.23:.167),-.062,k*.341,q-flex*.52);
 let u=scaled7(hip,boar?1.47:1,boar?.684:hare?.578:1,boar?1.46:1);
 draw(body.thigh,u,boar?[.53,.58,.76]:coat);draw(body.shin,pose(u,0,-.374,.017,flex),coat)
 }
}
const bug8=meshFrom(b=>{
 oval8(b,0,.09,-.21,.43,.378,.503,hex(0x432436));oval8(b,0,.025,.286,.297,.249,.331,ink8);
 for(let j of [-1,1]){
 for(let i=0;i<3;i++){b.mat=6;oval8(b,j*(.065+i*.057),.08+i*.032,.598-i*.047,.036,.031,.032,hex(0xff6c26))}
 b.mat=0;cord(b,[[j*.119,-.054,.526],[j*.181,-.134,.68],[j*.114,-.248,.728]],[.067,.048,.002],milk);
 for(let i=0;i<3;i++)cord(b,[[0,.445-i*.006,-.245+i*.096],[j*.194,.373,-.295+i*.105],[j*.291,.287,-.295+i*.105]],[.02,.03,.005],hex(0xe06923))
 }
}),bugArm8=meshFrom(b=>cord(b,[[0,0,0],[.24,.16,0],[.577,.279,0]],[.081,.061,.042],hex(0x673143),8)),bugShin8=meshFrom(b=>cord(b,[[0,0,0],[.129,-.169,0],[.307,-.701,0]],[.051,.038,.002],ink8,8));
function spider8(a,y){
 let s=a.chief?1.59:.93,t=worldTime,r=model(a.x,y+(.408+.025*Math.sin(t*5)+(a.arc||0))*s,a.z,a.dir,s,s,s);
 draw(bug8,pose(r,0,0,0,a.special?.39:0),a.hit>0?[2,.33,.39]:white);
 for(let j of [-1,1])for(let i=0;i<4;i++){
 let p=(a.stride||0)*2.1+i*PI+j*1.57,lift=a.moving?Math.max(0,Math.sin(p))*.33:.012*Math.sin(t*4+p);
 let u=scaled7(pose(r,.143*j,0,(i-1.5)*.123,0,j*((1.5-i)*.66+(a.moving?.27*Math.cos(p):0)),j*lift),j,1,1);
 draw(bugArm8,u);draw(bugShin8,pose(u,.577,.279,0,0,0,-lift))
 }
}
const names8={boar:'Tusk boar',widow:'Briar widow',hart:'Thorn stag',drake:'Frost drake',wyrm:'Ember drake'};
function spawn8(o){
 if(o.kind!=='enemy'||o.trial||o.form||o.bandit11||o.id.startsWith('spar'))return;
 let b=zone8(o.x,o.z),table={cinder:['wyrm','widow','wyrm'],coast:['widow','boar','wyrm'],meadow:['boar','widow','hart'],grove:['widow','hart','boar'],summit:['drake','hart','drake'],highland:['boar','drake','hart']}[b];
 let i=Number(o.id.slice(-1));if(!table||i===3||i===1&&hash(o.x,o.z)<.43)return;
 o.form=table[(i+Math.floor(hash(o.z,o.x,7)*3))%3];o.species='beast';o.name=names8[o.form]
}
function special8(a,dt,d){
 if(!a.form)return false;
 let f=a.form,boar=f==='boar',spider=f==='widow',hart=f==='hart';
 a.powerCD=(a.powerCD||0)-dt;
 if(!a.special){
 if(a.powerCD>0||d>(hart?4:boar||spider?6.5:11)||d<1.8||!clearLine(a,P)||a.wind>0)return false;
 a.special={x:hart?a.x:P.x,z:hart?a.z:P.z,t:0,r:hart?3.6:boar?1.09:spider?1.41:1.91,hit:false};
 a.dir=bearing(a,P);a.task=hart?'Earth pulse':boar?'Rush':spider?'Leap':'Breath';
 }
 let q=a.special;q.t+=dt;let u=clamp((q.t-.82)/.47,0,1);
 if(!u)return true;
 if(boar||spider){
 let dist8=dist(a,q);
 if(dist8>.11){let scale=Math.min(1,dt*(spider?14:16)/dist8);moveEntity(a,(q.x-a.x)*scale,(q.z-a.z)*scale);a.stride=(a.stride||0)+dt*26;a.moving=true}
 a.arc=spider?.91*Math.sin(PI*u):0;
 }
 if(!q.hit&&(boar||u>.74)&&dist(P,boar||spider?a:q)<q.r&&clearLine(a,P)&&py-height(P.x,P.z)<1.08){
 q.hit=true;incoming(a)
 }
 if(u>=1){a.special=null;a.arc=0;a.powerCD=4.7;a.cd=1.12;a.release=.3}
 return true
}
function danger8(a){
 let q=a.special;if(!q)return;
 let y=height(q.x,q.z)+.12;
 draw(ringMesh,model(q.x,y,q.z,0,q.r,1,q.r),[1,.25,.12]);
 let k=q.r*clamp(q.t/1.19,.02,1);
 draw(ringMesh,model(q.x,y+.01,q.z,0,k,1,k),[1,.62,.16]);
 if(q.t<.82||['boar','widow'].includes(a.form))return;
 for(let i=0;i<21;i++){
 let f=(q.t*2.3+i/21)%1,v=TAU*i/21;
 let p=a.form==='hart'?[q.x+Math.sin(v)*k,y+f*.61,q.z+Math.cos(v)*k]:[mix(a.x,q.x,f)+.17*Math.sin(v),mix(height(a.x,a.z)+1.7,y,f)+.19*Math.cos(v),mix(a.z,q.z,f)];
 draw(rig.spark,model(...p,v,1.92,2.67,1.92),a.form==='drake'?[.39,.87,1]:[1,.55,.16])
 }
}
const swift8=meshFrom(b=>{
 oval8(b,0,0,0,.078,.073,.184,ink8);oval8(b,0,-.026,.054,.067,.066,.144,milk);
 oval8(b,0,.029,.138,.073,.071,.097,ink8);
 cord(b,[[0,.02,.207],[0,.013,.291]],[.031,.001],amber8);
 for(let j of [-1,1])b.tri([0,0,0],[.091*j,.03,-.333],[0,0,-.231],ink8,[0,1,0])
}),feathers8=meshFrom(b=>{
 for(let i=0;i<9;i++){
 let x=.102+i*.05,z=.093-.006*i*i;
 b.tri([0,0,.116],[x,.05,z],[x+.074,.053,z-.169],i%2?ink8:hex(0x313857),[0,1,0])
 }
}),fair8=meshFrom(b=>{
 for(let k of [-1,1]){
 let p=[.079,0,k*.05];
 for(let i=0;i<13;i++){
 let point=(i,f)=>{let a=i*TAU/13;return [.083+f*.071*Math.sin(a)+.019*Math.cos(a),.015,k*(.055+f*.07*Math.cos(a))]};
 b.tri(p,point(i,1),point(i+1,1),ink8,[0,1,0]);b.tri([.079,.012,k*.05],point(i,.84).map((v,j)=>j===1?.019:v),point(i+1,.84).map((v,j)=>j===1?.019:v),i%4?white:hex(0xffd6a9),[0,1,0])
 }
 }
}),bee8=meshFrom(b=>{oval8(b,0,0,0,.032,.03,.067,amber8);oval8(b,0,0,.04,.031,.031,.021,ink8);oval8(b,0,0,-.025,.031,.032,.017,ink8)});
let wild8=[];
function ecology8(dt){
 scuff8(dt);if(P.vault||arena)return;
 let zone=zone8(),land=zone!=='cinder'&&zone!=='coast';
 if(!land){wild8=[];return}
 let n=quality==='Performance'?3:6;
 for(let i=0;i<n;i++){
 let a=wild8[i];
 if(!a||dist(a,P)>34){
 let target=townNear(P.x,P.z),courtyard=target&&dist(P,target)<16;
 let x=P.x+(i%2?1:-1)*(3.3+i*1.31),z=P.z-3.65-i*2.21;
 if(courtyard&&i>=2){x=target.x+(i%2?1:-1)*12;z=target.z+6-i*2}
 if(blocked(x,z,.5)){x=P.x+Math.sin(i*8+worldTime)*13;z=P.z+Math.cos(i*8+worldTime)*13;if(blocked(x,z,.5))continue}
 a=wild8[i]={x,z,homeX:x,homeZ:z,phase:i*2.45,form:i%3===1?'deer':'hare',antler:!!(i%2),dir:i%2?-1.2:1.1,speed:0}
 }
 let d=dist(P,a);if(d<3.8||d<7&&Math.hypot(velX,velZ)>5)a.scare=2;
 a.scare=Math.max(0,(a.scare||0)-dt);let flight=a.scare>0,t=worldTime*.44+a.phase;
 let theta=flight?bearing(P,a):Math.atan2(a.homeX+Math.sin(t*.53)*4-a.x,a.homeZ+Math.cos(t*.67)*4-a.z);
 if(a.avoid>0){theta=a.aim;a.avoid-=dt}
 if(flight||a.speed>.1)a.dir+=angleDiff(theta,a.dir)*(1-Math.exp(-6*dt));a.speed=mix(a.speed,flight?4.42:Math.cos(t)>.33?.83:0,1-Math.exp(-5*dt));
 let dx=Math.sin(a.dir)*a.speed*dt,dz=Math.cos(a.dir)*a.speed*dt;
 if(blocked(a.x+dx*6,a.z+dz*6,.33)){a.aim=a.dir+1.91;a.avoid=.8;a.speed=0}
 else{a.x+=dx;a.z+=dz}
 a.moving=a.speed>.1;a.stride=(a.stride||0)+a.speed*dt*(a.form==='hare'?4.8:2.7)
 }
}
function wildlife8(){
 let o=skyState8(),t=worldTime;
 if(o.k===4||P.vault||arena)return;
 for(let a of wild8)if(a&&dist(a,P)<28){
 let y=floor7(a.x,a.z),r=a.form==='hare'?.29:.69;
 draw(shadowMesh,model(a.x,y+.019,a.z,a.dir,r*.59,1,r),[.42,.49,.58]);mammal8(a,y)
 }
 for(let i=0;i<(quality==='Performance'?13:28);i++){
 let bird=i<6,night=o.night;
 if(!bird&&(o.k===3||o.k===5||o.rain)||bird&&night)continue;
 let rad=bird?12+i*.83:2.21+i*.31,s=i*7.22+t*(bird?.46:.26);
 let x=Math.sin(s)*rad,z=Math.cos(s)*rad;let period=bird?56:24;x+=period*Math.round((P.x-x)/period);z+=period*Math.round((P.z-z)/period);
 if(!bird&&(mountainZone9(x,z)||Math.hypot(x-eye[0],z-eye[2])<1.72))continue;if(!bird){x+=Math.cos(i+t*1.32);z+=Math.sin(t+i)}
 let y=height(x,z)+(bird?5.84+i*.66+.51*Math.sin(s*2):1.43+.51*Math.sin(s*3)+.18*Math.sin(t*3.5+i));
 if(!bird&&night){let r=.49+.46*Math.sin(t*2+i);draw(rig.spark,model(x,y,z,0,r,r,r),[.96,1,.34]);continue}
 let root=pose(model(x,y,z,s+PI/2),0,0,0,0,0,.33*Math.cos(s));
 let bee=!bird&&i%4===0;
 if(bee||bird)draw(bird?swift8:bee8,root);
 let flap=bird?.28+.57*Math.sin(10*t+i)*Math.max(0,Math.cos(s*3)):.63+.79*Math.sin((bee?54:21)*t+i);
 for(let j of [-1,1])draw(bird?feathers8:fair8,scaled7(pose(root,0,0,0,0,0,j*flap),j*(bee?.39:1),1,bee?.35:1),bird||bee?white:i%2?[.24,.79,1]:[1,.55,.15])
 }
}
