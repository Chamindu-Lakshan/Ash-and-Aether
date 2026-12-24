// A staged gallery, using the in-game portrait camera at Dawnwatch.
await flora8.decode();
P=mkState();innerWidth=can.clientWidth=640;innerHeight=can.clientHeight=680;begin();resize();
let a=actors.find(a=>a.id==='silk-0');P.time=11;P.x=0;P.z=10;py=height(P.x,P.z);
let out=createCanvas(1664,1382),g=out.getContext('2d');
g.fillStyle='#0d1922';g.fillRect(0,0,out.width,out.height);
g.fillStyle='#ffe1ad';g.font='54px DejaVu Serif';g.fillText('Silk & Starlight',32,75);
g.textAlign='right';g.font='bold 19px DejaVu Sans';g.fillStyle='#c1a57b';g.fillText('ASH & AETHER    /    XIII      •      RESIDENT PORTRAITS',1630,66);g.textAlign='left';
beginPortrait(a);pitch=.025;
for(let [k,i] of [0,1,2,4,9,6].entries()){
 Object.assign(a,homes13[i],{x:0,z:8,dir:0});identity10(a);
 yaw=[.19,-.22,.02,-.17,.2,-.08][k];render();
 let x=32+(k%3)*538,y=110+Math.floor(k/3)*628;
 g.fillStyle='#182932';g.fillRect(x,y,524,612);
 g.drawImage(bg,930+38*k,0,750,780,x,y,524,528);g.drawImage(can,x,y,524,528);
 let fade=g.createLinearGradient(0,y+425,0,y+528);fade.addColorStop(0,'#18293200');fade.addColorStop(1,'#182932');g.fillStyle=fade;g.fillRect(x,y+425,524,103);
 g.fillStyle='#ffe0ac';g.font='37px DejaVu Serif';g.fillText(a.name,x+20,y+553);
 g.fillStyle='#bdd3d5';g.font='19px DejaVu Sans';g.fillText(a.role+'   /   '+a.location,x+20,y+586)
}
fs.writeFileSync(process.argv[4]?.endsWith('.jpg')?process.argv[4]:'/tmp/Silk.jpg',out.toBuffer('image/jpeg',94))
