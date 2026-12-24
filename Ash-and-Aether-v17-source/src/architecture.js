const oak9=hex(0x785039),pale9=hex(0xd7b080),nightWood9=hex(0x3c2831),chalk9=hex(0xffedcc);
function box9(b,m,c,x,y,z,w,h,d){b.mat=m;b.box(x,y,z,w,h,d,c)}
function obstacle9(x,z,rx,rz){colliders.push({x,z,rx,rz})}
function block9(b,m,c,x,y,z,w,h,d){box9(b,m,c,x,y,z,w,h,d);obstacle9(x,z,w/2,d/2)}
function arch9(b,x,y,z,w,h,c,r){
 let v=Array.from({length:15},(_,i)=>[x+w*Math.cos(i*PI/14),y+h*Math.sin(i*PI/14),z]);
 b.mat=4;cord(b,v,r,c,7)
}
function roof9(b,x,y,z,r,k,major){
 let i=k.i,c=hex(k.roof),gold=hex(k.trim),beam=hex(k.beam),stone=hex(k.wall),asian=i===2||i===5||i===8;
 if(i===3||i===6||i===7){
 box9(b,4,c,x,y,z,r*2,.42,8.92);
 if(i===3){
 for(let j=-4;j<=4;j++)box9(b,4,stone,x+j,y+.41,z+4.15,.65,.68,.59);
 box9(b,4,stone,x,y+.76,z,5,1.65,5.8);box9(b,4,c,x,y+1.64,z,5.5,.25,6.3);
 for(let j of [-1,1])for(let a of [-1,1]){b.cone(x+3.94*j,y,z+3.5*a,.7,.49,2.41,stone,10);b.cone(x+3.94*j,y+2.4,z+3.5*a,.55,.03,.95,c,10)}
 }else{
 b.mat=4;let w=i===6?3.38:3.73;
 loft(b,Array.from({length:12},(_,i)=>{let f=i*PI/22;return [y+.22+Math.sin(f)*w,Math.cos(f)*w,Math.cos(f)*w,z,x]}),c,24);
 b.mat=5;b.cone(x,y+w+.15,z,.21,.01,1.23,gold,10);
 for(let j of [-1,1]){b.mat=4;b.cone(x+j*3.57,y,z+3.55,.47,.38,2.47,stone,12);b.mat=5;b.cone(x+j*3.57,y+2.4,z+3.55,.52,.01,1,gold,12)}
 }
 }else if(asian){
 let tier=i===2?3:i===5?2:1;
 for(let m=0;m<tier;m++){
 let span=r-m*.94,Y=y+m*1.86;
 if(m)box9(b,3,beam,x,Y-.27,z,span*1.41,.88,span*1.35);
 function point(j,n,side,u){
 let v=(j/10*2-1),a=span*(1-u*.78),dx=a*v,dz=side*a*.91;
 let lift=(i===8?4.52:2.12)*u**1.57+(i===5?.72:.46)*v**4*(1-u);
 return [x+(n?dz:dx),Y+lift,z+(n?dx:dz)]
 }
 b.mat=3;
 for(let side of [-1,1])for(let n of [0,1]){
 for(let j=0;j<10;j++)for(let f=0;f<4;f++){
 let p=(a,t)=>point(j+a,n,side,(f+t)/4);
 b.quad(p(0,0),p(1,0),p(1,1),p(0,1),col(c,j%2?1.17:.89),[n?side*.34:0,.89,n?0:side*.34])
 }
 b.mat=5;cord(b,Array.from({length:11},(_,j)=>point(j,n,side,0)),.077,gold,5);b.mat=3;
 cord(b,Array.from({length:6},(_,j)=>point(n?0:10,n,side,j/5)),.084,gold,5)
 }
 box9(b,3,c,x,Y+(i===8?4.45:2.09),z,span*.48,.22,span*.48)
 }
 b.mat=5;b.cone(x,y+(tier-1)*1.86+(i===8?4.5:2.16),z,.19,.03,1.31,gold,8)
 }else{
 let rise=i===0?5.25:3.65;
 for(let j of [-1,1]){
 b.mat=3;
 for(let a=0;a<9;a++){
 let p=(t,d)=>[x+j*r*(1-t),y+rise*t-.16,z+d*4.82],u=a/9,v=(a+1)/9;
 b.quad(p(u,1),p(u,-1),p(v,-1),p(v,1),col(c,1+.05*(a%2)),[j*.62,.78,0]);
 cord(b,[p(u,1),p(u,-1)],.052,col(c,.74),4)
 }
 b.tri([x-r,y-.16,z+j*4.09],[x+r,y-.16,z+j*4.09],[x,y+rise,z+j*4.09],stone,[0,0,j]);
 cord(b,[[x+j*r,y,z+4.82],[x,y+rise+.09,z+4.82],[x-j*r,y,z+4.82]],.12,beam,7);
 if(major||i===1||i===4){
 let X=x+j*3.74;
 b.mat=4;b.cone(X,y-1,z+3.1,.87,.73,rise+1,stone,12);
 b.mat=3;b.cone(X,y+rise,z+3.1,1.03,.02,2.56,c,13);b.mat=5;b.cone(X,y+rise+2.39,z+3.1,.102,.025,.84,gold,8)
 }
 }
 box9(b,3,beam,x,y+rise*.46,z+4.16,.21,rise*.96,.19);
 box9(b,3,beam,x,y+.75,z+4.16,7,.16,.19);
 if(i===0)for(let side of [-1,1])cord(b,[[x+side*.8,y+rise-.54,z+4.75],[x-side*.98,y+rise+1.16,z+4.75]],.084,gold,6)
 }
}
function facade9(b,d){
 let {x,z,p,u}=d,k=p.k,w=4.32,h=u===13?13.35:u===12?9.96:u===0?6.89:p.v?3.61:4.15+hash(x,z)*1.21;
 let frame=hex(k.beam),stone=hex(k.wall),c=hex(k.roof),trim=hex(k.trim),front=z+4;
 shell15(b,d,h);
 for(let j of [-1,1]){
 for(let a of [1.08,4.24])box9(b,3,frame,x+a*j,h*.5,front+.082,.22,h,.25);
 for(let a of [-1,1])box9(b,3,frame,x+j*4.33,h*.5,z+a*3.63,.28,h,.26);
 let X=x+j*2.56;
 box9(b,3,frame,X,1.75,front+.19,1.77,1.72,.2);
 box9(b,6,hex(0xe5b373),X,1.78,front+.299,1.38,1.28,.054);
 for(let r of [-1,0,1])box9(b,3,frame,X+r*.59,1.73,front+.353,.049,1.32,.064);
 box9(b,3,frame,X,1.83,front+.364,1.48,.069,.06);
 box9(b,3,frame,X,.87,front+.32,2,.17,.67);
 if(u===13||h>5.17){
 for(let H=4.19;H<h-.31;H+=2.44){
 box9(b,3,frame,X,H,front+.11,1.43,1.76,.2);box9(b,6,hex(0xffd087),X,H,front+.23,1.17,1.47,.08);
 box9(b,3,frame,X,H,front+.29,.082,1.61,.09);box9(b,3,frame,X,H+.18,front+.29,1.3,.1,.09)
 }}
 if(u!==12){banner(b,x+3.95*j,3.32,front+.44,c,.92);lantern(b,x+1.16*j,2.66,front+.52,.77)}
 if(k.i===7||k.i===3||k.i===6)arch9(b,X,2.52,front+.28,.86,.52,stone,.123)
 }

 box9(b,5,trim,x,2.77,front+.27,2.29,.138,.23);
 if(h>5){banner(b,x,4.87,front+.46,c,1.51)}
 if(u===1||u===4){b.mat=4;b.cone(x-2.83,h-1,z,.52,.42,4.2,frame,8);b.cone(x-2.83,h+3.14,z,.59,.51,.23,stone,8)}
 if(u===11||u===5||u===3)awning9(b,x,3.22,front+.43,c);
 if(u===13){for(let side of [-1,1]){b.mat=4;b.cone(x+side*4.45,0,z-2,1.33,1.33,h+1.1,c,16);b.cone(x+side*4.45,h+1.1,z-2,1.68,.02,3.1,trim,16);for(let j=0;j<6;j++)box9(b,4,stone,x+side*4.45+1.09*Math.cos(j*TAU/6),h+.62,z-2+1.09*Math.sin(j*TAU/6),.6,.86,.6)}}roof9(b,x,h,z,5.03,k,u===0||u===13);b.mat=0
}
function awning9(b,x,y,z,c){
 b.mat=10;for(let i=0;i<12;i++){
 let u=x-3+i*.5,t=i%2?c:chalk9;
 b.quad([u,y,z],[u+.5,y,z],[u+.5,y-.59,z+1.96],[u,y-.59,z+1.96],t,[0,1,.36]);
 b.box(u+.25,y-.71,z+1.94,.5,.27,.047,t);
 b.tri([u,y-.83,z+1.96],[u+.5,y-.83,z+1.96],[u+.25,y-.99,z+1.96],t,[0,0,1])
 }
}
function stall9(b,p,j){
 let x=p.x+j*(p.v?6.4:8.6),z=p.z-2.3,c=hex(j<0?p.k.roof:0x963e34);
 block9(b,3,oak9,x,.424,z,5.27,.84,1.65);
 for(let i of [-1,1])box9(b,3,oak9,x+i*2.57,1.55,z-.65,.144,3.1,.18);
 awning9(b,x,3,z-.88,c);
 for(let i=0;i<4;i++){
 let u=x+(i-1.5)*1.26;
 box9(b,3,pale9,u,.936,z,1.17,.21,1.17);
 for(let r=0;r<10;r++)oval(b,u+hash(i,r)*.83-.41,1.11+.06*hash(r,j),z+hash(i,r,j)*.8-.4,.125,.136,.137,hex([0xffb733,0x859e34,0xb43621,0x8d4b85][i]),6,4)
 }
}
function district9(b,cx,cz,key){
 if(!land9())return;
 let in9=(x,z)=>Math.floor(x/SIZE)===cx&&Math.floor(z/SIZE)===cz;
 for(let p of places9){
 if(Math.abs(p.x-48*cx-24)>90||Math.abs(p.z-48*cz-24)>90)continue;
 for(let d of buildings9[p.id])if(in9(d.x,d.z)){facade9(b,d);if(p.v||d.u===12||d.u===3)doorway17(b,d);hosts15(d,key)}
 if(!in9(p.x,p.z))continue;
 let {x,z,k,v}=p;spawnWomen13(p.id,key);spawnFamily14(p,key);if(v)kitchen17(b,p);
 if(!v){box9(b,3,oak9,x+6.7,1,z+9,.13,2,.13);box9(b,3,hex(k.beam),x+6.7,1.85,z+9,1.2,.55,.15);banner(b,x+6.7,1.9,z+9.1,hex(k.trim),.55);lantern(b,x+6.7,2.3,z+9,.64)}
 for(let j of [-1,1]){
 stall9(b,p,j);
 for(let n=0;n<(v?2:5);n++){
 let a=x+j*(v?3.4:4.4+n*3.22),w=z+(v?4-n*6:3-n%3*5.5);
 addActor({id:'civil'+p.id+'-'+j+'-'+n,x:a,z:w,kind:'npc',role:n===0?'Merchant':'Citizen',name:names9[k.i]+' '+['Finch','Bay','Ash','Dawn','Mist'][n]+(j<0?'a':''),line:'Our town is known for '+k.style.toLowerCase()+'. Visit the guilds to learn a trade.',civil:p.id,chunk:key,color:n%2?k.roof:k.beam})
 }
 for(let m=0;m<(v?2:6);m++){
 let u=x+(v?20:29+4.1*m)*j,w=z-5+hash(m,j)*8;
 tree(b,u,w,5.4+hash(j,m)*3.5,k.i===2?.21:.42);obstacle9(u,w,.28,.28)
 }
 }
 for(let a of beds9[p.id])box9(b,3,hex(0x5d3723),a.x,.062,a.z,2.16,.124,2.22);
 for(let a of sites9[p.id]){
 if(a.j===0){tree(b,a.x,a.z,5.3,.35);obstacle9(a.x,a.z,.34,.34)}
 if(a.j===1){outcrop(b,a.x,.28,a.z,1.15,.88,.91,.42);obstacle9(a.x,a.z,.71,.72)}
 if(a.j===2||a.j===5)shrub(b,a.x,.02,a.z,1.5,1.05,1,a.j===2?7:6,1.15);
 if(a.j===3)for(let j=0;j<5;j++)oval8(b,a.x+.22*Math.sin(j),.14,a.z+.27*Math.cos(j),.42,.21,.33,hex(0xa76842));
 if(a.j===4){b.mat=3;for(let j=0;j<7;j++)b.cone(a.x,j*.142,a.z,.55-.028*j,.52-.03*j,.134,hex(j%2?0xf2b74c:0xc98939),11);b.mat=0;oval8(b,a.x,.26,a.z+.482,.107,.055,.035,nightWood9)}
 }
 for(let j of [-1,1])for(let m=0;m<3;m++){
 let u=x+j*(v?10:5.4),w=z+(v?m*5+8:m*11+7);
 b.mat=3;b.cone(u,0,w,.13,.101,3.2,oak9,8);box9(b,3,nightWood9,u,3.2,w,1.54,.139,.148);lantern(b,u-j*.562,2.98,w,1.14);obstacle9(u,w,.13,.13)
 }
 }
 b.mat=0
}
const doorMesh9=meshFrom(b=>{
 for(let i=0;i<8;i++)box9(b,3,col(oak9,.85+.22*hash(i,1)),.114+i*.224,1.273,0,.222,2.545,.12);
 for(let j of [.16,.68,2.21,2.39])box9(b,5,nightWood9,.89,j,.084,1.78,.068,.061);
 b.mat=5;oval8(b,1.55,1.15,.174,.071,.093,.071,brass);
 for(let j of [.3,1.03,1.94])box9(b,5,brass,.149,j,.084,.228,.079,.076)
}),shutterMesh9=meshFrom(b=>{
 box9(b,3,white,.378,0,0,.75,1.43,.073);
 for(let j of [-1,1])box9(b,3,col(white,.61),.378,j*.49,.05,.75,.093,.093);
 for(let j=0;j<8;j++)box9(b,3,col(white,.71+j%2*.22),.376,.118*j-.41,.048,.67,.08,.057)
});
function fittings9(d,inRoom){
 let x=inRoom?0:d.x,z=inRoom?6.28:d.z+4.26;
 let angle=doorAngle15(d);
 draw(doorMesh9,model(x-.897,0,z,angle*(inRoom?1:-1)));
 if(inRoom){x=0;z=-6.24}
 let color=hex(d.p.k.roof).map(v=>v*1.37+.12);
 for(let j of [-1,1]){
 let u=x+j*(inRoom?3.67:2.56),tag=d.p.id+':'+d.serial+':'+j;
 let a=shutters9[tag]||(shutters9[tag]={open:null,t:.91});
 let goal=a.open??(P.time>6&&P.time<19);
 a.t=mix(a.t,goal?1:0,.127);
 for(let s of [-1,1])draw(shutterMesh9,model(u+s*.762,inRoom?2.1:1.76,z+.16,s*a.t*2.51,-s,1,1),color)
 }
}
const cart9=meshFrom(b=>{
 box9(b,3,oak9,0,.69,0,1.49,.188,2.55);
 for(let j of [-1,1]){
 box9(b,3,nightWood9,j*.52,.51,1.65,.119,.17,2.73);
 for(let i=0;i<3;i++){box9(b,3,pale9,.71*j,.859+i*.181,0,.09,.16,2.52);box9(b,3,pale9,0,.859+i*.181,1.25*j,1.49,.16,.096)}
 for(let k of [-1,1])box9(b,3,oak9,.72*j,.993,.955*k,.11,.86,.11)
 }
 for(let i=0;i<4;i++)oval8(b,.31*(i%2?1:-1),1.28,i*.47-.76,.412,.47,.48,hex(0xc6ac7c))
}),wheel9=meshFrom(b=>{
 b.mat=3;
 cord(b,Array.from({length:23},(_,j)=>[0,.61*Math.cos(j*TAU/22),.61*Math.sin(j*TAU/22)]),.069,nightWood9,7);
 for(let i=0;i<10;i++)cord(b,[[0,0,0],[0,.61*Math.cos(i*TAU/10),.61*Math.sin(i*TAU/10)]],.031,oak9,5);
 oval8(b,0,0,0,.14,.13,.13,brass)
});
function carts9(p){
 for(let i of [-1,1]){
 let x=p.x+i*(p.v?17:18),z=p.z+(p.v?-2:3)+Math.sin(worldTime*.24+i)*2.44;
 let m=model(x,0,z,i*PI*.065);
 draw(cart9,m);for(let j of [-1,1])draw(wheel9,pose(m,j*.86,.653,0,-z/.61));
 draw(shadowMesh,model(x,.065,z,0,.93,1,1.67))
 }
}
const stalks9=['flax','herb','grain'].map((t,i)=>meshFrom(b=>{for(let j=0;j<7;j++)shrub(b,hash(j,i)*1.43-.72,0,hash(i,j,86)*1.41-.71,.646,.88,j*1.12,i===1?7:6,1.15)}));
function drawCity9(){

 if(!land9())return;
 for(let p of places9){
 if(dist(P,p)>p.r+52)continue;
 if(dist(P,p)<49)carts9(p);
 for(let d of buildings9[p.id])if(dist(P,d)<37)fittings9(d,false);
 for(let a of beds9[p.id]){
 let h=P.life.plots[a.id];if(!h)continue;
 let size=clamp(1-(h.ready-time9())/10,.156,1.12);
 draw(stalks9[['flax','herb','grain'].indexOf(h.type)],model(a.x,.126,a.z,0,1,size,1));
 if(h.ready<=time9())draw(rig.spark,model(a.x,1.17+.09*Math.sin(worldTime*3),a.z,worldTime,1.87,2.44,1.62),[1,.8,.19])
 }
 }
 if(pup9){wolf(pup9,height(pup9.x,pup9.z));draw(shadowMesh,model(pup9.x,height(pup9.x,pup9.z)+.073,pup9.z,pup9.dir,.33,1,.51))}
}

let pup9=null;
