// Small damped depth movement independent of the actual camera yaw.
const pan11={x:0,y:0,tx:0,ty:0};
function centerSky11(){pan11.tx=pan11.ty=0}
function aimSky11(e,u,v){
 if(e.pointerType==="touch"||pausePan12()||!mouse10||e.sourceCapabilities?.firesTouchEvents||modal||closeup||focus||lockId)return centerSky11();
 let locked=document.pointerLockElement===canvas,nx=locked?u/65:2*e.clientX/innerWidth-1,ny=locked?v/60:2*e.clientY/innerHeight-1;
 let dead=x=>Math.abs(x)<.04?0:clamp(x,-1,1);
 pan11.tx=-dead(nx)*Math.min(28,innerWidth*.032);pan11.ty=-dead(ny)*Math.min(16,innerHeight*.028)
}
function parallax11(dt){
 let p=pan11;if(pausePan12()||modal||!started||closeup||focus||lockId||!mouse10)centerSky11();
 let k=1-Math.exp(-4.8*dt);p.x+=k*(p.tx-p.x);p.y+=k*(p.ty-p.y);
 if(document.pointerLockElement===canvas){p.tx*=Math.exp(-dt*6);p.ty*=Math.exp(-dt*6)}
 for(let [id,d] of [['sky',.88],['night8',.52]])$(id).style.transform=`translate3d(${(d*p.x).toFixed(2)}px,${(d*p.y).toFixed(2)}px,0) scale(1.09)`
}
canvas.addEventListener('mouseleave',centerSky11);
canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')centerSky11()});
window.addEventListener('blur',centerSky11);
// Conservative bounds for runs of static triangles, no per-frame copies.
function batches11(mesh){
 let a=mesh.data,result=[];
 // Bucket the software copy of a static tile once by triangle centroid.
 if(mesh.location){
 let grid=new Map();
 for(let i=0;i<a.length;i+=30){
 let k=(Math.floor((a[i]+a[i+10]+a[i+20])/15)&65535)*65536+(Math.floor((a[i+2]+a[i+12]+a[i+22])/15)&65535);
 let q=grid.get(k);if(!q)grid.set(k,q=[]);q.push(i)
 }
 let sorted=new Float32Array(a.length),j=0;
 for(let group of grid.values())for(let start of group)for(let i=0;i<30;i++)sorted[j++]=a[start+i];
 mesh.data=a=sorted
 }
 for(let start=0;start<a.length;start+=600){
 let end=Math.min(a.length,start+600),lx=Infinity,ly=Infinity,lz=Infinity,hx=-Infinity,hy=-Infinity,hz=-Infinity;
 for(let i=start;i<end;i+=10){
 let x=a[i],y=a[i+1],z=a[i+2];lx=Math.min(x,lx);ly=Math.min(y,ly);lz=Math.min(z,lz);hx=Math.max(x,hx);hy=Math.max(y,hy);hz=Math.max(z,hz)
 }
 result.push({x:(lx+hx)*.5,y:(ly+hy)*.5,z:(lz+hz)*.5,r:.37+Math.hypot(hx-lx,hy-ly,hz-lz)*.5,start,end})
 }
 return result
}
function dispatch11(m,mat,tint){
 if(mat!==I||m.data.length<9600)return softwareDraw(m,mat,tint);
 let a=m.blocks11??=batches11(m),M=vp,beg=-1,last=0;
 let scaleX=1+Math.hypot(M[0],M[4],M[8]),scaleY=1+Math.hypot(M[1],M[5],M[9]);
 for(let b of a){
 let {x,y,z,r,start,end}=b,h=M[3]*x+M[7]*y+M[11]*z+M[15];
 let visible=h>-r&&h<(m.farH?rangeH+900:m.location&&rangeH?200:m.court192||reel17?.f.city19||reel17?.f.palace?185:94)+r&&Math.abs(M[0]*x+M[4]*y+M[8]*z+M[12])<h+r*scaleX&&Math.abs(M[1]*x+M[5]*y+M[9]*z+M[13])<h+r*scaleY;
 if(visible&&(!m.royalRanges||b.y+r>=m.royalRanges.plan.y-.24||eye[1]<m.royalRanges.plan.y+6)){if(beg<0)beg=start;last=end}
 else if(beg>=0){softwareDraw(m,mat,tint,beg,last);beg=-1}
 }
 if(beg>=0)softwareDraw(m,mat,tint,beg,last)
}
// Replace small, distant rig details with the inexpensive existing silhouettes.
function crowd11(a,y){
 let cfg=physique(a,false),s=cfg.s,r=model(a.x,y,a.z,a.dir,s,s,s);
 let poseA=gait(a,r,0,a.stride||0,false),tone=hex(a.color).map(v=>v+.36),skin=hex(subjects[a.face10][8]);
 draw(rig.chest,scaled7(poseA.spine,cfg.wide,1,1),tone);draw(rig.hips,poseA.hips,tone);
 draw(bespoke.skull,poseA.neck,skin);draw(simpleHair[a.cut10||0],poseA.neck,hex(a.dye10));
 for(let [u,v,w] of poseA.legs){draw(rig.thigh,u,tone);draw(rig.shin,v,tone);draw(rig.boot,w)}
 for(let [u,v] of poseA.arms){draw(rig.upper,u,tone);draw(rig.fore,v,skin)}
}
const telemetry11={frames:[],spikes:[],errors:[],last:0};
function frame11(now,start){
 let q=telemetry11,dt=q.last?now-q.last:0;q.last=now;
 if(!started||modal||document.hidden)return;
 let record={dt:+dt.toFixed(2),cpu:+(performance.now()-start).toFixed(2),actors:actors.length,chunks:chunks.size,state:motion11.state};
 lodStep12(dt);q.frames.push(record);if(q.frames.length>180)q.frames.shift();
 if(dt>34){q.spikes.push({...record,x:P.x,z:P.z});if(q.spikes.length>45)q.spikes.shift()}
 if(debug11)drawDebug11(q)
}
window.addEventListener('error',e=>{telemetry11.errors.push([motion11.state,e.message]);if(telemetry11.errors.length>32)telemetry11.errors.shift()});
function dump11(){download11('Ash-14-session.json',{version:13,...telemetry11,events:simLog11,zone:zoneId11(),mode:soft?'software':'webgl'})}
function devSpawn11(){
 if(!dev11||!land9()||arena)return;
 closePanel();addActor({id:'spar'+worldTime,kind:'enemy',species:'humanoid',name:'Sparring partner',color:0x975542,rank:2,hp:160,x:P.x-Math.sin(yaw)*3,z:P.z-Math.cos(yaw)*3,chunk:worldToChunk(P.x,P.z).join(',')})
}
function drawDebug11(q){
 let el=$('debug11'),w=el.width=innerWidth,h=el.height=innerHeight,g=el.getContext('2d'),a=q.frames.slice(-90),avg=a.reduce((n,v)=>n+v.dt,0)/a.length;
 let line=(p,t,c)=>{if(!p||!t)return;g.strokeStyle=c;g.beginPath();g.moveTo(...p);g.lineTo(...t);g.stroke()};
 let pt=(x,z)=>project(x,height(x,z)+.17,z);
 for(let k of chunks.keys()){
 let [x,z]=chunkToWorld(...k.split(',').map(Number));line(pt(x,z),pt(x+SIZE,z),'#77d4dd99');line(pt(x,z),pt(x,z+SIZE),'#77d4dd99')
 }
 for(let v of queryRegion(P.x,P.z,25)){
 let p=pt(v.x,v.z);if(!p)continue;
 if(v.kind==='enemy'){if(v.alert)line(p,pt(P.x,P.z),'#fd6966');g.strokeStyle=v.wind?'orange':'#ff4985';g.beginPath();g.arc(p[0],p[1],Math.min(110,260/Math.max(1,dist(v,P))),0,TAU);g.stroke()}
 if(v.goal11)line(p,pt(v.goal11.x,v.goal11.z),'#87ea99')
 }
 if(swing?.active11&&swing.prev)line(...swing.prev.map(p=>project(...p)),'#fff362');
 g.fillStyle='#061424e8';g.fillRect(10,h*.42,293,122);g.translate(20,h*.42+19);g.fillStyle='white';g.font='12px monospace';
 g.fillText(`${Math.round(1000/avg)} fps · ${avg.toFixed(1)} ms · ${soft?'CPU':'WebGL'} · v11`,0,0);
 g.fillText(`${actors.length} actors · ${chunks.size} chunks · ${motion11.state}`,0,18);
 g.fillText(`${saveStatus11||'Unsaved'} · ${P.journey.marks.length} pins · ${q.errors.length} errors`,0,36);
 a.forEach((f,i)=>{g.fillStyle=f.dt>33?'#f27d62':'#76dfc4';g.fillRect(i*3,92,2,-Math.min(45,f.dt*.7))})
}
