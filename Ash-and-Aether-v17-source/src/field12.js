const toolData12=['axe','pick','sickle','spade','smoker','scythe','rod','hoe','can'].map((animSet,j)=>({animSet,impactFrame:j===6?.88:.73,staminaCost:j<2?3:1,decalType:['chips','ore','leaf','pit','smoke','grain','water','furrow','water'][j]}));
let hazard12=0,falls12=new Map();
const stump12=meshFrom(b=>{b.mat=3;b.cone(0,0,0,.32,.24,.37,oak9,10);b.cone(0,.37,0,.24,.235,.03,pale9,10)});
const earth12=meshFrom(b=>{b.mat=4;b.cone(0,-.05,0,.9,.77,.12,hide,18);b.cone(0,.074,0,.72,.69,.03,black,19)});
const saplings12=new Map();
function treeMesh12(n){
 let region=capital9(n.x,n.z).i;
 let variant=region===2?15:region===5||region===8?12:region===3||region===7?13:0;
 let key=100*variant+phen8(zone8(n.x,n.z))*10+Math.floor(n.r*4);
 if(!saplings12.has(key)){
 let b=new MeshBuilder();
 if(variant===15&&n.r<.48)bough17(b,n.x,height(n.x,n.z),n.z,5+n.r*4,region,15);
 else if(variant===13&&n.r<.53)palm8(b,n.x,n.z,5+n.r*4,n.r);
 else{pine(b,n.x,n.z,4+n.r*5,n.r);if(variant===12)plant17(b,n.x,height(n.x,n.z),n.z,1.95,1.13,n.r,12)}
 let y=height(n.x,n.z);for(let j=0;j<b.a.length;j+=10){b.a[j]-=n.x;b.a[j+1]-=y;b.a[j+2]-=n.z}
 saplings12.set(key,b.mesh())
 }
 return saplings12.get(key)
}
function drawField12(){
 for(let f of fixturesNear12()){
 let y=height(f.x,f.z)+.1;
 draw(shadowMesh,model(f.x,y,f.z,0,1.09,1,.7));draw(stations3D12[f.station],model(f.x,y,f.z,0))
 }
 if(!land9())return;
 for(let c of chunks.values())for(let n of c.nodes9||[]){
 if(n.j!==0||dist(P,n)>(low12?51:87))continue;
 let dx=n.x-eye[0],dz=n.z-eye[2],u=Math.sin(yaw),v=Math.cos(yaw),z=-(dx*u+dz*v);
 if(z<-6||Math.abs(dx*v-dz*u)>8+Math.max(z,0)*.6*canvas.width/canvas.height)continue;
 let m=model(n.x,height(n.x,n.z),n.z,0);
 if(P.life.cool[n.id]>time9()){
 draw(stump12,m);let d=worldTime-(falls12.get(n.id)??-100);
 if(d<2){let a=Math.min(1.53,d*d*1.64)-Math.max(0,.15*Math.sin((d-.97)*10))*(d>.97?1:0);draw(treeMesh12(n),pose(m,0,.21,0,a,0,0))}
 }else draw(treeMesh12(n),m)
 }
 for(let q of P.profile.patches[worldToChunk(P.x,P.z).join(',')]||[])draw(earth12,model(q.x,height(q.x,q.z),q.z,0))
 if(work10?.a.j===1&&work10.a.x!=null){let a=work10.a;draw(ringMesh,model(a.x,height(a.x,a.z)+.45,a.z,0,.5+work10.age,1,.5+work10.age),[1,.48,.1])}
}
function restoreField12(v,p){
 for(let [k,arr] of Object.entries(v.patches||{}).slice(-128))if(/^-?\d+,-?\d+$/.test(k)&&Array.isArray(arr))p.patches[k]=arr.filter(q=>q&&Number.isFinite(q.x)&&Number.isFinite(q.z)).slice(-18).map(q=>({x:q.x,z:q.z}));
 for(let [k,vv] of Object.entries(v.chains||{}))if(/^[0-8]$/.test(k)&&Number.isInteger(vv))p.chains[k]=vv;
 for(let [k,vv] of Object.entries(v.tilled||{}))if(/^\d+-[0-3]$/.test(k)&&vv)(p.tilled??={})[k]=true
}
function dig12(){
 if(!land9()||riding10()||water9()||arena||townNear(P.x,P.z)||place9()||P.sta<6||work10)return;
 let x=Math.round(P.x),z=Math.round(P.z),key=worldToChunk(x,z).join(','),arr=P.profile.patches[key]??=[];
 if(arr.some(p=>dist(p,{x,z})<2))return $('fieldMsg12').textContent='Already dug here. Move two metres away.';
 closePanel();work10={a:{j:3},age:0,duration:1.35,rank:rankTool10('Pottery'),done12(){
 arr.push({x,z});if(arr.length>18)arr.shift();P.sta-=6;let k=hash(x,z,243)>.84?'gem':'clay';give9(k,1);notify('Unearthed '+stuff9[k][0]);save(true)
 }}
}
const strata12=['Topsoil','Limestone','Deep slate','Aether seam'];
function shaft12(d){
 if(!underground9()||Math.abs(P.z)<9||Math.abs(P.x)>3||Math.abs(d)!==1)return;
 P.profile.depth=clamp(P.profile.depth+d,0,3);hazard12=0;scene9(P.profile.depth>=2?'deep':'mine',0,10.9);notify(strata12[P.profile.depth]+' · return to the lift to ascend')
}
function charter12(i){
 let p=P.profile;if(here9()?.k.i!==i||P.journey.rep[i]<6)return;
 let step=p.chains[i]||0;if(step<0&&-step===P.day)return;
 let k=step===1?'cloth':step===2?'steel':'board';
 if(!qty9(k)||P.gold<8)return;
 give9(k,-1);P.gold-=8;p.chains[i]=step===2?-P.day:Math.max(0,step)+1;
 if(step===2){rep11(i,8);P.kit.spark+=2;exp(55)}
 save(true);renderPanel()
}
function fieldPanel12(){
 let i=here9()?.k.i,q=P.profile.chains[i]||0;
 return `${land9()&&!arena?'<div class="where9"><h3>Farm work</h3><p>Gather crops in a field. Bring two portions to the striped stand between 06:00 and 19:00. Beds and orders refresh at midnight. Visit the lantern arch for a scenic view.</p><button onclick="farms17()">Explore farms</button></div>':''}<p id="fieldMsg12">Dig in dry wilderness for clay or a buried gem. Use a garden bed to till, plant, water and harvest. Crops wither two days after ripening.</p><button onclick="dig12()" ${!land9()||townNear(P.x,P.z)||place9()||P.sta<6||riding10()||water9()?'disabled':''}>Dig · 6 stamina</button>
 ${underground9()?`<div class="hearth"><h3>${strata12[P.profile.depth]} · Gas ${Math.round(hazard12)}%</h3><p>Use the lift near the tunnel ends. Return to the entrance for fresh air. High gas triggers evacuation.</p><button onclick="shaft12(-1)">Ascend</button> <button onclick="shaft12(1)">Descend</button></div>`:''}
 ${i!=null?`<section class="hearth"><h3>${realms9[i].name} · Relief wagon</h3><p>6 standing required · Deliver a plank, cloth and steel in order. Each step costs 8g. Earn 8 standing, 55 XP and two shards.</p><button onclick="charter12(${i})" ${q===-P.day||P.journey.rep[i]<6?'disabled':''}>${q===-P.day?'Complete today':'Supply '+['plank','cloth','steel'][Math.max(0,q)]}</button></section>`:''}`
}
function tick12(dt){
 framing12=Math.max(0,framing12-dt*.55);let b=P.profile.billet;
 if(b&&['quench','shape'].includes(b.stage))b.temp=Math.max(25,b.temp-dt*5);
 if(work10){let w=work10,t=toolData12[w.a.j],f=w.age/w.duration;
 if(!w.hit12&&f>=t.impactFrame){w.hit12=true;sound('strike');if(w.a.x!=null)burst(w.a,[1,.64,.27])}}
 if(underground9()){
 hazard12=clamp(hazard12+dt*(P.z>9?-12:P.profile.depth>=2?2.5:0),0,100);
 if(hazard12>=100){hazard12=P.profile.depth=0;scene9('mine',0,11);notify('Gas alarm · evacuated to the surface lift')}
 }else hazard12=0
}
function farm12(op){
 let id=bed9,a=P.life.plots[id],p=P.profile;
 if(!id||!level9('Farming')||work10)return;
 closePanel();work10={a:{j:op==='water'?8:op==='take'?5:7},rank:rankTool10('Farming'),age:0,duration:.94,done12(){
 P.sta=Math.max(0,P.sta-1);
 if(op==='till'){delete P.life.plots[id];(p.tilled??={})[id]=true;save(true)}
 else if(p.tilled?.[id]||a){grow9(op);if(op==='take'&&!P.life.plots[id]){delete p.tilled?.[id];save(true)}}
 openPanel('garden9')
 }}
}
