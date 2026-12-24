// Filmstrip from four playable locations using the software renderer and embedded sky.
await Promise.all([flora8.decode(),flora17.decode()]);
let W=1024,H=584;
innerWidth=can.clientWidth=W;innerHeight=can.clientHeight=H;
P=mkState();begin();resize();P.day=122;
const result=createCanvas(1680,1090),paper=result.getContext('2d'),sky17=wrapSky12(bg);
paper.fillStyle='#0b1d25';paper.fillRect(0,0,result.width,result.height);
async function capture17(n,idx,t,ang,camera,subtitle){
 let f=estates17[idx];P.time=t;
 move9(null,f.x,f.z+(camera?11.6:7.2),0,'');yaw=ang;pitch=.115;playerYaw=PI;py=height(P.x,P.z);
 for(let j=0;j<110;j++)update(1/60);
 if(camera){tour17(f);if(!reel17)throw Error('Missing tour');reel17.t=camera}
 render();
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
await capture17(0,8,10,.03,0,'AURELIA');
await capture17(1,10,9,0,3.4,'HAIYUN');
await capture17(2,16,11,.06,0,'VEYRA');
await capture17(3,14,14,0,6.3,'THALASSA');
fs.writeFileSync(process.env.WORLD_PREVIEW||'/tmp/views17.jpg',result.toBuffer('image/jpeg',95))
