// Actual frames from the software fallback. No overlays are composited over gameplay.
await Promise.all([flora8.decode(),flora17.decode()]);
let W=1000,H=572;
innerWidth=can.clientWidth=W;innerHeight=can.clientHeight=H;
P=mkState();begin();resize();P.day=122;
const result=createCanvas(2510,1622),paper=result.getContext('2d'),sky17=wrapSky12(bg);
paper.fillStyle='#0b1d25';paper.fillRect(0,0,result.width,result.height);
// Cutaway render using the actual palace tile in isolation.
const portrait193=drawHuman;
drawHuman=(a,...rest)=>{if(a!==P)portrait193(a,...rest)};
for(let [n,plan] of plans193.entries()){
 const seat=plan.levels[0].props.find(o=>o.id===plan.throne);
 let title=realms9[n].city,label=plan.rooms[plan.throne].name.toUpperCase();
 let dist193=6.57;
 P.time=10;P.x=plan.cx+seat.x-dist193*Math.sin(seat.t);P.z=plan.cz+seat.z-dist193*Math.cos(seat.t);P.lift191=0;
 camDistance=2.06;yaw=seat.t+PI;pitch=-.069;py=floorY15();
 clearWorld();makeChunk(Math.floor(plan.cx/48),Math.floor(plan.cz/48));
 for(let a of actors)if(a.kind==='npc')a.away=true;
 render();
 let view=createCanvas(W,H),ctx=view.getContext('2d');
 let [left,top]=$('sky').style.backgroundPosition.split(' ').map(parseFloat);
 ctx.drawImage(sky17,left,top,H*6,H*1.2);
 ctx.drawImage(can,0,0,W,H);
 let a=20+n%3*830,d=20+Math.floor(n/3)*532;
 paper.drawImage(view,a,d,810,462);
 paper.fillStyle='#f3dbab';paper.font='24px Georgia';paper.fillText(title,a+2,d+497);
 paper.textAlign='right';paper.fillStyle='#a4c2c5';paper.font='16px sans-serif';paper.fillText(label,a+803,d+495);paper.textAlign='left';
 if(process.env.FRAME_DIR)fs.writeFileSync(process.env.FRAME_DIR+'/view'+n+'.jpg',view.toBuffer('image/jpeg',95));
 console.log(title,py)
}
fs.writeFileSync(process.env.HALLS193||'../halls193.jpg',result.toBuffer('image/jpeg',94))
