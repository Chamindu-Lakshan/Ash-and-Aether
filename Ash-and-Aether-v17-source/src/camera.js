function setCreation(){resetLab7();portrait=false;$('inspect').querySelector('button:nth-child(2)').textContent='Portrait';spin=.25;resetAction();velX=velZ=vy=0;P=mkState();
 document.body.classList.add('creating');$('modal').classList.add('creation');resize();playerYaw=0;
 bodyControls7();faceMenu11();for(let id of ['skin','hair','armor','build','cape','cut','beard','face'])$(id).oninput=()=>P[id==='build'?'body':id]=(id==='cut'||id==='beard'||id==='face'?Number($(id).value):$(id).value)
}
function clearCreation(){document.body.classList.remove('creating');$('modal').classList.remove('creation');resize()}
$('guard').addEventListener('pointerdown',e=>{e.currentTarget.setPointerCapture(e.pointerId);defend(true)});
for(let k of ['pointerup','pointercancel','lostpointercapture'])$('guard').addEventListener(k,()=>defend(false));
window.addEventListener('pagehide',()=>{if(started)save(true)});

function showLabels(){if(!started)return;let out=[],spots=[];
 if(land9()&&!arena&&!P.room){let f=estate17(P.x,P.z,9);if(f){
  for(let [u,v,y,msg] of [[7,-11.8,3.44,'Packing stand'],[0,11.55,4.65,'Scenic view']]){
   let p=project(f.x+u,y,f.z+v);
   if(p&&p[0]>50&&p[0]<innerWidth-50&&p[1]>64&&p[1]<innerHeight-45)out.push('<span class="label9" style="left:'+p[0]+'px;top:'+p[1]+'px">'+msg+'</span>')
  }
 }}for(let a of actors){let d=dist(a,P);if(!sameRoom15(a)||a.guest||a.civil!==undefined&&!a.teacher&&d>4.8||a.away||d>22||a.dead>0||a.kind==='resource'&&d>8||a.kind==='npc'&&d>10&&a.role!=='Camp marshal'||a.kind==='dummy'&&(a.id!=='dummy0'||P.training>=3))continue;let p=project(a.x,(a.y15??height(a.x,a.z))+(a.boss?4.5:a.species==='beast'?1.7:2.6),a.z);if(!p||p[0]<0||p[0]>innerWidth||p[1]<0||p[1]>innerHeight)continue;for(let q of spots)if(Math.abs(q[0]-p[0])<130&&Math.abs(q[1]-p[1])<34)p[1]=q[1]-37;spots.push(p);out.push('<div class="targetlabel"  style="left:'+p[0]+'px;top:'+p[1]+'px;color:'+(a.kind==='enemy'?'#ffd0a5':'#ffe6ad')+'"><b>'+esc((a===focus?'◎  ':'')+a.name)+'</b>'+(a.wind>0?'<div style="color:#ffd599;background:#8e2b1c;padding:3px">Incoming strike</div>':a.task&&d<6?'<div>'+esc(a.task)+'</div>':'')+(a.kind==='enemy'?'<div class="hp"><i style="width:'+Math.max(0,a.hp/a.maxHp*100)+'%"></i></div>':'')+'</div>')}for(let f of floaters){let p=project(f.x,f.y+(.8-f.t)*1.6,f.z);if(p)out.push('<div class="float" style="left:'+p[0]+'px;top:'+p[1]+'px;opacity:'+clamp(f.t*2,0,1)+'">'+esc(f.text)+'</div>')}tags10(out);marks191(out);civic9(out);$('labels').innerHTML=out.join('')}
function tree(b,x,z,h,k){pine(b,x,z,h,k)}
function enrich(b,t){
 let x=t.x,z=t.z;
 for(let i=0;i<5;i++){
 let X=x-15+i*7,Z=z-13.24,H=t.id==='camp'?3:5;
 b.mat=3;
 for(let k of [0,H-.18,H*.5])b.box(X,k+.13,Z,5.48,.134,.14,hex(0x624532));
 for(let k of [-1,1]){let m=X+k*1.7;
 b.box(m,H*.65,Z+.01,.78,.96,.125,hex(0x251f1b));b.mat=6;b.box(m,H*.65,Z+.088,.54,.69,.032,hex(i%3?0xfabc66:0x9aada8));b.mat=3;b.box(m,H*.65,Z+.133,.06,.8,.055,hide);b.box(m,H*.65,Z+.137,.67,.053,.043,hide);
 b.box(m,H*.65-.47,Z+.095,1.12,.12,.35,hide);
 for(let j=0;j<5;j++)b.box(X+k*.6,.21+j*.41,Z+.02,.18,.37,.17,iron)}
 b.box(X,2.13,Z+.065,1.57,.16,.24,hide);b.mat=5;b.box(X-.32,1,Z+.09,.09,.12,.099,gold);
 b.mat=3;
 for(let side of [-1,1])for(let j=0;j<7;j++)b.box(X+side*(j+.5)*.43,H+1.6-(j+.5)*.223,z-16,.46,.12,6.18,hex(t.id==='wood'?0x41544d:t.id==='snow'?0xc3dcf4:t.id==='ash'?0x332639:0x673e31));
 if(i%2===0)for(let k=0;k<3;k++){let xx=X+1.8+k*.52,zz=Z+.6+(k%2)*.6;b.mat=3;b.cone(xx,0,zz,.34,.37,.84,hex(0x865439),10);b.mat=5;for(let h of [.14,.7])b.cone(xx,h,zz,.38,.38,.07,iron,10)}
 b.mat=0;
 }
 for(let side of [-1,1]){
 let X=x+side*9.7,Z=z+6;
 b.mat=4;b.cone(X,0,Z,.6,.32,1.24,iron);b.mat=5;b.cone(X,1.23,Z,.29,.56,.33,black);b.mat=6;
 for(let j=0;j<11;j++){let a=j*2.4;b.cone(X+.26*Math.sin(a),1.53,Z+.26*Math.cos(a),.19,0,.23+hash(j,1)*.49,hex(j%2?0xff9b38:0xffce6d),5)}
 b.mat=0;
 }
 for(let i=0;i<49;i++){
 let a=hash(i,1)*TAU,r=29+hash(i,7)*9;
 tree(b,x+r*Math.cos(a),z+r*Math.sin(a),3.5+hash(i,4)*10,hash(i,9));
 }
}
let worldColor,worldDepth,worldCache='',fastMode=false,movingAt=0;
