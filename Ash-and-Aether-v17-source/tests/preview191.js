// Actual frames from the software fallback. No overlays are composited over gameplay.
await Promise.all([flora8.decode(),flora17.decode()]);
let W=1000,H=572;
innerWidth=can.clientWidth=W;innerHeight=can.clientHeight=H;
P=mkState();begin();resize();P.day=122;
const result=createCanvas(1680,1622),paper=result.getContext('2d'),sky17=wrapSky12(bg);
paper.fillStyle='#0b1d25';paper.fillRect(0,0,result.width,result.height);
let shots=[
 [479,-184,-.035,-.19,0,11,'Lionspire','THE FIRST DRAWBRIDGE'],
 [481,93,1.24,-.21,0,10,'Grand Exchange','AVENUE SHOPS'],
 [480,-320,0,.08,0,15.55,'Hall of the Sun','AFTERNOON AUDIENCE'],
 [480,-264,.78,.04,0,12,'The royal gardens','INNER BAILEY'],
 [467,-260,-.33,-.14,7.5,9,'Curtain walk','GARDEN RAMPART'],
 [480,-319,0,.07,-10,12,'The deep treasury','B2   /   LIONSPIRE']
];
for(let [n,[x,z,ang,p,h,t,title,label]] of shots.entries()){
 P.time=t;move9(null,x,z,0,'');P.x=x;P.z=z;P.lift191=h;yaw=ang;pitch=p;playerYaw=ang+PI;py=height(P.x,P.z)+h;
 for(let j=0;j<4;j++)update(1/60);
 render();
 let view=createCanvas(W,H),ctx=view.getContext('2d');
 let [left,top]=$('sky').style.backgroundPosition.split(' ').map(parseFloat);
 ctx.drawImage(sky17,left,top,H*6,H*1.2);
 ctx.drawImage(can,0,0,W,H);
 let a=20+n%2*830,d=20+Math.floor(n/2)*532;
 paper.drawImage(view,a,d,810,462);
 paper.fillStyle='#f3dbab';paper.font='24px Georgia';paper.fillText(title,a+2,d+497);
 paper.textAlign='right';paper.fillStyle='#a4c2c5';paper.font='16px sans-serif';paper.fillText(label,a+803,d+495);paper.textAlign='left';
 if(process.env.FRAME_DIR)fs.writeFileSync(process.env.FRAME_DIR+'/view'+n+'.jpg',view.toBuffer('image/jpeg',95));
 console.log(title,py)
}
fs.writeFileSync(process.env.VIEW191||'../views191.jpg',result.toBuffer('image/jpeg',94))
