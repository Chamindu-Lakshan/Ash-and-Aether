await Promise.all([flora8.decode(),flora17.decode()]);
let W=720,H=470;
innerWidth=can.clientWidth=W;innerHeight=can.clientHeight=H;
P=mkState();begin();resize();P.day=122;
const result=createCanvas(2088,1550),paper=result.getContext('2d'),sky17=wrapSky12(bg);
paper.fillStyle='#0b1d25';paper.fillRect(0,0,result.width,result.height);
paper.font='32px Georgia';paper.fillStyle='#ffe2a9';paper.fillText('ASH & AETHER    /    The Age of Kingdoms     •     Nine royal courts',24,50);
for(const [i,p] of precincts182.entries()){
 const f={...p,palace:true,id:'royal'+i};
 move9(null,p.x,p.z-37,0,'');P.time=12;P.day=119;py=height(P.x,P.z);
 for(let j=0;j<3;j++)update(1/60);
 p.angle=0;tour17(f);reel17.t=3.3;render();
 const view=createCanvas(W,H),ctx=view.getContext('2d');
 const [left,top]=$('sky').style.backgroundPosition.split(' ').map(parseFloat);
 ctx.drawImage(sky17,left,top,H*6,H*1.2);ctx.drawImage(can,0,0,W,H);
 let x=24+i%3*687,y=76+Math.floor(i/3)*491;
 paper.drawImage(view,x,y,666,435);paper.textAlign='left';
 paper.fillStyle='#f3dbab';paper.font='25px Georgia';paper.fillText(p.name,x+1,y+467);
 paper.textAlign='right';paper.fillStyle='#a4c2c5';paper.font='18px sans-serif';paper.fillText(p.k.name.split(' —')[0].toUpperCase(),x+663,y+466);stopTour17();
 console.log(p.name)
}
fs.writeFileSync(process.env.GALLERY19||'../nine19.jpg',result.toBuffer('image/jpeg',93))
