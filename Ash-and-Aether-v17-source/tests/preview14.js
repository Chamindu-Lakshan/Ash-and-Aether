await flora8.decode();
const W=850,H=510;innerWidth=can.clientWidth=W;innerHeight=can.clientHeight=H;P=mkState();begin();resize();
let out=createCanvas(1740,1680),g=out.getContext('2d'),sky=wrapSky12(bg);
g.fillStyle='#0a1622';g.fillRect(0,0,out.width,out.height);
g.font='51px DejaVu Serif';g.fillStyle='#f4dfb6';g.fillText('Four Horizons',30,72);g.font='bold 19px DejaVu Sans';g.fillStyle='#9ac1c5';g.fillText('ASH & AETHER  /  XIV   •   SOFTWARE RENDERER',1040,68);
function shot(i,title,sub,atlas=false){
 let x=25+(i%2)*855,y=100+Math.floor(i/2)*523;
 g.save();g.beginPath();g.rect(x,y,W,H-4);g.clip();g.fillStyle='#15283a';g.fillRect(x,y,W,H-4);
 if(atlas){g.drawImage($('chart'),0,0,1100,700,x,y,W,450)}else{
 let sx=parseFloat($('sky').style.backgroundPosition)||0;
 g.drawImage(sky,sx+x,y-60,H*6,H*1.2);g.drawImage(sky,sx+x+H*6,y-60,H*6,H*1.2);
 g.drawImage(can,x,y,W,450);
 }
 g.fillStyle='#15283a';g.fillRect(x,y+450,W,56);g.fillStyle='#f0d6a7';g.font='25px DejaVu Serif';g.fillText(title,x+15,y+474);
 g.fillStyle='#9bbbc3';g.font='14px DejaVu Sans';g.fillText(sub,x+15,y+495);g.restore()
}
openPanel('map');chart11.fog=false;focus11(900,0,.092);shot(0,'The four continents','Nine capitals, land roads and intercontinental sea lanes',true);closePanel();
let k=realms9[5];move9(null,k.x,k.z+8,0,'Jade Quay');P.time=10;yaw=.04;pitch=.12;render();shot(1,'Jade Quay','The Elven Kingdom · Elarion');
const inn=buildings9[k.i*2].find(b=>b.u===12);
move9({p:k.i*2,b:inn.serial,floor:1},0,3.8,0,'Inn');yaw=.1;pitch=.05;render();shot(2,'Guest quarters','Second-storey inn rooms, rentable beds and stairs');
const castle=buildings9[k.i*2].find(b=>b.u===13);move9({p:k.i*2,b:castle.serial,floor:1},0,3.7,0,'Library');yaw=-.2;pitch=.06;render();shot(3,'Royal library','The castle’s upper floor');
move9(null,k.x,k.z+8,0,'Capital');let a=actors.find(a=>a.silk13!=null&&a.civil===k.i*2);P.x=a.x;P.z=a.z+1;py=height(P.x,P.z);a.dir=0;beginPortrait(a);yaw=.14;pitch=.03;render();shot(4,'Resident portrait','Tailored dress, animated locks and face shading');endPortrait();
P.time=19;talk13(a);let b=getBond(a);b.value=95;b.lastDate=1;let r=relation12(a);r.affinity=95;r.romanceFlag=true;P.profile.ageConfirmed14=true;P.profile.intimacyMode='romantic';askGesture14('hold');startGesture14();stepScene12(2.3);render();shot(5,'A shared moment','Fully clothed hand-holding animation · adult partners');finishScene12(false);
fs.writeFileSync(process.argv[4]||'/tmp/preview14.jpg',out.toBuffer('image/jpeg',94));
