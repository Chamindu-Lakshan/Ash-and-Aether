const gold9=hex(0xeab55e),blue9=hex(0x164160),rope9=hex(0x996b42);
function barrel9(b,x,z,y=0){
 for(let [h,r,q,s,c] of [[0,.38,.45,.51,oak9],[.51,.45,.38,.51,oak9],[.13,.42,.43,.065,nightWood9],[.82,.43,.42,.065,nightWood9],[1,.395,.395,.054,rope9]]){
 b.mat=3;b.cone(x,y+h,z,r,q,s,c,12)
 }
}
function coffer9(b,x,z){
 box9(b,3,oak9,x,.34,z,1.52,.68,.96);b.mat=3;b.sphere(x,.7,z,.78,.32,.49,oak9,16,8);
 for(let i of [-1,1])box9(b,5,gold9,x+i*.54,.49,z,.079,.91,1.01);
 box9(b,5,brass,x,.65,z+.507,.252,.236,.065);box9(b,5,nightWood9,x,.67,z+.545,.058,.093,.022)
}
function seaGrid9(b,y,c){
 b.mat=.37;for(let z=-48;z<48;z+=4)for(let x=-48;x<48;x+=4)
 b.quad([x,y,z],[x,y,z+4],[x+4,y,z+4],[x+4,y,z],c,[0,1,0]);b.mat=0
}
function border9(w,d,z=0){for(let j of [-1,1]){obstacle9(j*(w+.46),z,.46,d+1);obstacle9(0,z+j*(d+.46),w+1,.46)}}
function buildHull9(b){
 let w=z=>3.62*(1-.78*Math.max(0,(-z-2)/7)**1.6-.11*Math.max(0,(z-3)/5)**2);
 for(let i=0;i<34;i++){
 let z=i*.5-9,a=w(z),d=w(z+.5);
 b.mat=3;b.quad([-a,0,z],[-d,0,z+.494],[d,0,z+.494],[a,0,z],col(pale9,.75+.27*hash(i,4)),[0,1,0]);
 for(let j of [-1,1]){
 for(let n=0;n<8;n++){
 let t=n/8,r=(n+1)/8,pt=(f,z)=>[j*w(z)*(1-.56*f*f),-2.92*f,z];
 b.quad(pt(t,z),pt(r,z),pt(r,z+.5),pt(t,z+.5),n===1?gold9:n===2?blue9:col(oak9,.95-n*.06))
 }
 for(let h of [.12,.91])cord(b,[[a*j,h,z],[d*j,h,z+.505]],.092,h>.8?rope9:nightWood9,6);
 if(i%2===0){b.cone(j*a,0,z,.091,.08,1,oak9);b.cone(j*a,.96,z,.095,.05,.1,gold9)}
 }
 }
 for(let z of [-9,8]){
 box9(b,3,oak9,0,-1,z,w(z)*2,2.1,.12);box9(b,3,oak9,0,.88,z,w(z)*2,.16,.18)
 }
 for(let [z,h,r] of [[-1.7,12.3,4.63],[-6.56,8.7,2.87]]){
 b.mat=3;b.cone(0,0,z,.24,.111,h,oak9,14);
 for(let y of [.13,.34,2.94,h-1,h-.71])b.cone(0,y,z,.278,.268,.12,gold9);
 cord(b,[[-r-.3,h-.82,z],[r+.3,h-.82,z]],.113,oak9,9);
 for(let side of [-1,1]){
 for(let t of [-1,1])cord(b,[[0,h-.61,z],[side*3.24,.26,z*.53+t*2.32]],.033,nightWood9);
 cord(b,[[side*r,h-.82,z],[side*2.89,.22,z+2.3]],.034,rope9);
 }
 b.mat=10;
 for(let i=-10;i<10;i++)for(let n=0;n<10;n++){
 let p=(i,n)=>[r*i/10*(1-.091*n/10),h-.91-(h-4.3)*n/10-.275*Math.sin(PI*n/20)*(1-(i/10)**2),z-.17-1.3*Math.sin(n*PI/10)*(1-.34*(i/10)**2)-.061*Math.sin(i*4.7)];
 let m=(i+.5)/10,mark=Math.abs(m)<.282*(1-Math.abs(n-5)/4);
 b.quad(p(i,n),p(i+1,n),p(i+1,n+1),p(i,n+1),mark?gold9:Math.abs(m)>.87||n===9?blue9:col(chalk9,i%2===0?.95:1))
 }
 b.tri([0,h,z],[0,h-.65,z],[2.55,h-.14,z+.29],hex(0xc4433a))
 }
 box9(b,3,oak9,0,.57,3.36,.36,1.14,.35);box9(b,5,brass,0,1.14,3.36,.47,.3,.43);
 for(let j of [-1,1]){for(let z of [-5.26,1.1,5.5])barrel9(b,j*(z<0?2.13:2.92),z);lantern(b,j*3.48,1.57,3.9,1.17)}
 box9(b,3,nightWood9,1.58,.11,6.76,1.8,.2,1.96);for(let i=0;i<7;i++)box9(b,3,pale9,.88+i*.23,.226,6.78,.17,.06,1.77);
 for(let i of [-1,1])box9(b,5,brass,1.58,.258,6.78+i*.68,1.66,.086,.14)
}
const hull9=meshFrom(buildHull9),helmWheel9=meshFrom(b=>{
 b.mat=3;cord(b,Array.from({length:33},(_,i)=>[Math.cos(i*PI/16)*.53,Math.sin(i*PI/16)*.53,0]),.063,oak9,9);
 for(let i=0;i<10;i++){let x=.764*Math.cos(i*TAU/10),y=.764*Math.sin(i*TAU/10);cord(b,[[0,0,0],[x,y,0]],[.073,.043],rope9);b.sphere(x,y,0,.066,.066,.066,gold9,7,5)}b.sphere(0,0,.02,.174,.174,.12,brass)
});
function floatShip9(x,z,a,s,y=-.057){
 let m=pose(model(x,y+.1*Math.sin(worldTime*1.46+x),z,a,s,s,s),0,0,0,.015*Math.sin(worldTime),0,.032*Math.sin(worldTime*1.13+z));draw(hull9,m);draw(helmWheel9,pose(m,0,1.18,3.59))
}
function portModel9(b){
 seaGrid9(b,-1.07,hex(0x248ba4));let k=realms9[P.life.port],rim=hex(k.roof),pier=P.life.docks&1<<k.i;
 for(let n=-8;n<14;n++){
 let w=n>=7?30:6;
 for(let j=0;j<2;j++)box9(b,3,col(pale9,.68+.21*hash(n,j)),0,-.119,n+j*.5,w,.238,.492);
 if(n%3===0)for(let s of [-1,1]){
 let x=s*(w*.5-.2);b.mat=3;b.cone(x,-2,n,.22,.163,3.19,oak9,10);
 for(let y of [.72,.81,.9])b.cone(x,y,n,.204,.208,.071,pale9,10);
 lantern(b,x,1.84,n,1.19)
 }
 }
 if(pier){
 for(let i=0;i<17;i++)box9(b,3,oak9,6.99,-.112,-1.28+i*.5,8,.224,.496);
 coffer9(b,8,3);obstacle9(8,3,.72,.46);
 if(P.life.wharves&1<<k.i){
 for(let j of [-1,1]){box9(b,3,oak9,7+j*2.42,1.54,.74,.17,3.1,.17);lantern(b,7+j*2.42,3.43,1.03,1.37);barrel9(b,7+j*1.82,1.36)}
 block9(b,3,oak9,7,.61,.51,4.88,1.22,1.4);awning9(b,7,2.78,.51,rim);
 addActor({id:'purser'+k.i,name:names9[k.i]+' Harrow',role:'Harbormaster',kind:'npc',civil:k.i*2,guest:true,line:'A ship comes every morning. The chest holds your earnings.',x:6,z:2.35,color:k.roof})
 }
 }
 addActor({id:'sailor'+k.i,name:names9[k.i]+' Hart',role:'Navigator',kind:'npc',civil:k.i*2,guest:true,line:'At Bellspire Isle you can dive beneath the old lighthouse to find the Sunken Court.',x:-1.86,z:-3.33,color:k.roof});
 for(let j of [-1,1]){
 for(let u=0;u<4;u++)barrel9(b,2.34*j,1.8+u);
 let x=j*7;
 box9(b,3,oak9,x,1.22,11.84,5,2.5,3.2);box9(b,3,nightWood9,x,1.26,10.2,4.23,2,.24);
 awning9(b,x,2.47,10.1,rim);lantern(b,x,2.45,9.74,1.26);
 for(let t of [-1,1]){box9(b,3,oak9,x+2*t,1.6,9.2,.17,3.2,.2);barrel9(b,x+1.52*t,9.25)}
 obstacle9(x,10.79,2.65,1.82);
 for(let i=0;i<5;i++){let x=j*(16+i*3);outcrop(b,x,-1,14,5,2.86,5,.63);palm8(b,x,12,7+hash(i,j)*4,.86*i)}
 }
 for(let s of [-1,1]){
 box9(b,3,nightWood9,1.98*s,1.83,12.6,.33,3.66,.33);lantern(b,1.98*s,3.94,12.3,1.41)
 }
 box9(b,3,rim,0,3.54,12.6,4.94,.39,.36);box9(b,5,gold9,0,3.78,12.6,5.21,.084,.43)
}
function cabinModel9(b){
 border9(4.27,5.81);
 for(let n=0;n<25;n++)box9(b,3,col(oak9,.83+.25*hash(n,3)),0,-.103,n*.5-6,9,.201,.497);
 box9(b,3,nightWood9,0,4.63,0,9.3,.3,12.4);
 for(let j of [-1,1]){
 for(let n=0;n<11;n++){
 box9(b,3,col(rope9,.83+.15*hash(n,3)),j*4.39,.21+n*.42,0,.26,.41,12.4);
 box9(b,3,col(rope9,.82+.2*hash(n,1)),0,.21+n*.42,6*j,9,.41,.25)
 }
 for(let i=-2;i<=2;i++){
 box9(b,3,nightWood9,j*4.14,2.23,i*2.65,.31,4.6,.22);box9(b,3,oak9,0,4.29,i*2.65,8.8,.31,.22);
 if(i%2===0)lantern(b,3.92*j,3.57,i*2.5,1.47)
 }
 for(let n=0;n<2;n++){
 let h=.58+n*1.54;box9(b,3,oak9,3.21*j,h,.53,1.65,.24,3.22);box9(b,10,chalk9,3.21*j,h+.17,.53,1.61,.18,3.12);
 box9(b,10,blue9,3.21*j,h+.257,1.01,1.65,.18,2.17);b.sphere(3.21*j,h+.36,-.52,.64,.17,.34,chalk9)
 }
 for(let i of [-1,1])box9(b,3,nightWood9,j*2.45,1.43,.53+i*1.52,.15,2.86,.15);
 obstacle9(3.25*j,.5,.92,1.62);
 }
 for(let x of [-2.13,0,2.13]){
 b.mat=5;cord(b,Array.from({length:31},(_,n)=>[x+Math.sin(n*PI/15)*.76,2.24+Math.cos(n*PI/15)*.76,-5.68]),.116,brass,10);
 b.mat=6;b.sphere(x,2.24,-5.78,.76,.76,.075,hex(0x87d9ec),20,12);
 box9(b,5,brass,x,2.24,-5.6,1.42,.043,.054);box9(b,5,brass,x,2.24,-5.6,.046,1.42,.05)
 }
 coffer9(b,-2.7,-3.44);barrel9(b,-3.62,-4.52);obstacle9(-2.76,-3.46,.82,.54);
 block9(b,3,oak9,2.37,.94,-3.63,3.02,.215,1.63);
 for(let j of [-1,1])for(let k of [-1,1])box9(b,3,nightWood9,2.37+j*1.31,.48,-3.63+k*.68,.13,1,.136);
 box9(b,10,chalk9,2.37,1.055,-3.63,1.6,.018,1.26);
 for(let j=0;j<11;j++)b.sphere(1.76+hash(j,4)*1.19,1.07,-4.05+hash(4,j)*.81,.102,.008,.064,blue9);
 lantern(b,1.14,1.82,-3.52,1.36);lantern(b,0,4.29,-1.44,2);
 box9(b,10,blue9,0,.015,0,3.21,.025,7.8);
 for(let j of [-1,1])box9(b,10,gold9,1.44*j,.033,0,.062,.023,7.51);
 box9(b,3,nightWood9,0,1.38,5.73,1.97,2.76,.19);box9(b,3,oak9,0,1.29,5.58,1.65,2.58,.18);b.sphere(.54,1.27,5.42,.12,.12,.12,brass)
}
const fishBody9=meshFrom(b=>{
 b.mat=0;
 for(let j of [-1,1]){
 b.tri([0,0,.27],[.65*j,-.133,-.33],[0,-.08,-.31],hex(0x3fa3be));
 }
 b.tri([0,.21,.31],[0,.48,-.26],[0,.15,-.38],hex(0x255f85));
 cord(b,[[0,0,-.68],[0,.006,-.38],[0,0,.1],[0,.04,.4],[0,0,.62]],[.07,.17,.26,.201,.024],hex(0x5eb3c9),12);
 b.sphere(0,-.082,.056,.209,.167,.49,chalk9,12,7);
 for(let j of [-1,1]){
 b.sphere(.15*j,.077,.434,.043,.043,.052,nightWood9,7,5);
 cord(b,[[.15*j,.06,.39],[.253*j,.052,.05],[.167*j,.062,-.38]],[.02,.036,.013],gold9)
 }
}),fin9=meshFrom(b=>{for(let j of [-1,1])b.tri([0,.084*j,.04],[0,.315*j,-.49],[0,0,-.27],hex(0xf5ae48))});
function fish9(x,y,z,a,s,f,tint){
 let m=pose(model(x,y,z,a,s,s,s),0,0,0,.1*Math.sin(f*.62),.085*Math.sin(f));
 draw(fishBody9,m,tint);draw(fin9,pose(m,0,0,-.584,0,.56*Math.sin(f*2)),tint)
}
function monster9(a){
 let t=worldTime*4+a.phase,m=model(a.x,1.02+.16*Math.sin(t),a.z,a.dir);
 if(a.marine===1){
 let tint=a.hit>0?[1.61,.36,.25]:[1.09,1.04,1.34];fish9(a.x,1.09+Math.sin(t)*.19,a.z,a.dir,1.94,t,tint);
 for(let i=0;i<6;i++)draw(rig.spark,pose(m,0,.63-.055*i,.15-.183*i),[.82,1.36,1.82])
 }else{
 let tint=a.hit>0?[1.6,.4,.25]:[.63,1.56,1.38];draw(kraken9,m,tint);
 for(let j=0;j<8;j++){
 let root=pose(m,0,0,0,0,j*PI/4);
 for(let i=0;i<6;i++){root=pose(root,0,0,.24,.21*Math.cos(i*.72+t+j)+.074,.25*Math.sin(t*.74+i*.6+j));draw(tentacle9,scaled7(root,1-i*.149,1-i*.149,1),tint)}
 }
 }
}
const kraken9=meshFrom(b=>{
 b.sphere(0,.32,0,.74,.89,.65,hex(0x6062a6),19,12);
 for(let j of [-1,1]){
 b.sphere(.331*j,.31,.56,.178,.194,.097,gold9);b.sphere(.33*j,.31,.636,.059,.125,.04,nightWood9)
 }
}),tentacle9=meshFrom(b=>{b.sphere(0,0,0,.157,.157,.237,hex(0x675ca4),8,6);b.sphere(0,-.126,0,.022,.062,.048,.061,chalk9,6,4)});
function makeScene9(){
 if(chunks.size)return;
 let b=new MeshBuilder();
 if(P.ex==='port')portModel9(b);
 if(P.ex==='deck'){
 seaGrid9(b,-1.24,hex(0x136891));
 for(let z of [-1.7,-6.56,3.36])obstacle9(0,z,.278,.274);
 for(let j of [-1,1])for(let z of [-5.26,1.1,5.5])obstacle9(j*(z<0?2.13:2.92),z,.41,.41)
 }
 if(P.ex==='cabin')cabinModel9(b);
 if(P.ex==='isle'||P.ex==='reef')ruins9(b);
 if(underground9())dig9(b);
 chunks.set('0,0',{mesh:b.mesh(),colliders})
}
function edges9(x,z,r){
 if(P.ex==='port')return z< -8+r||z>14-r||Math.abs(x)>(z>7?15:3)-r&&!(P.life.docks&1<<P.life.port&&x>0&&x<11-r&&z>-1.28+r);
 if(P.ex==='deck')return z>7.8-r||z< -8.43+r||Math.abs(x)>3.52*(1-.78*Math.max(0,(-z-2)/7)**1.6-.11*Math.max(0,(z-3)/5)**2)-r;
 return false
}
const islet9=meshFrom(b=>{
 b.mat=1;b.sphere(0,-2,0,9,2.68,8,hex(0xe1bd82),20,9);
 b.sphere(-2,-1.7,0,4.35,4.63,4,hex(0x668376),14,9);
 for(let i=0;i<4;i++)palm8(b,3*Math.sin(i*2.5)+1,3*Math.cos(i*2.5),4+hash(i,29)*6,i*.76)
});
function seaDraw9(){
 let t=worldTime,v=P.voy;
 if(P.ex==='port'){
 floatShip9(-7.4,-5,.11,1.03);floatShip9(8.4,-10,-.33,.69);floatShip9(-19,-26,1.16,1.17);
 for(let j=0;j<4;j++)draw(islet9,model(j*18-27,-1.06,-41+9*Math.cos(j*2.34),j,1.38,1.73,1.32))
 }
 if(P.ex==='deck'){
 draw(hull9,I,!v.own?white:P.life.boat===1?[.88,1.04,1.16]:[1.12,.95,.83]);draw(helmWheel9,pose(I,0,1.19,3.59,0,0,v.helm?-v.dir:.057*Math.sin(t)));
 let c=Math.cos(v.dir),s=Math.sin(v.dir);
 for(let j=0;j<ports9.length;j++){
 let p=ports9[j],dx=p.x-v.x,dz=p.z-v.z,g=Math.hypot(dx,dz),d=clamp(24+g*.19,24,88)/(g||1);
 if(g<1||j!==v.to&&g>215)continue;
 let x=(dx*c+dz*s)*d,z=(-dx*s+dz*c)*d;
 draw(islet9,model(x,-1.22,z,j,1.23,1.65,1.23))
 }
 for(let j=0;j<6;j++){
 let u=(v.z*c-v.x*s+j*45+1200)%132-86,x=(j%2?1:-1)*(21+10*Math.sin(1.8*j));
 if(j===2)floatShip9(x,u,.46,.72,-.37);else draw(islet9,model(x,-1.31,u,j,.74,1.09,.68))
 }
 if(Math.abs(v.speed)>1)for(let j=0;j<32;j++){
 let q=(j*.317+t*.81)%1,x=(j%2?1:-1)*(2.89+q*2.33);
 draw(rig.spark,model(x,-1.17+.35*Math.sin(q*PI),q*14-5+Math.sin(j)*1.4,t,1.72,.48,2.27),[.76,1.61,2.04])
 }
 }
 if(P.ex==='cabin'){for(let j=0;j<3;j++)draw(rig.spark,model(-2.61+.25*Math.sin(t+j),1.25+.12*Math.sin(t*2+j),-3.43,t,1.36,1.36,1.36),[1.7,1.05,.3]);return}
 if(underground9()){mineGlow9();return}
 if(P.ex==='reef'){
 for(let i=0;i<37;i++){
 let a=i*.368+t*.37,x=9.6*Math.sin(a),z=11.24*Math.cos(a)+2*Math.sin(i);
 fish9(x,2.19+Math.sin(i*2.1+t*.8)*1.62+.42*(i%4),z,a+PI*.5,.36+.36*hash(i,15),i+6*t,i%2?[1.96,1,.51]:white)
 }
 for(let i=0;i<49;i++)draw(rig.spark,model(10*Math.sin(i*3.7+t*.13),(i*.35+t*.61)%8,-12+25*hash(i,1),i,.53,.73,.61),[.61,1.41,1.75])
 }else{
 let w=8*Math.sin(.47*t);
 for(let j=0;j<8;j++){
 let a=(t*.14+j*.217)%1;
 fish9(w+j-3, -1.27+Math.max(0,Math.sin(a*TAU))*1.59,-12-j*.85,PI/2,.57+.29*Math.sin(j),t*7+j,white)
 }
 let a=.168*t;fish9(Math.cos(a)*24,-1.49+.63*Math.sin(a*3),Math.sin(a)*23,.0-a,4.36,t*2,[.54,.78,.96])
 }
}
