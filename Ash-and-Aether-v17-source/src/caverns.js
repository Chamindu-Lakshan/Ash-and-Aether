const trails9=[['Frostspine Range',-53,-277,0],['Windcut Ravine',55,-285,.32],['Willow Valley',-143,-279,.4],['Falcon Cliff',-40,-354,PI],['Lantern Mine',-87,-315,0],['Echo Grotto',120,-306,0]];
const deposits9=[[-4,7],[5,2],[-6,-7],[4,-10]];
function trailhead9(i,returning=false){if(!returning)return guide10(trailSpots10[i]);let [name,x,z,dir]=trails9[i];move9(null,x,z,dir,name);pitch=i<=2?-.035:.138}
function mountainZone9(x,z){return x>-249&&x<259&&z< -221&&z> -408&&P.realm==='surface'&&!P.ex&&!P.vault}
function mountainClear9(x,z){return mountainZone9(x,z)&&(trails9.some(([,a,c])=>Math.abs(x-a)<8&&Math.abs(z-c)<12)||height(x,z)>24)}
function range9(x,z){
 if(!mountainZone9(x,z))return 0;
 let t=smooth(clamp(Math.min(x+249,259-x,-221-z,z+408)/28,0,1));
 let rough=noise(x*.031,z*.024,143),ridge=1-Math.abs(noise(x*.065,z*.051,178)*2-1);
 let h=0;for(let [a,c,w,d,y] of [[-189,-334,47,72,53],[-105,-365,37,68,61],[-43,-357,52,53,67],[-8,-337,35,49,43],[30,-328,33,55,39],[98,-352,38,73,56],[150,-338,57,58,39],[191,-354,59,56,76],[-102,-303,35,36,16],[-172,-285,21,53,21],[152,-283,22,39,19]]){
 let u=(x-a)/w,v=(z-c)/d;h=Math.max(h,y*Math.max(0,1-Math.sqrt(u*u+v*v)))
 }
 let lip=58+8*Math.sin((z+280)*.054);
 h=h*(.7+.51*rough+.14*ridge)+6*rough;
 h+=smooth(clamp((-z-236)/37,0,1))*smooth(clamp((z+398)/46,0,1))*Math.max(0,1-Math.abs(x-lip)/54)*(-9+24*smooth(clamp((Math.abs(x-lip)-5)/5,0,1)));
 if(x>-36&&x<15&&z<-319)h+=smooth(clamp((z+382)/30,0,1))*smooth(clamp((-z-319)/20,0,1))*smooth(clamp((x+36)/10,0,1))*smooth(clamp((5-x)/14,0,1))*13;
 for(let i of [4,5]){
 let [,a,c]=trails9[i],d=Math.hypot(x-a,z-c);
 if(d<16){let path=7+16*smooth(clamp((c-z-4)/6,0,1));h=mix(path,h,smooth(clamp((d-7)/9,0,1)))}
 }
 let crag=Math.hypot(x+40,z+354);if(crag<13)return mix(55,h,smooth(clamp((crag-6)/7,0,1)));return t*h
}
function mountainTint9(x,z,h){
 if(!mountainZone9(x,z))return;
 if(x>20&&x<97&&z< -245&&z> -374&&Math.abs(x-58-8*Math.sin((z+280)*.054))>5)return lerp7(hex(0x686369),hex(0xb0a08b),noise(x*.12,z*.12,37));
 if(h<12)return;
 let k=noise(x*.34,z*.26,11);
 return lerp7(hex(k>.51?0x706965:0x696673),hex(0xd7e6f0),smooth(clamp((h-30+8*k)/11,0,1)))
}
function gateMesh9(b,cx,cz){
 if(!land9())return;
 for(let i of [4,5]){
 let [,x,z]=trails9[i];if(Math.floor(x/48)!==cx||Math.floor(z/48)!==cz)continue;
 let y=height(x,z-3);
 for(let j of [-1,1]){
 for(let k=0;k<4;k++)outcrop(b,x+j*(4.79+k*2.14),y+.4,z-6-k*.74,3.35+k*.45,5.35+hash(j,k)*6,3.68,.86);
 block9(b,3,oak9,x+j*2.21,y+1.93,z-2.85,.43,4.83,.53);lantern(b,x+1.88*j,y+3.35,z-2.46,1.85)
 }
 b.mat=4;b.sphere(x,y+2,z-4.5,2.51,3.34,.74,hex(0x060818),15,12);
 arch9(b,x,y+2,z-3.36,2.51,2.74,nightWood9,.48);outcrop(b,x,y+6.12,z-7,6.65,3,3.18,.9);
 block9(b,3,oak9,x,y+4.14,z-2.85,5.93,.53,.55);
 if(i===4)for(let j of [-1,1])for(let n=0;n<13;n++){let a=x+.71*j,c=z-3+n*.69;box9(b,5,obsidian,a,height(a,c)+.1,c,.096,.14,.72)}
 }
}
function heavyRock9(b,x,z,y,w,h,d,seed,c){
 b.mat=4;
 loft(b,[[-1,.8],[-.58,1],[.19,.97],[.81,.74],[1,.29]].map(([t,k])=>[y+t*h,w*k,d*k,z,x]),(i,j)=>col(c,.64+.37*hash(i,j,seed)+j*.046),11,(p,a,j)=>{
 let f=.18*(hash(Math.round(a*21),seed,33)-.5);
 return [p[0]+f*w,p[1]+h*(f+.019*j),p[2]+d*f]
 })
}
function crystal9(b,x,y,z,c,s){
 for(let j=0;j<6;j++){
 let h=s*(.46+hash(x+j,z)*.95),v=x+.52*Math.sin(j*2.4),u=z+.57*Math.cos(j*2.4);
 b.mat=6;cord(b,[[v,y-.26,u],[v+.27*Math.sin(j),y+h*.64,u+.19*Math.cos(j)],[v+.35*Math.sin(j),y+h,u+.31*Math.cos(j)]],[.216,.159,.008],col(c,.65+.54*hash(j,x)),5)
 }
}
function foe9(id,name,x,z,form,hp,marine=0){
 addActor({id:P.ex+id,name,x,z,form,hp,kind:'enemy',species:'beast',rank:marine===2?3:1,marine,color:0x537288})
}
function dig9(b){
 let mine=P.ex==='mine',deep=P.ex==='deep',rock=hex(deep?0x6c6587:mine?0x786458:0x607080),glow=hex(deep?0xc679ff:mine?0xffbf6a:0x47dde2);
 border9(10.84,13.8);
 for(let i=-6;i<6;i++)for(let j=-9;j<9;j++)box9(b,4,col(rock,.65+.37*hash(i,j)),2*i+1,-.21,2*j+1,2,.414,2);
 box9(b,4,col(rock,.38),0,9.6,0,30,1.4,40);
 for(let j of [-1,1]){
 for(let i=-4;i<=4;i++){
 let r=hash(i,j,13),x=j*(10.7+.72*r),z=i*4;
 heavyRock9(b,x,z,3.3,2.76+r*1.73,6.19,3.68,r*8,rock);obstacle9(x,z,3.14+r,2);
 heavyRock9(b,i*2.8,17.83*j,3.8,3.21,6.4,2.62,i+4,rock);
 if(i%2===0)crystal9(b,6.57*j,0,z,glow,.56+r*1.32);
 for(let n=0;n<4;n++){
 let a=j*(2+hash(n,i,43)*7),d=z+hash(i,n)*3;
 b.mat=4;b.cone(a,4+hash(i,n,9)*4,d,.014,.86,4.88,rock,8)
 }
 }
 for(let i=-2;i<=2;i++)heavyRock9(b,j*4.6,i*7,8.67,6.76,1.6,5.74,i+5,rock)
 }
 for(let [x,z] of deposits9){heavyRock9(b,x,z,.12,1.26,1.19,1.22,1,rock);crystal9(b,x,.68,z,glow,1.16);obstacle9(x,z,1.06,1)}
 if(mine){
 for(let i=-20;i<=20;i++)box9(b,3,oak9,0,.058,i*.74,2.32,.098,.203);
 for(let j of [-1,1])box9(b,5,obsidian,j*.71,.125,0,.11,.13,30.3);
 for(let z=-13;z<=14;z+=5.25){
 for(let j of [-1,1]){
 block9(b,3,oak9,j*3.04,2.84,z,.42,5.68,.49);lantern(b,j*2.7,3.36,z,1.69);
 cord(b,[[3*j,3.78,z],[1.4*j,5.5,z]],.166,rope9,7)
 }
 box9(b,3,oak9,0,5.44,z,7.5,.48,.63);
 }
 for(let j of [-1,1]){barrel9(b,j*4.1,4);barrel9(b,j*4.57,5.21)}
 obstacle9(0,-5.24,1.12,1.4)
 }else{
 for(let j of [-1,1]){
 let x=j*2.63,z=j*3.18;heavyRock9(b,x,z,3.8,1.84,5.2,1.92,2,rock);obstacle9(x,z,1.82,1.89);
 crystal9(b,x+.95*j,.12,z+1.65,glow,2.16)
 }
 coffer9(b,0,-12.89);foe9(0,deep?'Quartz drake':'Cave widow',2,-7.8,deep?'drake':'widow',deep?157:81)
 }
 for(let j of [-1,1]){
 arch9(b,0,1.19,14.6*j,2.55,3.05,rock,.59);b.mat=4;b.sphere(0,.76,15.27*j,2.74,3.58,.72,hex(0x10121e),16,9);
 for(let i of [-1,1])lantern(b,2.18*i,2.47,14.3*j,1.46)
 }
}
function mineGlow9(){
 if(P.ex==='mine'){
 let m=model(0,.19,-5.24,0);
 draw(cart9,m);for(let j of [-1,1])draw(wheel9,pose(m,j*.86,.653,0));
 for(let i=0;i<5;i++)draw(oreMesh,model(.25*Math.sin(i),1.34,-5.24+.46*Math.cos(i),i,.56,.74,.52))
 }
 for(let [x,z] of deposits9)if(!(P.life.cool[P.ex+deposits9.findIndex(a=>a[0]===x)]>time9()))for(let n=0;n<5;n++)
 draw(rig.spark,model(x+.47*Math.sin(n+worldTime),1.43+(worldTime*.61+n*.4)%2.4,z+.45*Math.cos(n),n,.86,1.44,.86),[.83,1.61,1.97])
}
function coral9(b,x,z,i){
 let k=hex([0xec6968,0xf8b362,0xae6cbd,0xf1a5a1][i%4]);
 for(let j=0;j<5;j++){
 let h=.53+hash(j,i)*1.57,a=x+.6*Math.cos(j*2.34),c=z+.44*Math.sin(j*2.34);
 b.mat=0;cord(b,[[x,0,z],[a,.45*h,c],[a+.14,h*.83,c+.21],[a+.06,h,c+.3]],[.17,.102,.072,.035],k,6);
 for(let e of [-1,1])cord(b,[[a,h*.51,c],[a+e*.19,h*.69,c+.09],[a+e*.22,h*.98,c+.06]],[.081,.065,.022],k,5)
 }
}
function ruins9(b){
 let sea=P.ex==='reef',stone=hex(sea?0x619098:0xb4a17e);
 border9(13.66,15.59);
 if(!sea)seaGrid9(b,-.37,hex(0x2dabb7));
 for(let i=-7;i<7;i++)for(let j=-8;j<8;j++){
 let shade=hash(i,j,78),p=Math.abs(i+.5)<1.1||Math.abs(j+.5)<1.2;
 box9(b,p?4:1,col(p?stone:hex(sea?0x66a9ab:0xead295),.81+.27*shade),i*2+1,-.593,j*2+1,1.998,1.18,1.998)
 }
 if(sea){
 b.mat=6;
 for(let n=0;n<36;n++)for(let j=0;j<28;j++){
 let pt=(i,h)=>[Math.sin(i*TAU/36)*32*Math.cos(h*PI/56),-3+24*Math.sin(h*PI/56),Math.cos(i*TAU/36)*32*Math.cos(h*PI/56)];
 b.quad(pt(n,j),pt(n+1,j),pt(n+1,j+1),pt(n,j+1),lerp7(hex(0x105475),hex(0x4fc4cd),j/28))
 }
 for(let n=0;n<14;n++){
 let a=TAU*n/14;
 heavyRock9(b,19*Math.sin(a),20*Math.cos(a),0,5,3.7+hash(n,1)*6,5,n,stone)
 }

 }
 for(let j of [-1,1]){
 for(let i=-4;i<=4;i++){
 let x=(12+hash(i,j)*1.96)*j,z=i*3.52;
 heavyRock9(b,x,z,.22,2.89,1.31+hash(i,j,2)*3.68,3.28,i+j,stone);obstacle9(x,z,2.44,2.5);
 if(sea){coral9(b,x*.76,z,i+4);coral9(b,x*.64,z+.61,i+5)}
 else{if(i%2===0)palm8(b,x*.76,z,5+hash(j,i)*5,i+j);shrub(b,x*.73,0,z+.37,2.62,1.57,i,3,1.24)}
 }
 for(let z of [-10,-3,5]){
 let x=3.7*j;b.mat=4;
 for(let k=0;k<6;k++)b.cone(x,k*.731,z,.64-.029*k,.61-.029*k,.724,stone,13);
 b.cone(x,4.33,z,.48,.89,.38,stone,13);b.cone(x,0,z,.96,.94,.39,stone,13);
 obstacle9(x,z,.82,.82);
 if(sea)coral9(b,x+.25, z+.8,4+j);else lantern(b,x-j*.5,3.92,z+.34,1.44)
 }
 }
 for(let z of [-10,-3,5]){arch9(b,0,4.35,z,3.69,2.85,stone,.43);box9(b,5,gold9,0,7.16,z,.76,.83,.98)}
 coffer9(b,0,-11.86);
 if(!sea){
 let x=6.47,z=-10.9;b.mat=4;b.cone(x,0,z,2.41,1.33,12,nightWood9,19);
 for(let n=0;n<6;n++)b.cone(x,n*2,z,2.56-n*.181,2.38-n*.181,2,n%2?hex(0xbd4944):chalk9,19);
 b.cone(x,12,z,2.27,2.16,.51,nightWood9,19);b.mat=6;b.cone(x,12.5,z,1.32,1.32,2.11,gold9,16);b.mat=5;b.cone(x,14.61,z,2.18,0,2.1,blue9,17);
 obstacle9(x,z,2.5,2.5);foe9(0,'Tide drake',-2,-6,'drake',120)
 }else{
 foe9(0,'Reef razorfin',2,1,'boar',68,1);foe9(1,'Crown kraken',-1.28,-9.78,'widow',139,2)
 }
}
