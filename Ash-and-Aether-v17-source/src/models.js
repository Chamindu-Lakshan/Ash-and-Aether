// Smooth sections with independent width, depth, centre and pitch.
function loft(b,rows,c,n=20,mod=null){
 let pts=rows.map(([y,rx,rz,z=0,x=0],j)=>Array.from({length:n},(_,i)=>{
 let a=i*TAU/n,p=[x+rx*Math.sin(a),y,z+rz*Math.cos(a)];
 return mod?mod(p,a,j):p
 }));
 function at(i,j){return pts[clamp(j,0,rows.length-1)][(i+n)%n]}
 let sides=pts.map((row,j)=>row.map((p,i)=>{
 let normal=unit(cross(sub(at(i+1,j),at(i-1,j)),sub(at(i,j+1),at(i,j-1))));
 return [p,normal,typeof c==='function'?c(i,j,p):c]
 }));
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){
 let k=(i+1)%n,A=sides[j][i],B=sides[j][k],C=sides[j+1][k],D=sides[j+1][i];
 for(let v of [A,B,C,A,C,D])b.v(...v)
 }
}
function cord(b,points,r,c,n=6){
 let last;
 for(let j=0;j<points.length;j++){
 let p=points[j],t=unit(sub(points[Math.min(j+1,points.length-1)],points[Math.max(0,j-1)])),a=unit(cross(t,Math.abs(t[2])>.93?[1,0,0]:[0,0,1])),v=cross(t,a),radius=Array.isArray(r)?r[j]:r;
 let row=Array.from({length:n},(_,k)=>{let f=k*TAU/n;return p.map((x,i)=>x+(a[i]*Math.cos(f)+v[i]*Math.sin(f))*radius)});
 if(last)for(let i=0;i<n;i++)b.quad(last[i],last[(i+1)%n],row[(i+1)%n],row[i],c);
 last=row
 }
}
function oval(b,x,y,z,w,h,d,c,n=12,m=8){
 loft(b,Array.from({length:m+1},(_,j)=>{let a=PI*(j/m-.5),f=Math.max(.001,Math.cos(a));return [y+h*Math.sin(a),w*f,d*f,z,x]}),c,n)
}
const brass=hex(0xc89853),steel=hex(0x677686),obsidian=hex(0x202834),leather=hex(0x45291f),linen=hex(0xd3bd9a);
const bespoke={
 skull:meshFrom(b=>{
 let face=[[-.166,.024,.037,.076],[-.157,.055,.068,.057],[-.128,.083,.09,.039],[-.091,.098,.105,.026],[-.057,.106,.118,.012],[-.024,.111,.125,.003],[.005,.11,.119,-.003],[.033,.112,.131,-.004],[.079,.114,.134,-.009],[.118,.104,.121,-.01],[.151,.078,.086,-.016],[.166,.018,.024,-.02]];
 loft(b,face,(i,j,p)=>col(white,j<2?.83:j===6?.81:1),32,(p,a,j)=>{
 if(p[2]>.03){p[2]+=.013*Math.sin(a)**2+(j===5?.007:0)*Math.cos(4*(a-.6));if(j===6)p[2]-=.006*Math.abs(Math.sin(a*3))}
 return p
 });
 loft(b,[[-.069,.008,.01,.124],[-.055,.019,.018,.137],[-.045,.016,.019,.14],[-.008,.011,.015,.122],[.024,.014,.008,.12]],white,14);
 for(let i of [-1,1]){
 oval(b,i*.109,-.031,-.003,.019,.038,.022,white);
 oval(b,i*.119,-.031,.005,.007,.024,.015,hex(0xb98574),8,5);
 oval(b,i*.014,-.056,.136,.011,.008,.01,hex(0xe6ccc0));
 oval(b,i*.011,-.061,.145,.005,.003,.004,hide,6,4)
 }
 loft(b,[[-.259,.088,.078,-.017],[-.18,.071,.075,-.021],[-.093,.07,.071,-.027]],col(white,.79),14)
 }),
 face:meshFrom(b=>{
 for(let i of [-1,1]){
 let x=i*.046;
 oval(b,x,-.001,.112,.024,.009,.009,hex(0xc6b9a1),12,6);
 oval(b,x,-.001,.121,.0079,.0081,.004,hex(0x495f55));
 oval(b,x,-.001,.124,.0048,.005,.0026,black,8,5);
 b.mat=6;oval(b,x+.002,.001,.126,.0018,.0018,.0018,white,6,4);b.mat=0;
 cord(b,[[i*.021,.001,.12],[x,.007,.123],[i*.071,.001,.112]],.0022,black);
 cord(b,[[i*.016,.018,.13],[i*.042,.024,.126],[i*.066,.025,.115],[i*.083,.017,.103]],[.005,.007,.005,.001],hex(0x392419));
 cord(b,[[0,-.091,.134],[i*.011,-.089,.135],[i*.037,-.094,.126]],[.004,.005,.001],hex(0x814639));
 cord(b,[[0,-.099,.135],[i*.016,-.098,.134],[i*.035,-.094,.126]],[.005,.004,.001],hex(0xb06e5c))
 }
 }),
 beard:meshFrom(b=>{
 for(let i=-18;i<=18;i++){let a=i/18*1.32,x=Math.sin(a)*.102,z=Math.cos(a)*.113+.016,y=-.12+Math.abs(a)*.06;
 cord(b,[[x,y+.016,z],[x*.94,y-.023,z+.006],[x*.74,y-.066-.021*hash(i,2),z+.006]],[.009,.014,.002],col(white,.69+.4*hash(i,4)),5)}
 for(let j of [-1,1])cord(b,[[.003*j,-.076,.137],[.026*j,-.079,.134],[.047*j,-.097,.119]],[.008,.009,.003],white)
 }),
 locks:[0,1,2].map(style=>meshFrom(b=>{
 oval(b,0,.093,-.012,.125,.093,.141,white,26,12);
 for(let i=0;i<58;i++){
 let a=i*TAU/58,r=hash(i,1),l=.104+.147*(1-Math.cos(a))*.5+(.037*r)+(style===1&&Math.cos(a)<.4?.205:0);
 let q=(ang,h,r)=>[Math.sin(ang)*r,h,Math.cos(ang)*r*1.09-.024];
 let s=q(a+.23,.158,.068),m=q(a,.102,.128),p=q(a-.06,.151-l,.119);
 if(Math.cos(a)>.57){p[1]=.078-.031*r;p[0]-=.046*(style===2?-1:1);p[2]+=.019}
 if(style===2){p[1]=Math.max(p[1],.025);m[1]+=.031;p[2]-=.017}
 cord(b,[[-.034,.171,-.012],s,m,p],[.014,.019,.017,.0015],col(white,.59+.6*hash(i,9)),5)
 }
 if(style===2){oval(b,0,.142,-.136,.075,.074,.084,white);b.mat=5;b.cone(0,.111,-.132,.077,.08,.017,brass,14)}
 })),
 torso:meshFrom(b=>{
 b.mat=5;
 loft(b,[[-.034,.197,.134],[.046,.181,.129],[.16,.187,.135],[.23,.211,.157],[.318,.238,.178],[.401,.244,.156],[.443,.233,.132],[.492,.132,.102],[.502,.103,.098]],steel,28,(p,a,j)=>{p[2]+=Math.max(0,Math.cos(a))**12*.037;return p});
 for(let j=0;j<4;j++){
 let y=.052+j*.046,r=.192+j*.006;
 loft(b,[[y,r,.146+j*.007],[y+.009,r+.006,.15+j*.007],[y+.048,r-.003,.144+j*.007]],(i,k)=>k===0?brass:steel,22,(p,a)=>{p[1]-=.034*Math.max(0,Math.cos(2*a));return p})
 }
 for(let i of [-1,1]){
 let a=[[.206*i,.42,.099],[.154*i,.38,.158],[.099*i,.343,.17],[0,.251,.208]];
 cord(b,a,.013,brass);
 cord(b,a.map(([x,y,z])=>[x,y+.026,z+.006]),.005,edge);
 for(let j=1;j<4;j++)oval(b,i*(.2-.048*j),.46-.047*j,.155+j*.015,.009,.009,.009,brass,7,4);
 }
 for(let j=0;j<3;j++){let r=.165-.011*j;b.cone(0,.446+j*.031,-.009,r,r-.007,.033,j===2?brass:obsidian,20)}
 b.mat=0;for(let i of [-1,1])cord(b,[[.18*i,.38,.142],[.179*i,.471,.074],[.17*i,.48,-.073],[.16*i,.353,-.161]],.022,leather);
 b.mat=5;oval(b,0,.35,.214,.037,.056,.014,brass,12,6);oval(b,0,.35,.226,.019,.033,.009,hex(0x3d857c))
 }),
 shoulder:meshFrom(b=>{
 b.mat=9;loft(b,[[-.337,.061,.064],[-.25,.076,.076],[-.13,.091,.086],[0,.095,.086]],obsidian,12);
 b.mat=5;for(let j=0;j<3;j++){
 let y=-.204+.062*j,r=.114+.012*j;
 loft(b,[[y,r,r*1.08],[y+.012,r+.002,r*1.09],[y+.06,r-.004,r*.99],[y+.092,r-.017,r*.96]],(i,k)=>k<1?brass:steel,18,(p,a)=>{p[1]+=.02*Math.cos(2*a);return p});
 }
 loft(b,[[-.031,.159,.162],[-.018,.16,.166],[.039,.149,.148],[.088,.104,.106],[.114,.06,.069],[.119,.003,.005]],(i,j)=>j===0||j===4?brass:steel,24);
 for(let i=0;i<14;i++){let a=TAU*i/14;oval(b,.157*Math.sin(a),.009,.162*Math.cos(a),.009,.01,.01,brass,6,4)}
 }),
 bracer:meshFrom(b=>{
 b.mat=5;oval(b,0,-.015,-.018,.086,.086,.088,steel);
 loft(b,[[-.275,.061,.059],[-.26,.069,.062],[-.223,.061,.059],[-.135,.076,.075],[-.084,.092,.094],[-.069,.095,.095]],(i,j)=>j===0||j===4?brass:steel,14);
 for(let j=0;j<4;j++)b.cone(0,-.258+.036*j,0,.069+.004*j,.068+.004*j,.012,leather,14);
 b.mat=9;oval(b,0,-.316,.001,.056,.087,.059,leather);
 for(let j=0;j<4;j++){let y=-.292-.023*j;oval(b,0,y,.048,.052,.015,.035,leather,8,4);b.mat=5;oval(b,0,y,-.046,.059,.014,.028,steel,8,4)}
 oval(b,.044,-.29,.036,.023,.04,.035,leather)
 }),
 belt:meshFrom(b=>{
 b.mat=9;loft(b,[[-.205,.222,.163],[-.108,.217,.152],[.015,.194,.144]],obsidian,22);
 b.cone(0,-.053,0,.221,.213,.081,leather,20);
 for(let i of [-1,1]){
 b.mat=0;b.box(.224*i,-.089,.047,.085,.129,.136,leather);b.box(.226*i,-.066,.084,.091,.071,.081,hex(0x6d4731));
 b.mat=5;b.box(.227*i,-.071,.126,.023,.021,.008,brass);
 for(let j=0;j<3;j++){let x=i*(.116+.014*j);b.box(x,-.092-.046*j,.137,.119,.05,.026,steel);b.box(x,-.112-.046*j,.155,.12,.007,.01,brass)}
 }
 b.box(0,-.012,.156,.099,.069,.036,brass);b.box(0,-.012,.178,.069,.045,.012,leather)
 }),
 shield:meshFrom(b=>{
 let outline=[[0,.378],[.28,.281],[.26,-.14],[.16,-.365],[0,-.509],[-.16,-.365],[-.26,-.14],[-.28,.281]];
 for(let j=0;j<8;j++){
 let p=(k,r,z)=>[outline[k%8][0]*r,outline[k%8][1]*r,z];
 b.mat=5;b.quad(p(j,1,0),p(j+1,1,0),p(j+1,.89,.024),p(j,.89,.024),brass);
 b.mat=0;b.tri(p(j,.89,.024),p(j+1,.89,.024),[0,0,.086],j%2?hex(0x423638):hex(0x6c2d32));
 b.mat=5;oval(b,...p(j,.937,.021),.014,.014,.014,edge,6,4)
 }
 b.box(0,-.033,.086,.026,.608,.02,brass);b.box(0,.089,.089,.354,.022,.021,brass);oval(b,0,.042,.083,.084,.084,.043,steel)
 })
};
function upgradeHuman(a,bones,player,coat,hair,skin,flesh){
 let {spine,hips,neck,legs,arms}=bones;
 draw(bespoke.belt,hips);draw(bespoke.torso,spine,flesh);
 if(a.boss||P.realm==='abyss'&&a.kind==='enemy')draw(armory.devil,neck);
 if(a.boss)for(let j of [-1,1])draw(armory.wing,mul(pose(spine,.122*j,.31,-.23,0,j*(.35+.23*Math.sin(worldTime*3)),j*(a.enraged?.24:-.41)),model(0,0,0,0,j,1,1)));
 if(player&&P.helm==='Knight')draw(armory.helm,neck);
 else if(a.kind==='enemy')draw(rig.mask,neck);
 else{
 showPerson(a,neck,player,hair,skin);
 if(player&&P.helm==='Crown')draw(armory.crown,mul(neck,model(0,-.01,0,0,.81,.88,.84)))
 }
 for(let [th,sh,foot] of legs){draw(legwear.upper,th,coat);draw(legwear.shin,sh,coat);draw(legwear.boot,foot,coat)}
 for(let [u,f] of arms){draw(bespoke.shoulder,mul(u,model(0,0,0,0,.83,1,.91)),flesh);draw(bespoke.bracer,f,coat)}
 if(player&&P.classId==='Vanguard'||a.role==='Camp marshal'||a.trial&&!a.boss)draw(bespoke.shield,pose(arms[1][2],.085,.105,.07,guard&&player?.7:.07,guard&&player?.05:1.19,-.1))
}
const legwear={
 upper:meshFrom(b=>{
 b.mat=9;
 loft(b,[[-.43,.077,.078],[-.4,.085,.094],[-.36,.091,.106],[-.33,.086,.098],[-.27,.107,.115],[-.17,.117,.136],[-.089,.126,.131],[-.026,.115,.114],[.045,.086,.091]],obsidian,22,(p,a,j)=>{p[1]+=.011*Math.sin(3*a+j);return p});
 for(let j of [0,1]){
 let y=-.284+j*.046;
 loft(b,[[y,.11+j*.008,.124+j*.006],[y+.025,.114+j*.008,.126+j*.008]],leather,20,(p,a)=>{p[1]-=.026*Math.cos(a);return p})
 }
 b.mat=5;
 for(let j of [0,1])oval(b,0,-.287+j*.049,.124,.022,.014,.005,brass,10,5)
 }),
 shin:meshFrom(b=>{
 b.mat=9;
 loft(b,[[-.45,.065,.067],[-.39,.077,.078],[-.34,.071,.074],[-.28,.075,.085],[-.19,.099,.103,-.012],[-.12,.102,.103,-.012],[-.057,.093,.091],[-.02,.081,.08],[.023,.086,.08]],leather,24);
 b.mat=5;
 loft(b,[[-.35,.076,.082],[-.338,.079,.087],[-.323,.078,.086],[-.192,.104,.111,-.012],[-.115,.107,.106,-.009],[-.089,.109,.11,-.006],[-.079,.11,.11]],(i,j)=>j===1||j===5?brass:steel,26,(p,a,j)=>{p[2]+=.02*Math.max(0,Math.cos(a))**9;p[1]+=.018*Math.cos(a);return p});
 oval(b,0,-.005,0,.097,.092,.094,obsidian,18,10);
 oval(b,0,-.011,.071,.095,.099,.057,steel,22,14);
 for(let k of [-1,1])oval(b,k*.078,-.009,.104,.008,.009,.008,brass,9,5)
 }),
 boot:meshFrom(b=>{
 b.mat=9;
 loft(b,[[-.108,.067,.143,.061],[-.091,.081,.169,.07],[-.07,.085,.17,.071],[-.048,.082,.164,.066],[-.026,.078,.119,.034],[.001,.07,.089,.011],[.036,.071,.076],[.057,.077,.078]],leather,28);
 loft(b,[[-.122,.004,.004,.063],[-.12,.077,.158,.07],[-.113,.085,.176,.07],[-.087,.085,.176,.07],[-.084,.08,.174,.07]],obsidian,28);
 b.mat=5;
 for(let j=0;j<3;j++){
 let z=.155-.047*j,y=-.051+.019*j;
 oval(b,0,y,z,.086-.002*j,.03,.083,steel,24,8)
 }
 for(let k of [-1,1])oval(b,k*.072,-.008,.077,.008,.009,.009,brass,9,6)
 })
};

let clothState=[],stepState=0,landing=0,casting=0,hitStop=0,spin=0,portrait=false,viewMode=false;
