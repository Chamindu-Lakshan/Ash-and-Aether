// Actual frames from the software fallback. No overlays are composited over gameplay.
await Promise.all([flora8.decode(),flora17.decode()]);
let W=1000,H=572;
innerWidth=can.clientWidth=W;innerHeight=can.clientHeight=H;
P=mkState();begin();resize();P.day=122;
const result=createCanvas(2510,1622),paper=result.getContext('2d'),sky17=wrapSky12(bg);
paper.fillStyle='#0b1d25';paper.fillRect(0,0,result.width,result.height);
let shots=realms9.map(k=>{
 let q=cities192[k.i];if(!q)return [508,-242,.305,.23,0,11,'Solcourt','LIONSPIRE'];
 let d=91;
 return [q.cx+26,q.cz+76,.31,.23,0,11,q.name,q.palace.toUpperCase()]
});
for(let [n,[x,z,ang,p,h,t,title,label]] of shots.entries()){
 P.time=t;move9(null,x,z,0,'');P.x=x;P.z=z;P.lift191=h;yaw=ang;pitch=p;playerYaw=ang+PI;py=height(P.x,P.z)+h;
 P.road.mounted=true;P.road.active=6;startFlight11(39);
 for(let j=0;j<4;j++)update(1/60);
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
fs.writeFileSync(process.env.FLIGHT192||'../flight192.jpg',result.toBuffer('image/jpeg',94))
