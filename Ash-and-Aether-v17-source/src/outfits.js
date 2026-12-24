// Models in local joint coordinates. All slots share the existing skeleton.
const finishes=[
 [0xe8d4aa,0x5b3526,0x4b3a34,0xc69452,0x373a47],
 [0x357566,0x74422d,0x19323b,0xe1ad58,0x6bede2],
 [0x44648c,0x27364f,0x9eafcb,0xf0c36d,0x65eaff],
 [0x512340,0x291b34,0x221b38,0xd16946,0xff4531],
 [0xe9e4d6,0x202645,0xffe5ae,0xe8a242,0xffdb55]
].map(p=>p.map(hex));
function gem6(b,x,y,z,r,t){
 b.mat=5;oval(b,x,y,z,r,r*1.36,r*.54,finishes[t][3],10,5);
 b.mat=6;oval(b,x,y,z+.29*r,r*.67,r,r*.45,finishes[t][4],6,4)
}
function seam6(b,p,r,tone,mat=9){b.mat=mat;cord(b,p,r,tone,7)}
function kit6(t){
 const [fabric,dark,metal,trim,light]=finishes[t],plate=t>=2;
 return {
 top:meshFrom(b=>{
 b.mat=t?9:10;
 loft(b,[[-.053,.2,.139],[-.046,.21,.144],[-.025,.182,.132],[.019,.176,.125],[.05,.186,.134],[.084,.169,.123],[.205,.19,.135],[.303,.223,.151],[.397,.245,.136],[.447,.254,.119],[.478,.179,.107],[.51,.098,.089],[.514,.068,.064]],(i,j)=>col(fabric,[.7,.95,.63,.67,.96,.8,.95,1,1,.97,.93,.87,.76][j]),36,(p,a,j)=>{
 let u=.005*Math.cos(9*a+j*.14)+.003*Math.cos(15*a+j*.29);if(j>=3&&j<=5)p[1]+=.008*Math.cos(a*4+j);
 if(j<9){p[0]+=Math.sin(a)*u;p[2]+=Math.cos(a)*u;p[1]+=.009*Math.sin(4*a+.74*j)}
 if(j>9)p[1]-=Math.pow(Math.max(0,Math.cos(a)),8)*(j===12?.052:.028);
 return p
 });
 for(let i of [-1,1]){
 seam6(b,[[i*.105,.498,-.055],[i*.113,.487,.042],[i*.081,.454,.112],[0,.326,.161]],.009,dark);
 for(let k=0;k<3;k++)seam6(b,[[i*(.051-k*.01),.423-.028*k,.147],[-i*(.04-k*.01),.393-.028*k,.159]],.0035,dark);
 if(t===1){
 seam6(b,[[i*.167,.46,.08],[i*.18,.39,.111],[i*.097,.22,.142],[-i*.092,.03,.135]],.023,dark);
 gem6(b,i*.165,.38,.14,.018,t)
 }
 }
 if(t===1){
 b.mat=10;loft(b,[[.383,.222,.16],[.466,.169,.141],[.518,.129,.125],[.55,.115,.116]],fabric,26,(p,a,j)=>{p[1]-=(j?1:2)*.031*Math.cos(a*2);return p})
 }
 }),
 cover:bind7(b=>{
 b.mat=t?9:10;
 loft(b,[[-.053,.2,.139],[-.046,.21,.144],[-.025,.182,.132],[.019,.176,.125],[.05,.186,.134],[.084,.169,.123],[.205,.19,.135],[.303,.223,.151],[.397,.245,.136],[.447,.254,.119],[.478,.179,.107],[.51,.098,.089],[.514,.068,.064]],(i,j)=>col(fabric,[.7,.95,.63,.67,.96,.8,.95,1,1,.97,.93,.87,.76][j]),36,(p,a,j)=>{
 let u=.005*Math.cos(9*a+j*.14)+.003*Math.cos(15*a+j*.29);if(j>=3&&j<=5)p[1]+=.008*Math.cos(a*4+j);
 if(j<9){p[0]+=Math.sin(a)*u;p[2]+=Math.cos(a)*u;p[1]+=.009*Math.sin(4*a+.74*j)}
 if(j>9)p[1]-=Math.pow(Math.max(0,Math.cos(a)),8)*(j===12?.052:.028);
 return p
 });
 for(let i of [-1,1]){
 seam6(b,[[i*.105,.498,-.055],[i*.113,.487,.042],[i*.081,.454,.112],[0,.326,.161]],.009,dark);
 for(let k=0;k<3;k++)seam6(b,[[i*(.051-k*.01),.423-.028*k,.147],[-i*(.04-k*.01),.393-.028*k,.159]],.0035,dark);
 if(t===1){
 seam6(b,[[i*.167,.46,.08],[i*.18,.39,.111],[i*.097,.22,.142],[-i*.092,.03,.135]],.023,dark);
 gem6(b,i*.165,.38,.14,.018,t)
 }
 }
 if(t===1){
 b.mat=10;loft(b,[[.383,.222,.16],[.466,.169,.141],[.518,.129,.125],[.55,.115,.116]],fabric,26,(p,a,j)=>{p[1]-=(j?1:2)*.031*Math.cos(a*2);return p})
 }
 },y=>smooth(clamp((.24-y)/.23,0,1))),
 belt:meshFrom(b=>{
 b.mat=9;
 loft(b,[[-.064,.217,.163],[-.05,.222,.167],[.018,.213,.157],[.026,.208,.153]],(i,j)=>col(dark,j===0?.5:j===2?.83:1),30);
 b.mat=5;b.box(0,-.018,.17,.096,.082,.019,trim);b.box(0,-.018,.182,.067,.052,.011,dark);b.box(.013,-.018,.189,.048,.008,.01,trim);
 for(let i of [-1,1]){
 b.mat=9;b.box(i*.118,-.019,.143,.023,.094,.031,dark)
 }
 b.mat=9;oval(b,.191,-.079,.067,.073,.092,.08,dark,14,9);
 b.mat=5;oval(b,.202,-.067,.143,.014,.015,.008,trim);
 if(t){for(let k=0;k<5;k++)oval(b,-.044-k*.029,-.021,.167-.005*k,.007,.007,.008,trim)}
 }),
 sleeve:meshFrom(b=>{
 b.mat=10;
 loft(b,[[-.298,.064,.07],[-.264,.074,.077],[-.214,.076,.081],[-.193,.093,.097],[-.105,.096,.096],[-.026,.108,.099],[.013,.099,.089],[.049,.076,.075],[.074,.001,.001]],fabric,24,(p,a,j)=>{p[1]+=.009*Math.sin(4*a+.33*j);return p});
 loft(b,[[-.267,.079,.085],[-.248,.089,.091],[-.237,.086,.089],[-.212,.094,.097],[-.202,.087,.088]],(i,j)=>col(t?dark:fabric,j%2?.74:.93),19)
 }),
 arm:meshFrom(b=>{
 oval(b,0,-.006,0,.069,.074,.071,white,16,10);
 loft(b,[[-.317,.044,.047],[-.248,.049,.049],[-.131,.067,.068],[-.069,.074,.073],[-.024,.066,.067],[.012,.061,.057]],white,20)
 }),
 hand:meshFrom(b=>{
 oval(b,0,-.325,.006,.044,.064,.052,white,15,10);
 for(let k=0;k<4;k++)oval(b,-.019,-.359,.042-.022*k,.032,.032,.014,col(white,.97-.036*k),10,6);
 oval(b,.026,-.321,.041,.022,.034,.022,col(white,.92))
 }),
 cuff:meshFrom(b=>{
 b.mat=plate?5:9;
 loft(b,[[-.297,.054,.054],[-.28,.061,.062],[-.252,.058,.059],[-.122,.08,.079],[-.061,.083,.083],[-.043,.089,.089]],(i,j)=>j===0||j===4?trim:plate?metal:dark,19);
 for(let k=0;k<3;k++){
 let y=-.146-k*.041,r=.082-.006*k;
 loft(b,[[y,r,r],[y+.017,r,r]],k===1&&t>=3?light:dark,18,(p,a)=>{p[1]+=.026*Math.cos(a);return p})
 }
 }),
 shin:meshFrom(b=>{
 b.mat=9;let hide=t?dark:hex(0x553a30);
 
 loft(b,[[-.45,.069,.07],[-.37,.073,.071],[-.354,.08,.08],[-.325,.073,.077],[-.24,.093,.092],[-.158,.094,.098]],(i,j)=>j>4?obsidian:col(hide,.74+.23*(j%2)),22);
 loft(b,[[-.23,.096,.101],[-.21,.105,.108],[-.171,.103,.107],[-.159,.099,.101]],hide);
 for(let k=0;k<3;k++){
 let y=-.336+.044*k,r=.081+.007*k;
 loft(b,[[y,r,r],[y+.014,r+.001,r+.001]],t?trim:hex(0x77543c),18,(p,a)=>{p[1]+=.014*Math.sin(a);return p})
 }
 }),
 shoe:meshFrom(b=>{
 b.mat=9;loft(b,[[-.119,.001,.002,.061],[-.112,.078,.157,.068],[-.089,.079,.16,.071],[-.067,.082,.158,.071],[-.04,.078,.137,.051],[-.014,.071,.108,.029],[.025,.068,.08],[.052,.071,.073]],(i,j)=>j<=1?hex(0x221c20):t?dark:leather,24);
 for(let k=0;k<3;k++)seam6(b,[[-.06,-.028-.011*k,.08+.028*k],[0,.004-.013*k,.086+.028*k],[.06,-.028-.011*k,.08+.028*k]],.005,t?trim:hex(0x95654b))
 }),
 shoulder:meshFrom(b=>{
 b.mat=5;for(let i=0;i<(t===4?4:3);i++){
 let y=-.162+.066*i,r=.113+.014*i;
 loft(b,[[y,r,r],[y+.017,r+.002,r+.003],[y+.053,r-.004,r],[y+.108,r*.58,r*.59],[y+.123,.001,.001]],(k,j)=>j===0?trim:j===1?metal:dark,18,(p,a)=>{p[1]+=.021*Math.cos(2*a);return p})
 }
 if(t>=3)for(let j=0;j<3;j++){
 let x=.066+.031*j;
 seam6(b,[[x*.7,.008,.051-j*.064],[x+.062,.082,.049-j*.077],[x+.121,.166+.029*j,.034-j*.096]],[.045,.037,.001],j===1?trim:metal,5)
 }
 gem6(b,0,.003,.144,.042,t)
 }),
 head:meshFrom(b=>{
 if(t===1){
 b.mat=10;loft(b,[[.017,.118,.132],[.027,.12,.138],[.054,.119,.139],[.063,.116,.133]],fabric,30,(p,a)=>{p[1]-=.008*Math.cos(a*3);return p})
 }else{
 b.mat=5;loft(b,[[.037,.132,.149],[.059,.133,.149],[.068,.131,.146]],trim,32,(p,a,j)=>{p[1]-=.022*Math.cos(a*4)*(1-.2*j);return p});
 for(let k of [-1,1])for(let j=0;j<3;j++)seam6(b,[[k*.09,.048,.106],[k*.149,.106,-.009*j],[k*(.183-.013*j),.151+j*.026,-.053-.029*j]],[.022,.024,.001],j===1?trim:metal,5)
 }
 gem6(b,0,.038,.146,.022,t)
 }),
 plate:meshFrom(b=>{
 for(let i of [-1,1]){
 for(let j=0;j<3;j++)seam6(b,[[0,.214+.031*j,.204],[i*.117,.258+.037*j,.19],[i*.221,.369+.027*j,.12]],[.008,.014,.006],j===1?light:trim,j===1?6:5);
 seam6(b,[[i*.192,.451,.094],[i*.133,.415,.163],[0,.297,.216]],.014,trim,5);
 }
 gem6(b,0,.337,.234,.05,t)
 })
 }
}
const plainHips6=meshFrom(b=>{b.mat=9;oval(b,0,-.063,0,.212,.124,.148,obsidian,22,12)});
const wardrobeModels=finishes.map((_,i)=>kit6(i));
function dressed(a,bones,player,coat,hair,skin){
 let {spine,hips,neck,legs,arms,cfg,breath}=bones;
 let owner=player?P:a,near=player||dist(a,P)<(soft?6:13);
 let width=cfg.wide,depth=cfg.waist**.61,leg=cfg.limb**.53,arm=cfg.limb**.74;
 spine=scaled7(spine,width,1,depth*(1+breath*.023));
 hips=scaled7(hips,cfg.waist,1,depth);
 let ids=player?lookSlots():a.watch18?[0,2,1,1,0,0]:[0,a.role==='Forgekeeper'||a.role==='Merchant'?1:0,0,1,0,0];
 let [,t,h,f,c,b]=ids,top=wardrobeModels[t],gloves=wardrobeModels[h],boots=wardrobeModels[f];
 let colors=player?htmlColor(P.armor):hex(a.color),fitted=feminineBody14(a,player)&&t<2?tailored14[t]:null;
 let tone=colors.map((v,i)=>!player&&a.woman10?.36+v*1.1:.64+v*.58);
 if(t<2){
 if(near)skinPart7(owner,4,fitted?.cover||top.cover,spine,hips,0,tone);else draw(fitted?.top||top.top,spine,tone);draw(top.belt,hips);draw(plainHips6,hips);
 }else{
 let metal=t===2?[.66,.91,1.18]:t===3?[.46,.27,.46]:[1.57,1.31,1.02];
 draw(bespoke.torso,spine,metal.map((v,i)=>v*tone[i]));draw(bespoke.belt,hips,metal);
 if(t>2)draw(top.plate,spine)
 }
 if(a.watch18&&a!==buddy||player&&P.helm==='Knight'&&!c&&!(modal==='inventory'&&slot6===4&&fit6===0))draw(armory.helm,neck);else showPerson(a,neck,player,hair,skin);
 if(c)draw(wardrobeModels[c].head,scaled7(neck,.91,.94,.94));
 
 for(let k=0;k<2;k++){
 let [th,sh,foot]=legs[k],upper=scaled7(th,leg,1,leg),lower=scaled7(sh,leg,1,leg);
 if(near){
 skinPart7(owner,k,trousers7,upper,lower,.427,t===0?[1.14,1.09,1]:white);
 if(t||k===0)draw(thighStrap7,pose(upper,0,[.009,.008,.006,.006,.005][t],-.003))
 }else{draw(legwear.upper,upper);draw(filler7,lower)}
 if(f<2){draw(boots.shin,lower);draw(boots.shoe,scaled7(foot,leg**.55,1,leg**.48))}
 else{let tt=f===3?[.5,.32,.61]:f===4?[1.56,1.32,1]:[.8,1,1.16];draw(legwear.shin,lower,tt);draw(legwear.boot,scaled7(foot,leg**.55,1,leg**.48),tt)}
 let [u,v]=arms[k],bicep=scaled7(u,arm,1,arm),forearm=scaled7(v,arm,1,arm);
 if(near)skinPart7(owner,2+k,armSkin7,bicep,forearm,.323,skin);
 else{draw(gloves.arm,pose(bicep,0,-.086,0),skin);draw(gloves.arm,forearm,skin)}
 draw(top.sleeve,sleeve15(a,player,k,bicep,fitted),tone);
 if(t>=2)draw(top.shoulder,scaled7(u,(k?1:-1)*arm**.6,1,arm**.6));
 if(h)draw(gloves.cuff,forearm);
 if(near)hands7(bones,k,player,h,skin);else draw(gloves.hand,v,h?finishes[h][1]:skin)
 }
 regalia9(a,bones,player);if(player&&(studio6()?!lab7.unarmed:gripping10()&&!work10)&&P.classId==='Vanguard'&&ids[0]>=2)draw(bespoke.shield,pose(arms[1][2],.085,.105,.07,guard?.7:.07,guard?.05:1.19,-.1))
}

function makeArms(role,t){
 return meshFrom(b=>{
 let [cloth,grip,blade,guard,rune]=finishes[t],wood=hex(0xa67143),rim=t?guard:leather;
 if(t===0)blade=wood;
 let edge=t===4?hex(0xffefb8):t>0?hex(0xc6e4ff):hex(0xcf9256);
 let rod=(pts,r,c,m=t?5:3)=>seam6(b,pts,r,c,m);
 let gripEnd=role==='Arcanist'?-.7:-.214;
 if(role==='Ranger'){
 for(let side of [-1,1]){
 let points=Array.from({length:18},(_,i)=>{let u=i/17;return [0,side*u*(.643+t*.056),.02-.274*u*u+.112*Math.sin(6*u)]});
 rod(points,points.map((_,i)=>.013+.024*Math.sin(i*PI/17)),blade);
 rod([points[17],[0,0,-.274]],.0035,linen,0);
 if(t)for(let i of [4,10,15])rod([points[i],points[i+1]],.046,guard);
 if(t>=2){
 rod([points[4],[0,.39*side,.224],points[11]],[.034,.042,.004],guard);
 rod([points[5],[0,.38*side,.191],points[9]],[.012,.016,.006],rune,6)
 }
 if(t>=3)for(let j=0;j<t-1;j++)rod([points[9+j],[.03,side*(.58+.07*j),.14],[.012,side*(.8+.07*j),.12]],[.035,.028,.001],j===1?rune:guard,j===1?6:5)
 }
 rod([[0,-.125,.017],[0,.125,.017]],.04,grip,9);return
 }
 rod([[0,0,gripEnd],[0,0,role==='Vanguard'?.14:.973]],.032,t?grip:wood,3);
 for(let i=0;i<8;i++)rod([[0,0,-.138+.034*i],[0,0,-.118+.034*i]],.036,i%2?leather:grip,9);
 if(t)for(let z of [gripEnd,.117,role==='Vanguard'?-.13:.774])rod([[0,0,z],[0,0,z+.042]],.048,guard);
 if(role==='Artificer'){
 let size=.129+.029*t;
 b.mat=t?5:3;b.box(0,0,.931,size*.92,size*1.82,size*1.13,blade);
 for(let s of [-1,1]){
 b.box(0,size*.91*s,.931,size*1.09,.052,size*1.32,rim);
 b.box(0,(size+.028)*s,.931,size*.93,.035,size*1.18,edge);
 if(t>=1){
 rod([[.108*s,0,.831],[.115*s,.086,.93],[.108*s,0,1.046],[.115*s,-.086,.93],[.108*s,0,.831]],.015,guard);
 b.mat=6;oval(b,s*size*.51,0,.935,.027,.059,.062,rune,7,5)
 }
 if(t>=1){
 for(let k of [-1,1]){
 let a=k*(size*.46+.006);
 rod([[a,0,.828],[a,s*size*.58,.92],[a,s*size*.76,.941],[a,s*size*.56,.97],[a,0,1.035]],.009,guard);
 rod([[a,0,.859],[a,s*size*.435,.93],[a,0,1.011]],.007,rune,6)
 }
 }
 if(t>=2)for(let j of [-1,1])rod([[j*.07,s*.104,1.01],[j*.104,s*.168,1.131],[j*.068,s*.188,1.23+.034*t]],[.044,.03,.002],guard)
 }
 }else if(role==='Vanguard'){
 let w=.047+.011*t;
 let pts=[[-w,0,.144],[0,.025,.144],[w,0,.144],[0,-.025,.144]];
 let tip=[0,0,1.29],v=pts.map(([x,y,z])=>[x*.81,y*.96,1.081]);
 b.mat=t?5:3;
 for(let i=0;i<4;i++){let j=(i+1)%4,c=i%2?edge:blade;b.quad(pts[i],pts[j],v[j],v[i],c);b.tri(v[i],v[j],tip,c)}
 for(let j of [-1,1]){
 rod([[0,0,.146],[.121*j,0,.131],[j*(.161+.023*t),0,.16+t*.02]],[.043,.027,.013],rim);
 if(t>=2)rod([[0,j*.029,.18],[0,j*.025,.82],[0,j*.013,1.14]],[.014,.009,.001],rune,6);
 if(t>=3)rod([[j*.12,0,.147],[j*.124,0,.297],[j*.074,0,.434]],[.035,.017,.001],guard)
 }
 }else{
 if(!t){rod([[0,0,.818],[0,.047,.98],[0,.029,1.182]],[.044,.063,.044],wood,3);return}
 for(let i of [-1,1]){
 rod([[0,0,.848],[.152*i,0,1.062],[.131*i,0,1.203],[.051*i,0,1.302]],[.037,.029,.023,.001],guard);
 if(t>=2)rod([[0,0,.889],[0,i*.126,1.067],[0,i*.09,1.245]],[.031,.021,.003],blade)
 }
 b.mat=6;oval(b,0,0,1.104,.092,.088,.13,rune,7,4)
 }
 if(t>=3)for(let i=0;i<4;i++){
 let x=.054*Math.sin(PI*.5*i),y=.054*Math.cos(PI*.5*i);
 rod([[x,y,.153],[x*1.33,y*1.33,.235],[x,y,.331]],[.018,.022,.002],rune,6)
 }
 })
}
const roleArms=Object.fromEntries(Object.keys(classDefs).map(c=>[c,finishes.map((_,i)=>makeArms(c,i))]));
