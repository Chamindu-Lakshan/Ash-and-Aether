// Layered, crossed leaf clusters. UV and local light are carried in the three color channels.
let leafPixels=null;
const plantImage=new Image();
plantImage.onload=()=>{
 const s=document.createElement('canvas');s.width=s.height=1024;
 const g=s.getContext('2d');g.drawImage(plantImage,0,0,1024,1024);
 if(soft)leafPixels=g.getImageData(0,0,1024,1024).data;
 else{
 gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.activeTexture(gl.TEXTURE0);leafPixels=true
 }
 worldCache=''
};
plantImage.src='@@assets/9.webp@@';
function sprig(b,x,y,z,w,h,a,t,v=1,slope=0){
 let m=b.mat,k=phen8(zone8(x,z));
 b.mat=t>=4?16:k===4?14:k===3?13:k===2&&t!==1||k===5?15:12;
 let type=t%4;
 let u=type%2*.5+.006,r=u+.488,p=type<2?.005:t>=4?.502:.514,q=type<2?t>=4?.447:.49:t>=4?.946:.922;
 let dx=Math.cos(a)*w*.5,dz=Math.sin(a)*w*.5,d=[0,1,0];
 let A=[[x-dx,y-slope,z-dz],d,[u,q,v*.83]],B=[[x+dx,y+slope,z+dz],d,[r,q,v*.83]],C=[[x+dx,y+h+slope,z+dz],d,[r,p,v*1.09]],D=[[x-dx,y+h-slope,z-dz],d,[u,p,v*1.09]];
 for(let c of [A,B,C,A,C,D])b.v(...c);b.mat=m
}
function shrub(b,x,y,z,w,h,a,k,gain=1){
 sprig(b,x,y,z,w,h,a,k,gain);sprig(b,x,y,z,w*.91,h*.95,a+1.51,k,gain*.92)
}
function pine(b,x,z,h,k){
 let y=height(x,z),season=phen8(zone8(x,z)),hell=season===4,ice=season===3;
 if(season===3&&date8().s!==3&&phen8(zone8(x+14,z+9))!==3)k=.78;if(season===5)return palm8(b,x,z,h*.88,k);
 let cherry=season===0&&k<.34;
 if(season===6)h*=1.23;
 let evergreen=zone8(x,z)==='summit'||k>.52&&season!==6,trunk=hex(hell?0x412838:0x69503d);
 let ox=Math.sin(x)*h*.044,oz=Math.cos(z)*h*.041;
 let at=(u,v,w)=>[x+u*h,y+v*h,z+w*h];
 b.mat=3;
 cord(b,[[x,y-.52,z],[x+ox*.5,y+h*.22,z+oz*.5],[x+ox,y+h*.56,z+oz],[x,y+h*.926,z]],[h*.047,h*.031,h*.019,.01],trunk,11);
 for(let i=0;i<4;i++){
 let a=i*1.57+k*5;
 cord(b,[at(0,.092,0),at(.07*Math.sin(a),.012,.07*Math.cos(a)),at(.14*Math.sin(a),-.038,.14*Math.cos(a))],[h*.035,h*.025,.01],trunk,5)
 }
 if(evergreen){
 for(let j=0;j<9;j++){
 let u=j/9,r=h*(.29-.217*u),a=j*2.4+3*k,cy=y+h*(.19+.78*u);
 for(let i=0;i<5;i++){
 let f=a+i*TAU/5,dx=Math.cos(f)*r,dz=Math.sin(f)*r;
 sprig(b,x+dx*.52,cy-r*.253,z+dz*.52,1.27*r,r*.82,f,1,.84+u*.3,-r*.146);
 if(j%2===0)sprig(b,x+dx*.64,cy-r*.17,z+dz*.64,.83*r,.68*r,f+1.47,1,.87+u*.25)
 }
 }
 }else{
 for(let i=0;i<9;i++){
 let a=i*2.4+k*7,r=.287-.017*i,dx=Math.cos(a)*r,dz=Math.sin(a)*r,f=.442+.037*i+.08*hash(i,x,88);
 let u=x+dx*h,w=z+dz*h;
 b.mat=3.19;cord(b,[[x+ox,y+(f-.22)*h,z+oz],at(dx*.56,f-.119,dz*.56),at(dx,f+.072,dz)],[.019*h,h*.013,.01],trunk,5);
 if(ice){
 let origin=at(dx,f+.072,dz);
 for(let f2 of [-1,1]){
 let fork=at(dx*1.12+.064*f2,f+.152,dz*1.12);
 cord(b,[origin,fork,at(dx*1.25+.12*f2,f+.224,dz*1.3)],[.009*h,.005*h,.001],trunk,6);
 cord(b,[fork,at(dx*1.05,f+.268,dz*1.11+.1*f2)],[.005*h,.001],trunk,5);
 }
 sprig(b,u,y+h*(f+.008),w,h*.314,h*.105,a,0,1.18);
 continue
 }
 shrub(b,u,y+h*(f-.098),w,h*.432,h*.335,a,cherry?4:0,.77+i*.033);
 sprig(b,u,y+h*(f-.02),w,h*.448,h*.307,a+.74,cherry?4:0,.89+i*.024)
 }
 if(!ice)shrub(b,x,y+h*.692,z,h*.49,h*.4,k*4,cherry?4:0,1.15)
 }
 shrub(b,x+.23,y-.12,z+.13,1.7,.97,k*6,3,.78);b.mat=0
}
function meadow(b,x,z,r,i){understory8(b,x,z,r,i)}
function outcrop(b,x,y,z,rx,ry,rz,k){
 b.mat=4;
 let tone=hex(P.realm==='abyss'?0x623947:Math.hypot(x-210,z-220)<80?0xc9ddef:0x939283);
 for(let t=0;t<3;t++){
 let u=t?x+Math.cos(t*3+k)*rx:x,w=t?z+Math.sin(t*3+k)*rz:z,scale=t?.26+.29*k:1;
 loft(b,[[-.88,.86],[-.14,1],[.49,.84],[.76,.55],[.97,.05]].map(([f,r])=>[y-.18+f*scale*ry,r*rx*scale,r*rz*scale,w,u]),(i,j)=>col(tone,.53+j*.135+hash(i,t)*.16),9,(p,a,j)=>{
 let v=hash(Math.floor(a*9),t,65)-.5;
 return [p[0]+rx*scale*(v*.31+j*.057),p[1]+ry*scale*v*.28,p[2]+rz*v*scale*.27]
 })
 }
 shrub(b,x-rx*.7,y-.38,z+rz*.65,1.64,.89,k*6,3,.92);b.mat=0
}

function lantern(b,x,y,z,size=1){
 let s=size;b.mat=5;b.cone(x,y-.12*s,z,.019*s,.021*s,.24*s,obsidian,6);
 b.cone(x,y-.22*s,z,.167*s,.042*s,.132*s,obsidian,8);
 b.mat=6;b.cone(x,y-.49*s,z,.105*s,.147*s,.286*s,hex(0xffd584),8);
 b.mat=5;b.cone(x,y-.544*s,z,.065*s,.147*s,.071*s,obsidian,8);
 for(let j of [-1,1])b.box(x+j*s*.103,y-.36*s,z,s*.028,s*.315,s*.032,obsidian)
}
function festoon(b,x,z,w,y,dip,c){
 let line=[];
 for(let i=0;i<=32;i++)line.push([x+w*(i/32-.5),y-Math.sin(i*PI/32)*dip,z+.28*Math.sin(i*.36)]);
 b.mat=0;cord(b,line,.023,leather,4);
 for(let i=1;i<32;i++){
 let [a,h,q]=line[i];
 if(i%8===0){lantern(b,a,h,q,1.1);continue}
 let tone=i%3===0?hex(0xf8cd73):i%3===1?c:hex(0x2d6274);
 b.mat=0;b.tri([a-.22,h+.018,q],[a,h-.49-.13*hash(i,9),q+.144],[a+.22,h-.015,q],tone,[.22,.24,1]);
 }
}
function landmark(b,t){
 let {x,z,id}=t;
 if(id==='ash'){
 for(let side of [-1,1]){
 let q=x+side*10.8,w=z-7.6;
 colliders.push({x:q,z:w,rx:1.11,rz:1.11});
 let P=[[q,-.18,w],[q,2.4,w],[q+side*.32,4.8,w],[q-side*.7,6.51,w],[q-side*3.33,8.33,w]];
 b.mat=4;cord(b,P,[1.29,.872,.72,.51,.013],hex(0x332539),8);
 b.mat=6;cord(b,P.map(([a,h,d],j)=>[a+.07*side,h,d+[1.29,.91,.76,.56,.015][j]]),[.13,.041,.09,.044,.007],hex(0xff782b),5);
 b.mat=4;
 for(let i=0;i<5;i++){
 let u=x+side*(2.32+i*2.7),v=z-21,h=13-i+4*hash(i,side,2);
 cord(b,[[u,-1.6,v],[u,h*.56,v],[u+side*1.3,h,v+1.5]],[1.31,.83,.05],hex(0x332132),6)
 }
 }
 for(let i=0;i<33;i++){
 let a=TAU*i/33,d=TAU*(i+1)/33;
 function arc(v){return [x+Math.cos(v)*2.65,9.16+Math.sin(v)*2.65,z-19]}
 b.mat=6;cord(b,[arc(a),arc(d)],.14,hex(0xff9027),5)
 }
 b.mat=6;cord(b,[[x,7.17,z-19],[x,9.16,z-19],[x,11.15,z-19]],[.006,.64,.006],hex(0xffcd65),6);
 }else if(id==='wood'){
 pine(b,x,z-22,27,.16);
 for(let side of [-1,1]){
 let u=x+side*11.8,v=z-8;
 pine(b,u,v,14,.09);colliders.push({x:u,z:v,rx:.72,rz:.72});
 for(let i=0;i<14;i++){
 let a=u-side*(i*1.1-2),p=z-10+.86*Math.cos(i*2.3),h=6+hash(i,side)*3;
 if(i<7){
 b.mat=3;cord(b,[[u,3.4,v],[u-side*2.62,5.53,v],[a,h,p]],[.25,.14,.056],leather,7);
 shrub(b,a,h-.32,p,4.7,2.63,i,0,.95)
 }
 if(i%2===0){
 b.mat=3;b.cone(a,h-2.13,p,.016,.017,2.14,leather,4);lantern(b,a,h-2.1,p,1.32)
 }
 }
 }
 }else if(id==='gold'||id==='snow'){
 let ice=id==='snow',wall=hex(ice?0x73889f:0xc3ad83),edge=ice?hex(0xbce8ff):brass,Z=z-24.2;
 for(let i=-6;i<=6;i++){
 b.mat=4;b.box(x+i*1.13,7.06,Z,.56,5,.53,wall);
 b.mat=5;b.box(x+i*1.13,9.56,Z,.81,.62,.85,edge);
 b.mat=6;b.box(x+i*1.13,8.32,Z+.31,.18,1.02,.072,hex(ice?0xb3e6fe:0xffcb65))
 }
 b.mat=4;b.box(x,9.6,Z,15.43,.31,.74,wall);
 if(ice){
 for(let side of [-1,1])for(let i=0;i<5;i++){
 let a=x+side*(11.9+hash(i,side)*1.43),p=z-10+i*4.6;
 b.mat=0;b.sphere(a,.036,p,2.37,.5+hash(i,6)*.43,2.45,hex(0xb7cde2),13,7);
 }
 for(let j=0;j<5;j++){
 let q=x-15+j*7;
 for(let i=-12;i<=12;i++){
 let u=q+i*.251,h=6.62-.131*Math.abs(i);
 b.mat=0;b.sphere(u,h,z-13,.265,.13,.232,hex(0xcbddec),9,5);
 let l=.14+.48*hash(j,i);b.mat=5;b.cone(u,h-l,z-12.84,.003,.062,l,hex(0x93c2ea),6)
 }
 }
 }else{
 b.mat=5;oval(b,x,10.02,Z-1.72,4.33,3.03,3.81,brass,28,13);b.cone(x,12.91,Z-1.72,.31,.01,2.34,brass,9);
 for(let side of [-1,1]){
 let u=x+side*10.52,v=z-7.53;colliders.push({x:u,z:v,rx:.71,rz:.71});
 b.mat=4;b.cone(u,0,v,.53,.42,6.22,wall,18);
 for(let h of [0,.41,5.92,6.26]){b.mat=5;b.cone(u,h,v,.67,.67,.26,brass,18)}
 b.mat=6;oval(b,u,6.85,v,.51,.51,.51,sunlit);
 banner(b,u,5.85,v+.51,hex(0x164183),1.47)
 }
 }
 }
 b.mat=0
}

function props(b,t){
 landmark(b,t);
 let {x,z,id}=t,ash=id==='ash',snow=id==='snow',wood=id==='wood';
 let flag=hex(ash?0x9b3026:wood?0x258063:snow?0x344c8e:0xb43836);
 if(id==='camp'||id==='gold')festoon(b,x,z+1,24,5.57,1.37,flag);
 for(let side of [-1,1]){
 let X=x+side*10.8;
 for(let j=0;j<2;j++){
 let Z=z+10.54-j*17;
 let u=X+side*.48;colliders.push({x:u,z:Z,rx:.26,rz:.26});colliders.push({x:u+side*1.61,z:Z+.26,rx:1.32,rz:.48});
 b.mat=4;b.cone(u,.046,Z,.34,.29,.49,iron,8);
 b.mat=3;b.cone(u,.46,Z,.13,.077,3.46,leather,8);
 b.box(u-side*.452,3.68,Z,1.38,.123,.132,hide);
 cord(b,[[u,3.19,Z],[u-side*.52,3.69,Z]],.062,leather);
 b.mat=5;b.cone(u,3.9,Z,.139,.014,.33,brass,8);
 lantern(b,u-side*.94,3.66,Z,1.51);
 for(let k=0;k<3;k++){
 let a=u+side*(.71+k*.91),y=.11+(k===1?.69:0);
 b.mat=3;b.box(a,y+.365,Z+.26,.853,.721,.783,hex(0x9b6542));
 for(let f of [-1,1]){
 b.box(a+f*.398,y+.36,Z+.69,.089,.764,.083,hide);
 b.box(a,y+.36+f*.339,Z+.69,.866,.094,.091,hide);
 }
 cord(b,[[a-.344,y+.061,Z+.7],[a+.345,y+.68,Z+.7]],.067,leather,4);
 }
 }
 for(let j=0;j<13;j++){
 let a=x+side*(12.63+.99*hash(j,6)),q=z-10+j*1.89;
 shrub(b,a,.008,q,1.26+.68*hash(j,8),.61+.53*hash(j,58),j*1.89,j%3===0?3:2,.97)
 }
 for(let j=0;j<4;j++){
 let a=x+side*(16+hash(j,7)*1.6),q=z-8+j*6.3;
 colliders.push({x:a,z:q,rx:.37,rz:.37});pine(b,a,q,6.2+2.34*hash(j,81),.21+j*.081)
 }
 for(let j=0;j<38;j++){
 let a=x+side*(2.6+.28*j),q=z+11.82+hash(j,14)*.65;
 let w=.3+hash(j,27)*.89;
 shrub(b,a,-.041,q,w*1.51,w*.509,j*.82,j%8?2:3,.94);
 if(j%2===1){b.mat=4;b.sphere(a-.11,.051,q+.06,.28,.113,.27,hex(0x7b7760),7,4)}
 }
 }
 for(let j=0;j<5;j++){
 let X=x-15+j*7,Z=z-12.97,H=id==='camp'?3:5;
 for(let i of [-1,1]){
 let a=X+1.72*i;
 b.mat=3;b.box(a,H*.65-.46,Z+.046,1.27,.21,.329,leather);
 for(let k=0;k<3;k++)sprig(b,a+(k-1)*.38,H*.65-.41,Z+.236,.7,.342+.131*hash(j,k),0,k===1?3:2);
 for(let k=0;k<5;k++)sprig(b,X+i*(2.41-.16*k),H-.57+k*.144,Z+.012,.94,.82-.042*k,.18,0,.8)
 }
 b.mat=3;b.box(X,H+.17,Z,5.96,.134,.148,hide);
 b.mat=5;b.sphere(X,H+.67,Z+.078,.33,.33,.112,brass,16,8);
 b.mat=6;b.sphere(X,H+.67,Z+.131,.266,.266,.089,hex(0xffcb69),16,7);
 b.mat=3;for(let k=0;k<2;k++)b.box(X,H+.67,Z+.23,k?.596:.052,k?.052:.596,.046,leather);
 b.mat=4;b.box(X+1.51,H+1.56,z-17.02,.66,1.36,.62,iron);b.box(X+1.51,H+2.23,z-17.02,.79,.22,.75,hide);
 }
 if(ash)for(let j=0;j<56;j++){
 let a=TAU*j/56,r=23+hash(j,88)*12,u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;
 if(Math.abs(u-x)<3)continue;
 colliders.push({x:u,z:v,rx:1.15,rz:1.15});let h=3+hash(j,5)*10;
 b.mat=4;cord(b,[[u,-1,v],[u+.37,h*.5,v],[u+1.4,h,v+.71]],[1.64,.97,.03],hex(0x442337),6);
 b.mat=6;cord(b,[[u,.21,v+1.13],[u+.37,h*.5,v+.98],[u+1.4,h,v+.71]],[.081,.049,.008],hex(0xff6f2c),4)
 }
 b.mat=0
}
function trail(b,cx,cz){
 let x0=cx*SIZE,z0=cz*SIZE;
 for(let t of towns){
 if(t.realm!==P.realm||Math.abs(x0+24-t.x)>32)continue;
 let stone=hex(t.id==='snow'?0x7887ac:t.id==='ash'?0x673f45:0x7e7b78);
 for(let j=0;j<32;j++){
 let z=z0+1.5*j,f=z-t.z;if(f<10.5||f>111)continue;
 let curve=q=>t.x+Math.sin(Math.max(0,q-15)*.086)*3.41;
 let p=(q,k)=>{let x=curve(q)+k*(1.64+.28*Math.sin(q*1.8));return [x,height(x,t.z+q)+.042,t.z+q]};
 if(f<11.9)f=11.9;if(curve(f)<x0||curve(f)>=x0+SIZE)continue;
 b.mat=2;b.quad(p(f,-1),p(f+1.5,-1),p(f+1.5,1),p(f,1),col(stone,.89+.14*hash(j,2)));
 for(let side of [-1,1]){
 let [x,y,u]=p(f,side);
 shrub(b,x,y-.091,u,1.45,.36+.51*hash(j,5),j*.64,2,.92);
 }
 }
 }
 b.mat=0
}

function settlement(b,t){
 props(b,t);
 let x=t.x,z=t.z,ash=t.id==='ash',ice=t.id==='snow';
 for(let i=0;i<5;i++){
 let X=x-15+i*7,Z=z-13.04,H=t.id==='camp'?3:5;
 b.mat=3;
 for(let j of [-1,1]){
 let u=X+j*1.7;
 for(let s of [-1,1])for(let k=0;k<3;k++)b.box(u+s*(.46+k*.113),H*.65,Z,.101,.91,.05,hex(i%2?0x3c4e45:0x70402a));
 cord(b,[[X+j*2.71,H+.04,Z],[X,H+1.64,Z]],.094,leather,6);
 cord(b,[[X+j*2.46,H-.93,Z],[X+j*1.6,H,Z]],.079,leather,5);
 b.box(X+j*.57,.99,Z,.117,2.07,.27,leather)
 }
 b.box(X,H+.64,Z,.128,1.33,.088,leather);
 for(let j=0;j<7;j++)b.box(X-.407+.135*j,1,Z+.021,.123,1.96,.1,col(leather,.86+.35*hash(i,j)));
 for(let y of [.26,1.62]){b.mat=5;b.box(X,y,Z+.08,.98,.055,.043,obsidian)}
 b.mat=6;b.box(X-.81,1.8,Z+.13,.13,.22,.12,sunlit);
 b.mat=5;b.cone(X-.81,1.91,Z+.13,.159,.04,.11,obsidian,6);
 if(i%2){
 let base=hex(ash?0x761c19:ice?0x365277:t.id==='wood'?0x326246:i===1?0x395254:0x883e30);
 for(let j=0;j<11;j++){
 let a=X+(j-5.5)*.45;
 let c=j%2?base:hex(0xc5a971);
 b.mat=10;b.quad([a,2.75,Z],[a+.45,2.75,Z],[a+.45,2.16,Z+2.03],[a,2.16,Z+2.03],c,[0,1,.31]);
 b.box(a+.225,2.06,Z+2.03,.45,.2,.034,c);b.tri([a,1.96,Z+2.03],[a+.45,1.96,Z+2.03],[a+.225,1.81,Z+2.03],c,[0,0,1]);
 }
 b.mat=3;for(let s of [-1,1])b.cone(X+2.35*s,0,Z+1.96,.054,.048,2.42,leather,7);
 b.box(X,.43,Z+1.44,4.43,.84,.75,leather);b.box(X,.88,Z+1.44,4.56,.093,.84,brass);
 b.mat=0;for(let k=0;k<27;k++)b.sphere(X-1.74+hash(i,k)*3.45,.99,Z+1.16+hash(k,2)*.61,.116,.09,.09,hex(k%3?0xb74a24:0xd2a83c),5,3)
 }
 }
 for(let side of [-1,1]){
 let xx=x+side*11.9;
 for(let i=0;i<320;i++){
 let zz=z+hash(i,side)*28-12,dx=side*(.12+hash(i,side,23)*4.5),y=zz<z+11.9?.071:0;
 let r=.052+.19*hash(i,side,72),clr=col(hex(ash?0x91462a:ice?0xb3bfc2:0x707438),.52+hash(i,4)*.85);
 let a=xx+dx;
 b.mat=0;
 for(let j=-1;j<=1;j++)b.tri([a-.04,y,zz],[a+.047,y,zz+.016],[a+j*.13,y+r*(1-.26*Math.abs(j)),zz+r*.2],clr,[0,.93,.36])
 }
 }
 b.mat=0
}
const canine={
 body:meshFrom(b=>{
 oval(b,0,0,.09,.31,.36,.629,white);
 oval(b,0,.054,.368,.345,.391,.329,hex(0xb5afab));
 oval(b,0,.003,-.428,.269,.272,.312,hex(0xccc5c0));
 for(let j=0;j<16;j++){let a=j*TAU/16;cord(b,[[Math.sin(a)*.27,.08+Math.cos(a)*.295,.37],[Math.sin(a)*.343,.11+Math.cos(a)*.368,.28],[Math.sin(a)*.29,.04+Math.cos(a)*.367,.02]],[.064,.072,.003],col(white,.62+.37*hash(j,8)),5)}
 }),
 head:meshFrom(b=>{
 oval(b,0,0,0,.218,.245,.291,hex(0xaaa39d));
 oval(b,0,-.076,.226,.132,.113,.224,hex(0xcac6c3));
 oval(b,0,-.062,.428,.083,.055,.046,black,8,5);
 for(let s of [-1,1]){
 b.cone(s*.137,.11,-.077,.103,.006,.287,hex(0xb1a9a1),8);
 b.tri([s*.197,.154,.005],[s*.137,.343,-.043],[s*.071,.14,.001],hide,[0,.3,1]);
 oval(b,s*.122,.027,.219,.052,.033,.025,black);
 b.mat=6;oval(b,s*.124,.031,.24,.029,.012,.016,hex(0xff7c21),7,4);b.mat=0
 }
 }),
 upper:meshFrom(b=>{loft(b,[[-.36,.065,.066],[-.22,.095,.11],[-.06,.13,.161],[.09,.119,.122],[.174,.05,.041]],hex(0xb2aaa0),10)}),
 calf:meshFrom(b=>{loft(b,[[-.389,.065,.08],[-.25,.04,.049],[-.14,.067,.074,-.026],[.062,.061,.067]],hex(0x8b8177),9);oval(b,0,-.371,.051,.083,.072,.141,hex(0xc6b6a9),8,5)}),
 tail:meshFrom(b=>cord(b,[[0,0,0],[0,-.067,-.217],[0,-.18,-.428],[0,-.228,-.69]],[.061,.117,.101,.012],hex(0x958f8b),9))
};
function wolf(a,y){
 let r=a.moving?1:0,f=a.stride||0,s=a.dog?.72:a.trial?1.13:1.04;
 let root=model(a.x,y+.734*s+Math.abs(Math.sin(f))*.064*r,a.z,a.dir,s,s,s),tint=hex(a.color);
 if(a.hit>0)tint=[1,.4,.29];
 draw(canine.body,root,tint);draw(canine.tail,pose(root,0,.09,-.546,0,(a.dog?.77:.43)*Math.sin(f+worldTime*(a.dog?9:2))),tint);
 draw(canine.head,pose(root,0,.226+Math.sin(worldTime*3)*.023,.617,a.wind>0?-.32:a.release>0?.33:.13,.12*r*Math.sin(f)),tint);
 for(let k of [-1,1])for(let j of [-1,1]){
 let a1=k*j*r*Math.sin(f)*.62,a2=k*Math.max(0,k*j*Math.cos(f))*.81*r;
 let up=pose(root,j*.201,-.021,.406*k,a1-a2*.43),low=pose(up,0,-.323,0,a2);
 draw(canine.upper,up,tint);draw(canine.calf,low,tint)
 }
}

function mass(a){return a===P?(P.classId==='Vanguard'?1.28:1)*(1+bonuses6().def*.003):a.boss?3.7:a.species==='beast'?.91:a.trial?1.52:1.1}
function poiseMax(a){return Math.round(mass(a)*57+Math.min(a.rank||0,12)*3)}
function impulse(a,dir,magnitude){
 let q=magnitude/mass(a);kick7(a,dir,q);a.kx=clamp((a.kx||0)+Math.sin(dir)*q,-14,14);a.kz=clamp((a.kz||0)+Math.cos(dir)*q,-14,14)
}
