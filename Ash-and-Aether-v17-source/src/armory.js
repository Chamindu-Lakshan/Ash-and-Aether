const armory={
 hammer:meshFrom(b=>{
 b.mat=3;b.box(0,0,.36,.055,.063,1.16,hide);b.mat=5;
 for(let z of [-.18,.17,.75,.94])b.cone(0,-.053,z,.06,.06,.106,gold);
 b.box(0,0,.96,.21,.42,.26,iron);
 for(let k of [-1,1]){b.box(0,.184*k,.96,.254,.08,.295,gold);b.box(0,.232*k,.96,.213,.05,.25,edge)}
 b.mat=6;b.sphere(0,0,.96,.132,.057,.056,sunlit,7,5)
 }),
 bow:meshFrom(b=>{
 b.mat=5;
 for(let k of [-1,1]){
 for(let i=0;i<12;i++){
 let p=(u,z)=>[0,k*u*.066,.16-.41*u*u/144+.06*Math.sin(u*.58)+z];
 b.quad(p(i,0),p(i,.07),p(i+1,.07),p(i+1,0),i%4?hide:gold,[1,0,0]);
 b.quad([-.018,...p(i,.04).slice(1)],[.018,...p(i,.04).slice(1)],[.018,...p(i+1,.04).slice(1)],[-.018,...p(i+1,.04).slice(1)],gold,[0,0,1])
 }b.box(0,k*.39,-.205,.009,.8,.009,edge)}
 b.box(0,0,.13,.07,.28,.09,hide)
 }),
 staff:meshFrom(b=>{
 b.mat=3;b.box(0,0,.17,.055,.056,1.77,hide);b.mat=5;
 for(let z of [-.68,-.23,.12,.72,.83,.99])b.box(0,0,z,.075,.08,.059,gold);
 for(let k of [-1,1])b.box(.084*k,0,1.09,.037,.06,.28,gold);
 b.mat=6;b.sphere(0,0,1.17,.066,.072,.137,hex(0x75eeff),6,5)
 }),
 crown:meshFrom(b=>{b.mat=5;b.cone(0,.071,0,.171,.178,.049,gold,18);
 for(let i=0;i<11;i++)b.cone(.15*Math.sin(i*TAU/11),.11,.15*Math.cos(i*TAU/11),.044,0,i%2?.112:.07,gold,5)}),
 helm:meshFrom(b=>{b.mat=5;b.sphere(0,0,-.014,.175,.214,.185,iron,14,10);
 b.cone(0,.052,0,.194,.182,.028,gold,16);b.cone(0,-.154,0,.157,.195,.169,iron,16);b.box(0,.022,.161,.24,.034,.051,black);
 for(let j=-3;j<=3;j++)b.box(j*.031,-.067,.188-j*j*.003,.012,.087,.012,black);
 b.box(0,.046,.001,.021,.351,.385,gold);b.sphere(0,.216,-.097,.046,.114,.236,ruby,10,6);b.sphere(0,.095,-.274,.041,.177,.081,ruby,9,6)}),
 devil:meshFrom(b=>{
 b.mat=5;
 for(let k of [-1,1]){b.cone(.162*k,.093,0,.075,0,.42,black,7);b.cone(.162*k,.19,0,.071,.067,.032,gold,7);
 b.mat=6;b.box(.055*k,.018,.184,.071,.019,.008,hex(0xff5818));b.mat=5}
 }),
 wing:meshFrom(b=>{
 let points=[[0,0,0],[.63,.76,-.23],[1.52,1.18,-.56],[1.35,.54,-.58],[1.51,.27,-.61],[1.02,.19,-.6],[.89,-.43,-.54],[.47,-.19,-.37],[.26,-.57,-.28]];
 for(let i=2;i<points.length;i++){
 let x=points[i-1],z=points[i];b.tri(points[0],x,z,hex(i%2?0x922325:0x612125),[0,.3,1]);
 b.mat=6;b.tri([0,0,.011],[x[0],x[1],x[2]+.01],[x[0]+.021,x[1]-.034,x[2]+.01],hex(0xef702a));b.mat=0}
 }),
 crest:meshFrom(b=>{
 b.mat=5;
 for(let k of [-1,1]){
 let pt=(x,y)=>[k*x,y,-.066];
 b.quad(pt(0,.156),pt(.129,.024),pt(.115,.001),pt(0,.12),gold,[0,0,-1]);
 b.quad(pt(0,-.179),pt(.129,.024),pt(.115,.031),pt(0,-.134),gold,[0,0,-1]);
 for(let i=0;i<3;i++)b.tri(pt(.052,.016-i*.031),pt(.244-.034*i,.106-i*.065),pt(.139-.02*i,.012-i*.039),gold,[0,0,-1])
 }b.box(0,.035,-.07,.018,.289,.018,sunlit);b.box(0,-.022,-.071,.101,.018,.017,gold)
 })
};
function banner(b,x,y,z,c,w=1){
 b.mat=0;let p=(i,j,d=0)=>[x+i*w,y+j*w,z+d];
 for(let s of [-1,1]){
 b.quad(p(0,0),p(.55*s,0),p(.55*s,-1.35),p(0,-1.84),c,[0,0,1]);
 b.quad(p(.48*s,0,.018),p(.51*s,0,.018),p(.51*s,-1.35,.018),p(.48*s,-1.36,.018),gold,[0,0,1]);
 b.tri(p(0,-.29,.027),p(.267*s,-.77,.027),p(0,-1.25,.027),gold,[0,0,1]);
 b.tri(p(0,-.43,.031),p(.187*s,-.77,.031),p(0,-1.09,.031),c,[0,0,1])
 }b.box(x,y-.784*w,z+.077,.055*w,.38*w,.016,sunlit);
 b.mat=5;b.box(x,y,z,1.32*w,.056*w,.056*w,gold);b.mat=0
}
function stronghold(b,t){
 let {x,z,id}=t,hell=id==='ash',snow=id==='snow',wood=id==='wood';
 let stone=hex(hell?0x5c4141:snow?0x9cadba:wood?0x82785c:0xa49882),roof=hex(hell?0x361f2c:snow?0xc3cfdd:wood?0x29463f:0x39465a),sig=hex(hell?0x972d1c:snow?0x244374:wood?0x164739:id==='camp'?0x7d2630:0x383369);
 let X=x+(id==='camp'?-6:0),Z=z-46;
 function tower(u,v,h,r){
 let floor=height(u,v)-3;colliders.push({x:u,z:v,rx:r,rz:r});
 b.mat=4;b.cone(u,floor,v,r*1.08,r,h-floor,stone,12);
 for(let j=0;j<3;j++){let y=h-j*3.7;
 b.cone(u,y-.31,v,r*1.13,r*1.13,.43,col(stone,.71),12);
 for(let i=0;i<6;i++){let a=i*TAU/6;
 b.mat=0;b.box(u+Math.sin(a)*r,y-1.93,v+Math.cos(a)*r,.32,1.18,.32,black);
 b.mat=6;b.box(u+Math.sin(a)*r*1.025,y-1.87,v+Math.cos(a)*r*1.025,.21,.85,.21,hex(hell?0xfc451a:0xffc16d));b.mat=4}
 }
 b.mat=4;b.cone(u,h+.1,v,r*1.27,r*.54,r*1.3,roof,12);
 b.cone(u,h+r*1.3,v,r*.59,0,r*1.43,roof,12);
 b.mat=5;b.cone(u,h+r*2.5,v,.108,.047,2.7,gold,6);
 let y=h+r*2.5+2.32;
 b.mat=10;for(let k=0;k<6;k++){
 function flagPt(q,t){return [u+q*.4,y+.14*Math.sin(q*1.33)-t*(1-q*.13),v+.34*Math.cos(q*1.15)]}
 b.quad(flagPt(k,0),flagPt(k,1),flagPt(k+1,1),flagPt(k+1,0),col(sig,.84+.16*Math.cos(k)),[0,.23,1])
 }
 banner(b,u,h-.76,v+r+.27,sig,1.27)
 }
 for(let i=-2;i<=2;i++){
 let h=(id==='camp'?13:17)-Math.abs(i)*2.6+5*hash(i,t.x,14);
 if(wood)h*=.67;
 tower(X+i*8,Z+Math.abs(i)*3,h,i===0?3.7:2.36);
 if(i<2){colliders.push({x:X+i*8+4,z:Z+Math.abs(i)*3,rx:4,rz:1.52});b.mat=4;b.box(X+i*8+4,2,Z+Math.abs(i)*3,8,11,3,stone);for(let j=0;j<6;j++)b.box(X+i*8+j*1.5,7.84,Z+Math.abs(i)*3,.91,.86,3,stone)}
 }
 b.mat=0;
 for(let side of [-1,1]){
 let xx=x+side*12,zz=z+1;
 b.mat=3;b.cone(xx,0,zz,.117,.092,5.84,hide,8);
 b.mat=5;b.cone(xx,5.84,zz,.171,0,.64,gold,6);
 banner(b,xx,5.61,zz+.14,sig,1.46);
 for(let j=0;j<10;j++){
 let u=x+side*(13.2+hash(j,side,40)*2.2),v=z-10+j*2.36;
 for(let i=0;i<10;i++){let r=.26+hash(i,j,55)*.6,dx=u+Math.cos(i*2)*r,dz=v+Math.sin(i*2)*r;
 let tone=col(hex(hell?0xb84020:snow?0x9ca9a9:0x6b8039),.49+.55*hash(j,i,8));
 b.tri([dx-.22,.026,dz],[dx+.19,.026,dz+.09],[dx+.15,.19+.55*r,dz],tone,[.32,.88,.24]);
 if(i%3===0)b.sphere(dx+.15,.21+.55*r,dz,.068,.08,.068,i%2?sunlit:hex(0xb3a8e4),4,3)
 }}
 }
 b.mat=0;
}
