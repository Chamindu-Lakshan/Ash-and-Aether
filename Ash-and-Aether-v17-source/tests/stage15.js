const assert=require('node:assert/strict');await flora8.decode();innerWidth=can.clientWidth=760;innerHeight=can.clientHeight=480;P=mkState();begin();resize();
const stage=createCanvas(1520,1440),g=stage.getContext('2d');g.fillStyle='#aac9d9';g.fillRect(0,0,1520,1440);
function shot(i){render();g.drawImage(can,i%2*760,Math.floor(i/2)*480,760,480);console.log('rendered',i)}
move9(null,-13,155,0,'');P.time=10;for(let i=0;i<35;i++){update(1/60);doorAngle15(buildings9[8][12])}shot(0);
P.x=-13;P.z=150.03;syncHouse15();yaw=0;shot(1);
P.x=-9.88;P.z=149;P.room.elevation=1.62;py=1.62;syncHouse15();yaw=0;shot(2);
P.x=-13.66;P.z=151.92;P.room.elevation=3.24;py=3.24;syncHouse15();yaw=0;shot(3);
move9(null,0,146,0,'Town');let a=actors.find(a=>a.silk13!=null&&a.civil===8);P.x=a.x;P.z=a.z+1;a.dir=0;P.time=10;talk13(a);let r=relation12(a);r.affinity=95;r.romanceFlag=true;getBond(a).value=92;P.profile.ageConfirmed14=true;mode14('romantic');renderPanel();beginPortrait(a);shot(4);endPortrait();
askGesture14('dance');startGesture14();assert(scene12);stepScene12(2.4);shot(5);finishScene12(false);
fs.writeFileSync('/tmp/stage15.jpg',stage.toBuffer('image/jpeg',92));
