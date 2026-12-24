function meshFrom(fn){let b=new MeshBuilder;fn(b);return b.mesh()}
const white=[1,1,1],gold=hex(0xd6ab60),iron=hex(0x647382),edge=hex(0xb6b6a4),hide=hex(0x44281d),black=hex(0x1b2028),cloth=hex(0x921e22);
function pose(parent,x,y,z,rx=0,ry=0,rz=0){
 let m=model(x,y,z,ry),cx=Math.cos(rx),sx=Math.sin(rx),cz=Math.cos(rz),sz=Math.sin(rz);
 if(rx||rz)m=mul(m,[cz,sz*cx,sz*sx,0,-sz,cz*cx,cz*sx,0,0,-sx,cx,0,0,0,0,1]);
 return mul(parent,m)
}
function pt(m,x=0,y=0,z=0){return [m[12]+m[0]*x+m[4]*y+m[8]*z,m[13]+m[1]*x+m[5]*y+m[9]*z,m[14]+m[2]*x+m[6]*y+m[10]*z]}
function ringSection(b,y,x,z,rx,rz,h,r2,c,n=12){
 for(let i=0;i<n;i++){let a=i*TAU/n,d=(i+1)*TAU/n;
 const p=(a,f)=>[x+rx*Math.cos(a)*mix(1,r2,f),y+h*f,z+rz*Math.sin(a)*mix(1,r2,f)];b.quad(p(a,0),p(a,1),p(d,1),p(d,0),c)}
}
const rig={
 chest:meshFrom(b=>{b.mat=5;ringSection(b,0,0,0,.185,.14,.27,1.44,iron);ringSection(b,.27,0,0,.267,.2,.15,.95,hex(0x728796));ringSection(b,.42,0,0,.255,.19,.11,.59,iron);
 for(let j=0;j<3;j++)ringSection(b,j*.071,0,0,.199+j*.017,.16+j*.014,.063,1.07,hex(0x51606c));
 for(let i of [-1,1]){b.tri([0,.12,.195],[i*.222,.409,.114],[0,.37,.239],hex(0x93a0aa));b.tri([0,.37,.239],[i*.222,.409,.114],[0,.47,.173],iron);
 b.box(i*.162,.42,0,.052,.05,.31,hide);b.sphere(i*.169,.42,.155,.032,.032,.02,gold,6,4)}
 b.cone(0,.49,0,.16,.15,.089,edge);b.cone(0,.572,0,.158,.158,.016,gold);}),
 hips:meshFrom(b=>{ringSection(b,-.19,0,0,.252,.18,.205,.78,black);ringSection(b,-.035,0,0,.218,.177,.09,1,hide);b.box(0,.009,.17,.12,.084,.032,gold);b.box(.21,-.045,.051,.115,.162,.14,hide);b.box(.221,-.02,.086,.125,.068,.093,hex(0x765436));b.box(.221,-.013,.14,.024,.026,.02,gold)}),
 upper:meshFrom(b=>{b.cone(0,-.328,0,.074,.097,.328,black);b.mat=5;for(let j=0;j<3;j++)b.cone(0,-.21+j*.065,0,.127+j*.013,.118+j*.014,.071,j===0?gold:iron,10);b.sphere(0,.002,0,.158,.131,.158,iron,10,5);b.cone(0,.048,0,.149,.142,.015,gold);}),
 fore:meshFrom(b=>{b.mat=5;b.sphere(0,0,0,.091,.098,.09,iron,8,5);b.cone(0,-.275,0,.062,.098,.225,iron);b.cone(0,-.254,0,.072,.074,.023,gold);b.cone(0,-.082,0,.101,.105,.026,edge);b.mat=0;b.sphere(0,-.319,0,.071,.103,.079,hide,8,5)}),
 thigh:meshFrom(b=>{b.cone(0,-.43,0,.084,.114,.45,black);b.mat=5;for(let i=0;i<3;i++)ringSection(b,-.105-i*.058,0,.025,.126,.128,.052,.97,iron,8)}),
 shin:meshFrom(b=>{b.cone(0,-.44,0,.068,.088,.414,hide);b.mat=5;b.sphere(0,0,.035,.103,.115,.104,iron,8,5);b.cone(0,-.332,0,.074,.107,.24,iron);b.cone(0,-.317,0,.083,.085,.03,edge);b.cone(0,-.118,0,.109,.109,.024,gold)}),
 boot:meshFrom(b=>{b.sphere(0,-.028,.054,.094,.083,.163,hide,8,5);b.box(0,-.088,.051,.18,.04,.285,black);b.mat=5;b.sphere(0,-.028,.152,.092,.063,.086,iron,8,4)}),
 head:meshFrom(b=>{b.sphere(0,0,0,.133,.164,.14,white,14,9);b.sphere(0,-.077,.035,.108,.105,.098,white,10,6);b.cone(0,-.04,.138,.023,.01,.077,hex(0xf1cdb5),6);for(let s of [-1,1])b.sphere(.131*s,-.01,0,.025,.045,.033,white,6,4)}),
 eyes:meshFrom(b=>{for(let s of [-1,1]){b.box(.053*s,.021,.13,.063,.012,.009,hide);b.box(.052*s,.001,.13,.038,.012,.012,black)}b.box(0,-.089,.132,.054,.009,.008,hex(0x8c5040))}),
 hair:meshFrom(b=>{b.sphere(0,.016,-.086,.141,.14,.105,white,10,7);b.sphere(0,.086,-.017,.155,.132,.159,white,12,7);
 for(let i=0;i<16;i++){let a=i*TAU/16,x=.13*Math.sin(a),z=.131*Math.cos(a)-.022,l=(z>.055?.075:.21)+hash(i,7)*.056;b.cone(x,.137-l,z,.007,.041,l,col(white,.63+.4*hash(i,2)),6)}}),
 cape:Array.from({length:5},(_,j)=>meshFrom(b=>{let p=(i,k)=>[(i-6)*(.044+(j+k)*.005),-.247*k+(j===4&&k?hash(i,8)*.041:0),Math.cos(i*1.56)*.032-.022*Math.sin(i*PI/12)];for(let i=0;i<12;i++){b.quad(p(i,0),p(i+1,0),p(i+1,1),p(i,1),col(white,.69+.3*hash(i,2)));if(j===4)b.quad(p(i,.88),p(i+1,.88),p(i+1,.94),p(i,.94),[1.6,2.7,2.1])}})),
 blade:meshFrom(b=>{b.mat=5;b.box(0,0,-.076,.039,.04,.39,hide);b.sphere(0,0,-.28,.047,.047,.065,gold,8,5);b.box(0,0,.118,.345,.052,.057,gold);b.sphere(0,0,.122,.068,.057,.075,iron,8,5);
 for(let i of [-1,1]){let a=[0,.025*i,.153],d=[0,.021*i,1.15];for(let k of [-1,1]){let z=[k*.055,0,.16],q=[k*.035,0,1.146];b.quad(a,z,q,d,k===i?edge:hex(0xd5e6ed));b.tri(d,q,[0,0,1.37],edge)}}}),
 arrow:meshFrom(b=>{b.mat=6;b.box(0,0,0,.034,.034,.86,white);b.box(0,0,.36,.095,.053,.1,white)}),
 mask:meshFrom(b=>{b.mat=5;b.sphere(0,0,0,.168,.216,.177,iron,10,6);b.box(0,0,.157,.216,.046,.035,black);b.box(0,-.068,.169,.06,.153,.038,gold);for(let i of [-1,1])b.cone(.144*i,.05,0,.06,.005,.218,gold,6)}),
 spark:meshFrom(b=>{b.mat=6;b.box(0,0,0,.03,.028,.107,white)})
};
function drawHuman(a,player=false){
 let {x,z}=a,y=a.y15??(player?py:height(x,z));if(!player&&a.family14&&a.age<3)return drawBaby14(a,y);let dir=player?playerYaw:a.dir,skin=player?htmlColor(P.skin):hex(a.phase<3?0xb47755:0xd2a482),hair=player?htmlColor(P.hair):hex(a.phase<2?0x302422:a.phase<4?0x8b5136:0x584433),tint=player?htmlColor(P.armor):hex(a.color);
 if(!player&&a.face10!=null){skin=hex(subjects[a.face10][8]);hair=hex(a.dye10)}
 let run=player?clamp(Math.hypot(velX,velZ)/5,0,1):a.moving?.82:0;
 let size=physique(a,player).s,ground=townNear(x,z),lift=ground&&Math.abs(ground.x-x)<13.9&&Math.abs(ground.z-z)<11.8?.07:0;let base=model(x,y+(player&&studio6()?0:lift),z,dir,size,size,size),bones=gait(a,base,run,a.stride||0,player),detail=player||dist(P,a)<(soft?8:quality==='High'?23:quality==='Balanced'?18:11)||a.boss;
 let coat=tint.map(n=>.49+n),flesh=a.hit>0?[1.55,.53,.43]:coat;
 if(scene12?.sit)sitRig15(a,base,bones);else if(scene12?.gesture)link15(scene12,bones,player);if(player)playerBones=bones;
 if(detail&&(player||a.field17!=null))dress17(a,bones,player);
 if(a.watch18&&a!==buddy){draw(watchPike18,model(a.x+a.watch18*.39,y,a.z+.23,0))}
 if(player||a.kind==='npc'&&a.role!=='Camp marshal')dressed(a,bones,player,coat,hair,skin);else if(detail)upgradeHuman(a,bones,player,coat,hair,skin,flesh);else{draw(rig.hips,bones.hips);draw(rig.chest,bones.spine,flesh);
 if(a.boss||P.realm==='abyss'&&a.kind==='enemy')draw(armory.devil,bones.neck);if(a.boss)for(let j of [-1,1])draw(armory.wing,mul(pose(bones.spine,.122*j,.31,-.23,0,j*(.43+.25*Math.sin(worldTime*2)),j*(a.enraged?.25:-.51)),model(0,0,0,0,j,1,1)));if(player&&P.helm==='Crown')draw(armory.crown,bones.neck);if(player&&P.helm==='Knight')draw(armory.helm,bones.neck);else if(a.kind==='enemy')draw(rig.mask,bones.neck);else{draw(rig.head,bones.neck,skin);draw(rig.hair,bones.neck,hair);draw(rig.eyes,bones.neck)}
 for(let [th,sh,foot] of bones.legs){draw(rig.thigh,th,coat);draw(rig.shin,sh,coat);draw(rig.boot,foot)}
 for(let [u,f] of bones.arms){draw(rig.upper,u,flesh);draw(rig.fore,f,coat)}
 }
 if(player){
 let s=lookSlots();if(scene12)return;if(!studio6()&&!water9()&&work10)drawTool10(bones);else if((studio6()&&!lab7.unarmed||!studio6()&&(!water9()||P.road.mounted))){
 let w=P.life.wear[2];if(!studio6())bones.blade=transfer10(bones);if(w>=0&&!['Ranger','Arcanist'].includes(P.classId))draw(garments9[w].weapon,bones.blade);
 else draw(roleArms[P.classId][s[0]],bones.blade,w>=0?hex(realms9[w].trim).map(x=>.48+x):white);
 if(P.kit.rune){
 let v=P.classId==='Ranger'?[0,.13,.082]:[0,0,P.classId==='Vanguard'?.16:.713],r=.043+.008*Math.sin(worldTime*4);
 draw(rig.spark,mul(pose(bones.blade,...v,0,worldTime*2),model(0,0,0,0,1.6+r,1.5,1.5)),aura6())
 }
 }if(s[5]){
 let dye=htmlColor(P.cape),v=[null,[.16,.52,.42],[.16,.32,.68],[.49,.075,.26],[.87,.17,.18]][s[5]];
 cloak(bones,a,true,studio6()?bones.v:run,v.map((x,i)=>x*.64+dye[i]*.62))
 }
 return
 }
 if(a.kind==='enemy'||a.role==='Camp marshal'||a===buddy)draw(rig.blade,bones.blade);
 if(a.kind==='npc'&&a.role!=='Camp marshal')return;
 if(detail){cloak(bones,a,false,run,tint);return}let mantle=pose(bones.spine,0,.47,-.214,.26+run*.49,0,0);
 for(let i=0;i<5;i++){mantle=pose(mantle,0,i?-.241:0,0,i===0?0:-.052+.046*Math.sin(worldTime*4-i+a.x)+.09*run*Math.cos(a.stride-i),.021*Math.sin(worldTime*3+i),.02*Math.sin(worldTime*2+i));draw(rig.cape[i],mantle,player?htmlColor(P.cape):tint);if(player&&i===1)draw(armory.crest,pose(mantle,0,-.134,0))}
}
let playerBones=null;

const dummyMesh=meshFrom(b=>{b.mat=3;for(let i=0;i<4;i++)b.cone(0,1.018+i*.229,0,.47,.47,.048,hide,14);b.cone(0,0,0,.39,.23,.25,hide);b.cone(0,0,0,.17,.15,2.5,hex(0x81603c));b.mat=9;b.cone(0,.95,0,.45,.45,.95,hex(0xba9559),18);
 for(let j=0;j<68;j++){let a=j*TAU/68;let x=Math.cos(a),z=Math.sin(a);
 cord(b,[[.452*x,.94-hash(j,19)*.11,.452*z],[.459*x,1.33,.459*z],[.452*x,1.89+.085*hash(j,4),.452*z]],.019,col(hex(0xbf8748),.76+.44*hash(j,13)),4)}
 for(let j=0;j<4;j++)b.cone(0,1+j*.277,0,.48,.48,.043,hex(0x45291f),19);
 b.mat=3;b.box(0,1.4,0,1.4,.12,.12,hex(0x8a6542));b.sphere(0,2.08,0,.28,.32,.28,hex(0xd6b780));b.mat=0;for(let j=0;j<4;j++)b.sphere(0,1.46,.435+j*.015,.303-j*.075,.303-j*.075,.031,j%2?hex(0xf4d7a4):hex(0xac3924),12,6);});
const beastMesh=meshFrom(b=>{b.sphere(0,.65,0,.5,.47,.95,[.8,.8,.8]);b.sphere(0,.95,.85,.4,.4,.45,[.85,.85,.85]);b.cone(-.26,1.15,.9,.15,0,.46,[.7,.7,.7],6);b.cone(.26,1.15,.9,.15,0,.46,[.7,.7,.7],6);for(let x of [-.33,.33])for(let z of [-.55,.5])b.cone(x,0,z,.13,.18,.7,[.63,.63,.63],6);b.sphere(0,.85,-1,.14,.15,.45,[.65,.65,.65]);});
const oreMesh=meshFrom(b=>{b.mat=4;b.sphere(0,.25,0,.8,.5,.7,[.47,.52,.56],13,8);
 for(let i=0;i<11;i++){
 let a=i*2.39,x=.46*Math.sin(a),z=.43*Math.cos(a),h=.81+hash(i,5)*.72;
 b.mat=5;cord(b,[[x*.47,.41,z*.47],[x,h*.85,z],[x*1.3,h,z*1.3]],[.18,.125,.004],hex(i%2?0x388fa9:0x79d9e9),5);
 b.mat=6;cord(b,[[x+.042,h*.85,z+.09],[x*1.3,h,z*1.3]],[.019,.004],hex(0xa5f2fb),4)
 }});
const ringMesh=meshFrom(b=>{b.mat=6;for(let i=0;i<28;i++){let a=i*TAU/28,q=(i+1)*TAU/28;b.quad([Math.sin(a)*.95,0,Math.cos(a)*.95],[Math.sin(q)*.95,0,Math.cos(q)*.95],[Math.sin(q),0,Math.cos(q)],[Math.sin(a),0,Math.cos(a)],[1,.73,.3],[0,1,0])}});
const shadowMesh=meshFrom(b=>{for(let i=0;i<16;i++){let a=i*TAU/16,q=(i+1)*TAU/16;b.tri([0,0,0],[Math.sin(a),0,Math.cos(a)],[Math.sin(q),0,Math.cos(q)],[.22,.25,.21],[0,1,0])}});
function htmlColor(s){return hex(parseInt(s.replace('#',''),16))}
