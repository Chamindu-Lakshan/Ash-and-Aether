function dog9(dt){
 let p=place9();
 if(!p||arena||P.room){pup9=null;return}
 let x=p.x+3.21,z=p.z+3.32;
 let a=pup9;
 if(!a||a.id!==p.id)a=pup9={dog:true,id:p.id,x,z,dir:0,phase:1.32,hit:0,color:0xd3995c,stride:0};
 a.moving=false;
 let d=dist(P,a);
 if(P.life.dog&&d>18&&!blocked(P.x+1,P.z+1)){a.x=P.x+1;a.z=P.z+1}
 if(P.life.dog&&d>1.72)walk(a,P.x,P.z,5.64,dt);
 else if(!P.life.dog&&d>2.71)walk(a,x+2.4*Math.sin(.42*worldTime),z+Math.cos(.51*worldTime)*2,1.41,dt);
 else a.dir+=angleDiff(bearing(a,P),a.dir)*.076
}
function near9(){
 if(!started||P.vault||arena||door9)return null;
 let p=here9(),picks=[],at=(x,z,type,label,data,r=2.6)=>{
 let d=Math.hypot(P.x-x,P.z-z);if(d<r)picks.push({x,z,type,label,data,d})
 };
 if(P.room){
 let b=room9();if(venue183(b))return nightPrompt183(b);if(P.room.floor)return null;for(let j of [-1,1])at(b.x+2.56*j,b.z+3.67,'window','Swing shutters',{b,j},1.28);
 at(b.x-.52,b.z-1.1,'teach',b.teacher+' · '+shops9[b.u][1],b,4.96);
 at(b.x-2.63,b.z+.83,'visitor','Talk to Lumi',null,1.43);
 }else if(p){
 for(let b of buildings9[p.id]){
 at(b.x,b.doorZ+.4,'enter',venue183(b)&&!nightOpen183()?'Closed · Opens at 17:00':'Walk in · '+b.name,b,2.88);
 for(let j of [-1,1])at(b.x+2.56*j,b.doorZ+.41,'window','Swing shutters',{b,j},1.68)
 }
 for(let j of [-1,1])at(p.x+j*(p.v?6.4:8.6),p.z-1.19,'stall','Trade at the market',p,3.16);
 for(let a of sites9[p.id])at(a.x,a.z,'gather',a.label,a,2.55);
 for(let a of beds9[p.id])at(a.x,a.z,'bed',a.label,a,2.15);
 if(pup9)at(pup9.x,pup9.z,'pet',P.life.dog?'Let dog roam':'Pet dog · follow me',pup9,2.1)
 }else if(land9()&&shore9(P.x,P.z)<4.9&&!water9()){
 at(P.x,P.z,'gather','Fish · '+wetName9(),{j:6,id:'fish'},1)
 }
 if(!p&&!picks.length&&land9()&&shore9(P.x,P.z)>5&&!townNear(P.x,P.z)&&!actors.some(a=>!a.dead&&dist(P,a)<3&&a.kind!=='enemy'))
 for(let c of chunks.values())for(let n of c.nodes9||[])if(Math.abs(P.x-n.x)<2.5)at(n.x,n.z,'gather',sources9[n.j][2],n,2.46);
 let a=picks.sort((u,v)=>u.d-v.d)[0];if(a)a.name=a.label;return a
}
function use9(a){
 sign9='';
 if(a.type==='enter')return enter9(a.data);
 if(a.type==='teach')return openPanel('lesson9');
 if(a.type==='bed'){bed9=a.data.id;return openPanel('garden9')}
 if(a.type==='stall')return openPanel('market9');
 if(a.type==='gather')return gather9(a.data);
 if(a.type==='visitor')return talk13(actors.find(v=>v.guest&&sameRoom15(v)&&v.id.startsWith('visitor-')));
 if(a.type==='pet'){P.life.dog=!P.life.dog;save(true);return notify(P.life.dog?'Hazel will follow you around town.':'Hazel returns to the market.')}
 if(a.type==='window'){
 let {b,j}=a.data,id=b.p.id+':'+b.serial+':'+j;
 let v=shutters9[id]||(shutters9[id]={t:1,open:null});v.open=!(v.open??(P.time>6&&P.time<19));notify(v.open?'Shutters opening':'Shutters closing')
 }
}
function civic9(out){
 let p=here9();if(!p||arena||P.room)return;
 let label=(x,y,z,s)=>{
 let v=project(x,y,z);if(v&&v[2]!==0&&v[0]>24&&v[0]<innerWidth-24&&v[1]>35&&v[1]<innerHeight-30)out.push('<span class="label9" style="left:'+v[0]+'px;top:'+v[1]+'px">'+s+'</span>')
 };
 for(let b of buildings9[p.id])if(Math.hypot(P.x-b.x,P.z-b.doorZ)<(innerWidth<650?11:19)&&P.z>b.doorZ)label(b.x,3.13,b.doorZ+.4,b.name);
 for(let a of sites9[p.id])if(dist(P,a)<7)label(a.x,1.43,a.z,stuff9[sources9[a.j][0]][0]);
 for(let j of [-1,1]){
 let x=p.x+j*(p.v?6.4:8.6),z=p.z-2.3;if(Math.hypot(P.x-x,P.z-z)<12)label(x,3.54,z,'Market')
 }
}
function lifestyle9(){
 let p=here9();if(!p||arena)return;
 let b=room9();
 $('questTitle').textContent=b?b.name:p.name;
 $('questDesc').textContent=b?floorName14(b,P.room.floor)+(floors14(b).length>1?' · East stairs, climb from the front, descend from the back.':' · Visit the counter.'):'Enter a guild to learn a trade. Visit the market to buy and sell.';
 $('progress').textContent=p.k.name+' · '+(b?shops9[b.u][1]:p.v?'Village':'Capital');
 $('taskAction').textContent=b?'Visit counter':'Town directory';
 const palace=palaceAt182(),hall=courtRoom182(palace);
 if(palace&&!b){
  $('questTitle').textContent=hall?.name||palace.name;
  $('questDesc').textContent=hall?'Interact for the court directory.':'Approach the north bridge to lower it. Explore the halls around the gardens.';
 }
 $('zone').textContent=b?b.name:hall?.name||palace?.name||p.name+' · '+p.k.name
}
function cityDots9(g){
 if(P.room||!land9())return;
 let p=place9(P.x,P.z,38);if(!p)return;
 let pt=(a,s,c)=>{g.fillStyle=c;g.fillRect(80+(a.x-P.x)*1.25-s/2,80+(a.z-P.z)*1.25-s/2,s,s)};
 for(let d of buildings9[p.id])pt(d,8,d.u===12?'#977155':'#ffdc84');
 for(let a of sites9[p.id])pt(a,3,'#5effc7');
 for(let a of beds9[p.id])pt(a,3,'#fff39c')
}

function coastMesh9(b,cx,cz){
 if(!land9())return;
 let x0=48*cx,z0=48*cz;
 if(shore9(x0+24,z0+24)>56)return;
 let ocean=oceanCoast14(x0+24,z0+24)<65;
 let point=(x,z)=>{
 let depth=shore9(x,z),shallow=clamp(1+depth*.052,0,1),tone=lerp7(hex(ocean?0x0c416b:0x185c75),hex(0x46ccc2),shallow);
 if(ocean&&Math.abs(depth)<2.8)tone=lerp7(tone,hex(0xe2f2df),(.65+.31*noise(x*.22,z*.22,32))*(1-Math.abs(depth)/2.8));return [[x,.013,z],[0,1,0],tone]
 };
 b.mat=.37;
 for(let x=x0;x<x0+48;x+=2)for(let z=z0;z<z0+48;z+=2){
 let f=shore9(x+1,z+1);if(f>3.1)continue;
 let a=point(x,z),d=point(x,z+2),c=point(x+2,z+2),q=point(x+2,z);
 for(let v of [a,d,c,a,c,q])b.v(...v)
 }
 for(let side of [-1,1])for(let j=-3;j<=3;j++){
 let shift=landShift14[continents14[continentAt14(x0+24,z0+24)].kingdoms[0]],z=240*j+shift[1],x=river9(240*j,side)+shift[0];if(oceanCoast14(x,z)<20)continue;
 if(Math.floor(x/48)!==cx||Math.floor(z/48)!==cz)continue;
 for(let i=-19;i<19;i++)box9(b,3,col(oak9,.92+.19*hash(j,i)),x+i+.5,.431,z,.979,.144,4.57);
 for(let f of [-1,1]){
 box9(b,3,nightWood9,x,1.29,z+f*2.21,38,.16,.17);
 for(let a=-18;a<=18;a+=3){
 b.mat=3;b.cone(x+a,-1.72,z+f*2.25,.167,.117,3.21,oak9,9);
 if(a%9===0)lantern(b,x+a,1.84,z+f*2.25,.86)
 }
 }
 }
 b.mat=0
}
function shoreGround9(x,z){
 if(!land9())return null;
 let p=place9(x,z);if(p){
 let a=Math.abs(x-p.x),d=z-p.z;
 if(a<4.88||Math.abs(d+7)<4||Math.abs(d-19)<3.11||Math.abs(a-17.9)<2.52||Math.abs(d-1)<3.95||Math.abs(d+28)<3)
 return col(hex(p.k.i===7?0xc4b898:p.k.i===1?0x8c96a3:p.k.i===3?0xc59261:0x9f8e7b),.93+hash(x,z)*.11)
 }
 let f=shore9(x,z);
 if(f<10)return col(hex(f<1.1?0xb8a075:0xf2d493),.82+.17*noise(x*.43,z*.43,45))
}
function road9(x,z){
 let p=place9(x,z);
 if(!p)return false;
 let a=Math.abs(x-p.x),d=z-p.z;
 return (!p.v&&d>42&&(Math.abs(a-45)<3||Math.abs(d-47)<3||Math.abs(d-122)<3))||a<4.88||Math.abs(d+7)<4||Math.abs(d-19)<3.11||Math.abs(a-17.9)<2.52||Math.abs(d-1)<3.95||Math.abs(d+28)<3
}
function swim9(m,o){
 let f=worldTime*3.14,s=clamp(o.speed*.43,0,1);
 for(let k=0;k<2;k++){
 let j=2*k-1,u=f+PI*k;
 let a=pose(m.spine,j*m.cfg.wide*.243,.41,0,-1.24+s*.45*Math.sin(u),0,j*(.48+.44*Math.cos(u)));
 let e=pose(a,0,-.323,0,-.47-.37*Math.sin(u));m.arms[k]=[a,e,pose(e,0,-.322,0,.59)]
 }
 return m
}
const garments9=realms9.map(k=>{
 let i=k.i,c=hex(k.roof),trim=hex(k.trim),main=hex(k.beam);
 let cloak=meshFrom(b=>{
 b.mat=10;
 let length=[.23,.21,.32,.42,.39,.273,.41,.24,.31][i];
 loft(b,[[-length,.265,.184],[.003,.232,.165],[.069,.219,.169]],(a,n)=>n===0?c:main,30,(p,a,j)=>{p[1]+=(j?0:.056*Math.cos((i%3+2)*a));return p});
 for(let j of [-1,1]){
 let x=j*.17;
 cord(b,[[x,.469,.019],[x,.434,.122],[x*.68,.33,.159],[(i%2?-.139:.071)*j,.087,.16],[.119*j,.01,.137]],i%2?.037:.029,c,9);
 b.mat=5;oval8(b,x,.403,.154,.026,.035,.014,trim);
 cord(b,[[j*.162,.034,.135],[j*.17,-length+.031,.163]],.01,trim);
 b.mat=10
 }
 b.mat=5;oval8(b,0,-.096,.187,.033,.051,.013,trim);
 if(i===1||i===0)for(let n=0;n<12;n++)oval8(b,.22*Math.sin(n*.524),.447,.136*Math.cos(n*.524),.079,.065,.068,i===1?white:pale9)
 });
 let plates=meshFrom(b=>{
 let n=2+i%4;
 for(let j=0;j<n;j++){
 let y=-.165+j*.059;
 b.mat=5;loft(b,[[y,.144,.145],[y+.016,.146,.145],[y+.073,.128,.133],[y+.126,.052,.08]],(x,q)=>q===0?trim:q===2?c:main,16,(p,a)=>{p[1]+=.041*Math.sin(a);return p})
 }
 if(i%2===0)for(let j=-1;j<=1;j++)cord(b,[[.074,.035,.077*j],[.156,.122,.085*j],[.186,.15+.011*i,.091*j]],[.034,.017,.001],trim,6)
 });
 let weapon=meshFrom(b=>{
 b.mat=9;cord(b,[[0,0,-.205],[0,0,.89]],.033,main,10);
 b.mat=5;let h=[.69,.75,.184,.246,.78,.63,.213,.84,.19][i];
 for(let j of [-1,1]){
 cord(b,[[0,0,h],[.122*j,0,h+.029],[j*(.11+.012*i),0,h+.117]],[.045,.033,.009],trim,8);
 let last;
 for(let n=0;n<=16;n++){
 let t=n/16,z=mix(h,1.312,t),s=Math.sin(t*PI),width=(i<2?.226:i===5||i===6?.119:.068)*(.42+.59*s)*(1-t**8);
 let sweep=i===8?.045*Math.sin(t*14):i===3||i===2||i===6?.21*t*t:i===0?.13*s:0;
 let v=[[sweep,.029,z],[sweep+j*width,0,z],[sweep,-.029,z]];
 if(last)for(let k=0;k<2;k++)b.quad(last[k],v[k],v[k+1],last[k+1],k===0?col(trim,1.28):k===1?c:steel);
 last=v
 }
 if(i===7)cord(b,[[0,0,.854],[j*.168,0,.933],[j*.161,0,1.238]],[.033,.036,.001],trim,9)
 }
 b.mat=6;oval8(b,0,.03,h,.029,.023,.051,trim)
 });
 return {cloak,plates,weapon}
});
function regalia9(a,bones,player){
 if(!player&&a.woman10&&adult14(a)){fashion13(a,bones);skirtMotion14(a,bones)}
 if(!player&&a.family14&&!adult14(a))return;
 if(!player&&a.civil===undefined)return;
 let [dress,arm]=player?P.life.wear:[places9[a.civil].k.i,a.teacher&&room9()?.u===1?places9[a.civil].k.i:-1];
 if(dress>=0)draw(garments9[dress].cloak,scaled7(bones.spine,bones.cfg.wide,1,bones.cfg.waist**.53));
 if(arm>=0)for(let j of [0,1])draw(garments9[arm].plates,scaled7(bones.arms[j][0],j?1:-1,1,1))
}
