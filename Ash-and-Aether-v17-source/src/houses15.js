// Global positions and a single vertical stack. Per-building geometry is shared by style.
const rise15=3.24, run15=4.2, half15=run15/2, stairsX15=3.1;
const suites15=[[-2.34,-1.4],[.97,-1.4],[-2.34,1.4],[.97,1.4]];
const interiors15=new Map();
function building15(x,z,margin=0){
 let p=place9(x,z,6);if(!p)return null;
 return buildings9[p.id].find(d=>Math.abs(x-d.x)<4.33+margin&&Math.abs(z-d.z)<4.03+margin)||null
}
function shell15(b,d,h){
 let {x,z,p}=d,wall=hex(p.k.wall),beam=hex(p.k.beam);
 for(let j of [-1,1]){
 box9(b,4,wall,x+j*4.2,h/2,z,.24,h,8);
 box9(b,4,wall,x+j*2.68,h/2,z+3.92,3.28,h,.22);
 box9(b,3,beam,x+j*4.33,.16,z,.14,.32,8);
 }
 box9(b,4,wall,x,h/2,z-3.9,8.42,h,.25);
 box9(b,4,wall,x,(h+2.67)/2,z+3.92,2.12,h-2.67,.22);
 for(let H of [3.25,h-.18])if(H<h){
 for(let j of [-1,1]){box9(b,3,beam,x+j*4.35,H,z,.18,.2,8.2);box9(b,3,beam,x,H,z+j*4.065,8.8,.2,.15)}
 }
 box9(b,3,beam,x,h-.06,z,8.55,.12,8)
}
// Remove only paving over actual cellar openings. The rim is hidden under the walls.
function cut15(b,x,z,step,cellars,color){
 for(let d of cellars){
 let l=Math.max(x,d.x+2.14),r=Math.min(x+step,d.x+4.03),a=Math.max(z,d.z-half15),c=Math.min(z+step,d.z+half15);
 if(l>=r||a>=c)continue;
 function rect(l,r,a,c){if(l<r&&a<c)b.quad([l,0,a],[l,0,c],[r,0,c],[r,0,a],color,[0,1,0])}
 rect(x,l,z,z+step);rect(r,x+step,z,z+step);rect(l,r,z,a);rect(l,r,c,z+step);return true
 }return false
}
function interior15(d){
 let key=d.p.k.i+'/'+d.u+'/'+(d.u===12&&P.life.furn?1:0);
 if(interiors15.has(key))return interiors15.get(key);
 let k=d.p.k,beam=hex(k.beam),tint=hex(k.roof),golden=hex(k.trim),wall=hex(k.wall),levels=floors14(d);
 let mesh=meshFrom(b=>{
 for(let n of levels){
 let y=n*rise15,above=levels.includes(n+1),below=levels.includes(n-1);
 let box=(m,c,x,h,z,w,a,l)=>box9(b,m,c,x,y+h,z,w,a,l);
 if(n<0){for(let j of [-1,1]){box(4,wall,j*4.2,1.6,0,.21,3.26,8);box(4,wall,0,1.6,j*3.9,8.4,3.26,.23)}}
 box(3,pale9,-1,-.06,0,6.3,.16,8);
 if(!below)box(3,pale9,3.13,-.06,0,2,.16,8);
 else for(let j of [-1,1])box(3,pale9,3.13,-.06,3.05*j,2,.16,1.9);
 box(10,tint,-.73,.032,0,1.55,.026,7.3);
 for(let j of [-1,1]){
 box(10,golden,-.73+j*.705,.049,0,.04,.012,7.3);
 box(3,beam,j*4.03,1.56,0,.14,3.14,.21);
 box(3,beam,j*4.02,2.96,0,.13,.21,7.7);
 box(3,beam,-.85,2.92,j*3.46,6.3,.18,.21);
 }
 lantern(b,-2.48,y+2.58,-.5,.88);lantern(b,1.31,y+2.58,.25,.74);
 if(above){
 for(let i=0;i<18;i++){
 let v=(i+1)/18,z=half15-run15*(i+.5)/18;
 box(3,beam,3.11,v*rise15-.16,z,1.91,.31,run15/18+.006);
 box(3,pale9,3.11,v*rise15-.028,z,1.93,.066,run15/18+.012);
 if(i%3===0)box(3,beam,2.17,v*rise15+.43,z,.076,.87,.08)
 }
 cord(b,[[2.17,y+.96,half15],[2.17,y+rise15+.96,-half15]],.056,beam,8)
 }
 if(above||below){
 for(let z of [-2.07,2.07]){box(3,beam,2.16,.48,z,.14,.96,.14);box(5,golden,2.16,.99,z,.17,.09,.17)}
 if(below){box(3,beam,2.16,.9,0,.077,.099,4.2);for(let j=-3;j<=3;j++)box(3,beam,2.16,.44,j*.5,.054,.86,.061)}
 if(!above){box(3,beam,3.1,.86,2.08,1.9,.13,.13);box(3,beam,3.1,.42,2.08,1.9,.1,.1)}
 }
 if(n===0){
 box(3,beam,-.53,.49,-1.67,3.04,.92,.67);box(3,oak9,-.53,1,-1.67,3.16,.16,.87);
 for(let i=-1;i<=1;i++)box(3,pale9,-.53+i*.98,.53,-1.32,.91,.64,.05);
 for(let i=0;i<5;i++)box(10,i%2?tint:golden,.47,1.115+i*.067,-1.61,.54,.063,.36);
 lantern(b,-1.78,y+1.46,-1.62,.72);
 if(d.u===1||d.u===4){box(4,wall,-3.6,1,0,.93,2,2);box(6,hex(0xe27929),-3.1,.9,0,.04,.62,1.12)}
 if(d.u===16){
  box(3,beam,2.94,.33,-2.13,1.36,.63,2.4);box(10,linen,2.94,.72,-2.13,1.32,.18,2.34);
  box(10,tint,2.94,.83,-1.8,1.34,.09,1.67);oval8(b,2.94,.88,-2.91,.5,.16,.27,white)
 }
 if(d.u===18){
  for(let j of [-1,1]){box(4,wall,j*2.26,1.34,-2.92,.48,2.68,.48);lantern(b,j*2.26,2.84,-2.92,.93)}
  banner(b,0,2.93,-3.59,tint,1.64)
 }
 if(d.u===12&&P.life.furn)box(3,oak9,-3.45,.37,2.7,.95,.71,.75);
 }else if(n<0){
 for(let i=0;i<5;i++){let z=-2.65+i*1.22;b.mat=3;b.cone(-3.25,y,z,.47,.49,1.13,oak9,12);for(let h of [.22,.95])box(5,iron,-3.25,h,z,.98,.09,.96)}
 box(3,beam,.42,.42,-2.8,1.49,.81,.78);box(5,golden,.42,.64,-2.8,1.52,.1,.81)
 }else if(d.u===12){
 for(let [i,[x,z]] of suites15.entries()){
 box(3,beam,x,.32,z,1.37,.64,2.06);box(10,linen,x,.71,z,1.34,.18,2.01);
 box(10,tint,x,.834,z+.33,1.37,.1,1.34);box(10,golden,x,.89,z-.23,1.39,.024,.064);
 oval8(b,x,y+.88,z-.66,.52,.126,.27,white);
 box(3,beam,x,.65,z-1,1.4,1.32,.11);
 box(3,beam,x,1.52,.03,2.02,3.04,.14);
 box(3,beam,x+(i%2?.83:-.83),.52,z-.64,.34,1.05,.5);
 }
 }else if(venue183(d)){nightInterior183(b,y,box,tint)
 }else if(n===1){
 for(let l=0;l<5;l++){
 box(3,beam,-3.72,.24+l*.54,0,.54,.084,6.58);
 for(let j=0;j<28;j++)box(10,hex([0x644044,0x355462,0x8a6d3b,0x594869][(j+l)%4]),-3.68,.48+l*.54,-3.08+j*.227,.35,.38+.08*hash(l,j),.19)
 }
 }else{
 box(3,oak9,-2.34,.82,-1.07,2.76,.16,1.16);box(3,beam,-2.34,.39,-1.07,1.56,.78,.65);banner(b,-.84,y+2.96,-3.59,tint,1.43)
 }
 if(n===0||n===3){box(3,beam,-3.48,.29,1.25,.69,.56,1.68);box(10,tint,-3.48,.61,1.25,.7,.08,1.67)}
 }
 });
 if(interiors15.size>=22){let k=interiors15.keys().next().value;if(gpu)gl.deleteBuffer(interiors15.get(k).b);interiors15.delete(k)}
 interiors15.set(key,mesh);return mesh
}
function drawRooms15(){
 homeDecor183();
 if(!land9())return;
 let p=place9(P.x,P.z,18);if(!p)return;
 for(let d of buildings9[p.id])if(dist(P,d)<13)draw(interior15(d),model(d.x,0,d.z,0))
}
function hosts15(d,key){
 if(venue183(d))return nightStaff183(d,key);
 let k=d.p.k;
 for(let guest of [false,true])addActor({id:(guest?'visitor-':'teach-')+d.p.id+'-'+d.serial,name:guest?'Lumi':d.teacher,role:guest?'Visitor':shops9[d.u][1],teacher:!guest,civil:d.p.id,guest,house15:d.serial,kind:'npc',x:d.x+(guest?-2.63:-.52),z:d.z+(guest?.83:-2.73),chunk:key,color:guest?k.beam:k.roof})
}
function sameRoom15(a){if((a.bank191||a.agent192)&&a!==buddy)return !a.away&&Math.abs(floorY15()-a.y15)<1.52;
 if(atEast191(a))return false;if((P.walk19||a.court19)&&a!==P&&Math.abs((a.court19&&a.watch18?wallY19:0)-(P.walk19||0))>1.32)return false;
 if(a.night183)return nightOpen183()&&adult14(a)&&P.room?.p===a.civil&&P.room.b===a.house15&&!P.room.floor;
 if(venue183(room9())&&!adult14(a)&&a!==P)return false;
 if(a.house15!=null)return P.room?P.room.p===a.civil&&P.room.b===a.house15&&!P.room.floor:dist(a,P)<10&&clearLine(a,P);
 return !P.room||a===buddy||a===P
}
function support15(d,x,z,h){
 let u=x-d.x,v=z-d.z,fs=floors14(d),n=clamp(Math.round(h/rise15),fs[0],fs.at(-1));
 if(u>2.13&&Math.abs(v)<half15&&fs.length>1){
 let f=(half15-v)/run15;return rise15*(clamp(Math.round(h/rise15-f),fs[0],fs.at(-1)-1)+f)
 }
 return n*rise15
}
function blockHouse15(x,z,r,walk=false){
 let d=building15(x,z,r+.22);if(!d)return false;
 let u=x-d.x,v=z-d.z,abs=Math.abs;
 if(abs(u)>4.33+r||abs(v)>4.1+r)return false;
 let current=room9()===d,h=current?P.room.elevation:0;
 // The room flag clears at the threshold, before the player's collision radius clears the door.
 if(venue183(d)&&!current&&!nightOpen183()){
  const exiting=walk&&v>=4.03&&z>=P.z&&P.z-d.z>=4.03&&P.z-d.z<4.11+r&&abs(P.x-d.x)<.97;
  if(!exiting)return true
 }
 if(abs(u)>4.07-r||v< -3.76+r)return true;
 if(v>3.79-r&&(abs(u)>.97-r||h>1||h< -1||riding10()))return true;
 if(!walk||!current)return false;
 let fs=floors14(d),n=Math.round(h/rise15);
 if(fs.length>1&&abs(v)<half15+r*.48&&abs(u-2.14)<r+.055)return true;
 if(Math.abs(support15(d,x,z,h)-h)>.51)return true;
 if(n===1&&venue183(d)&&((abs(u+.9)<1.82+r&&abs(abs(v)-2.56)<.45+r)||(abs(u+2.77)<.6+r&&abs(v)<1+r)))return true;
 if(n===0&&d.u===16&&abs(u-2.94)<.68+r&&abs(v+2.13)<1.2+r)return true;
 if(n===0&&d.u===12&&P.life.furn&&abs(u+3.45)<.48+r&&abs(v-2.7)<.38+r)return true;
 if(n===0&&((abs(u+.53)<1.58+r&&abs(v+1.67)<.44+r)||(abs(u+3.48)<.36+r&&abs(v-1.25)<.85+r)||([1,4].includes(d.u)&&u< -3+r&&abs(v)<1+r)))return true;
 if(n>0&&d.u===12&&suites15.some(([a,b])=>abs(u-a)<.69+r&&abs(v-b)<1.03+r||abs(u-a)<1+r&&abs(v-.03)<.08+r))return true;
 return n===-1&&(u< -2.7+r||abs(u-.42)<.75+r&&abs(v+2.8)<.42+r)||n===1&&d.u!==12&&u< -3.39+r||n>=2&&d.u!==12&&abs(u+2.34)<1.38+r&&abs(v+1.07)<.58+r
}
function floorY15(){return P.room?.elevation??(height(P.x,P.z)+walkHeight19()+(city191()||region192()?P.lift191||0:0))}
function syncHouse15(){
 if(!land9()||airborne11()||riding10()){P.room=null;return}
 let d=building15(P.x,P.z);
 if(!d){P.room=null;return}
 let prev=room9()===d?P.room.elevation:0,h=support15(d,P.x,P.z,prev),floor=Math.round(h/rise15);
 if(!P.room||P.room.floor!==floor)notify(d.name+' · '+floorName14(d,floor));
 P.room={p:d.p.id,b:d.serial,floor,elevation:h};
 if(vy<=0&&Math.abs(py-prev)<.16){py=h;vy=0}
}
function bedNear15(){
 let d=room9();if(d?.u!==12||P.room.floor<1||Math.abs(P.room.elevation-P.room.floor*rise15)>.05)return -1;
 return suites15.findIndex(([x,z])=>Math.hypot(P.x-d.x-x,P.z-d.z-z)<1.72)
}
function leased15(i=bedNear15()){return i>=0&&(!!owns183(i)||P.profile.inn14[innKey14(i)]>time9())}
function floorPrompt14(){
 let b=room9();if(!b||arena)return null;
 if(venue183(b))return nightPrompt183(b);
 let i=bedNear15(),n=P.room.floor;
 if(i>=0)return {x:P.x,z:P.z,label:leased15(i)?'Rest until morning · Room '+(i+1):'Rent room '+(i+1)+' · '+(6+6*n)+' G',action9:()=>rent14(i)};
 if(n===0&&P.room.elevation===0){
 if(Math.hypot(P.x-b.x+3.48,P.z-b.z-1.25)<1.36)return {x:P.x,z:P.z,label:'Sit on the bench',action9:()=>bench15(b)};
 return null
 }
 return {x:P.x,z:P.z,label:floorName14(b,n),action9:()=>notify(n<0?'Treasury records trace the earliest sea routes.':b.u===12?'Approach a bed to rent a room.':'Walk along the stairs on the east wall.')}
}
function enter9(b){if(venue183(b)&&!nightOpen183())return notify('Open from 17:00 to 02:00.');if(!b||riding10())return notify('Dismount to enter.');closePanel();b.open15=worldTime+4;notify('Walk through the open doorway.')}
function doorAngle15(d){
 let near=(!venue183(d)||nightOpen183()||room9()===d||Math.abs(P.z-d.doorZ)<.45)&&!riding10()&&Math.abs(P.x-d.x)<1.68&&Math.abs(P.z-d.doorZ)<2.6;
 let dt=clamp(worldTime-(d.tick15??worldTime),0,.1);d.tick15=worldTime;
 d.angle15=mix(d.angle15||0,near||d.open15>worldTime?1.56:0,1-Math.exp(-14*dt));return d.angle15
}
