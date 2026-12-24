// Filmstrip from four playable locations using the software renderer and embedded sky.
await Promise.all([flora8.decode(),flora17.decode()]);
let W=1024,H=584;
innerWidth=can.clientWidth=W;innerHeight=can.clientHeight=H;
P=mkState();begin();resize();P.day=122;
const result=createCanvas(1680,1622),paper=result.getContext('2d'),sky17=wrapSky12(bg);
paper.fillStyle='#0b1d25';paper.fillRect(0,0,result.width,result.height);
async function capture17(n,i,u,idx,t,ang,camera,layer,subtitle){
 let f=n>=4?places9[i]:{...precincts182[i],palace:true,id:'pan'};P.time=t;
 move9(null,f.x,f.z+idx,0,'');P.x=f.x+u;P.z=f.z+idx;P.walk19=layer;yaw=ang;pitch=camera;playerYaw=PI;py=height(P.x,P.z)+layer;
 for(let j=0;j<4;j++)update(1/60);
 precincts182[f.k.i].angle=0;if(n===0){tour17(f);reel17.t=3.5}if(n>=4){townTour19();reel17.t=3.25} render();
 let view17=createCanvas(W,H),ctx17=view17.getContext('2d');
 let [left,top]=$('sky').style.backgroundPosition.split(' ').map(parseFloat);
 ctx17.drawImage(sky17,left,top,H*6,H*1.2);
 ctx17.drawImage(can,0,0,W,H);
 let x=20+n%2*830,y=20+Math.floor(n/2)*532;
 paper.drawImage(view17,x,y,810,462);
 paper.fillStyle='#f3dbab';paper.font='24px Georgia';paper.fillText(f.name,x+2,y+497);
 paper.textAlign='right';paper.fillStyle='#a4c2c5';paper.font='16px sans-serif';paper.fillText(subtitle,x+803,y+495);paper.textAlign='left';
 if(process.env.FRAME_DIR)fs.writeFileSync(process.env.FRAME_DIR+'/field'+idx+'.png',view17.toBuffer('image/png'));
 if(reel17)stopTour17();console.log('Captured',f.name);
}
await capture17(0,4,0,-37,10,Math.PI,0,0,'AURELIA   /   ROYAL SUMMIT');
await capture17(1,2,34.5,-5,10,0,.07,5.2,'AKEBANA   /   EAST PATROL');
await capture17(2,4,0,10,12.18,Math.PI,.07,0,'SOLCOURT   /   THE NOON AUDIENCE');
await capture17(3,7,33,-25,15,.18,.28,9.6,'THALASSA   /   UPPER LOOKOUT');
await capture17(4,8,0,1,10,Math.PI,0,0,'AURELIA   /   GUILD ROW');
await capture17(5,5,0,1,14,Math.PI,0,0,'AKEBANA   /   VILLAGE GREEN');
fs.writeFileSync(process.env.VIEW19||'../views19.jpg',result.toBuffer('image/jpeg',94))
