await flora8.decode();P=mkState();innerWidth=can.clientWidth=960;innerHeight=can.clientHeight=540;begin();resize();
const pic=(name)=>{render();let c=createCanvas(can.width,can.height),g=c.getContext('2d');g.fillStyle='#293340';g.fillRect(0,0,c.width,c.height);if(!studio6())g.drawImage(bg,1900,64,1130,630,0,0,c.width,c.height);g.drawImage(can,0,0);fs.writeFileSync('/tmp/'+name+'.jpg',c.toBuffer('image/jpeg',90))};
pic('camp12');P.classId='Ranger';openPanel('inventory');for(let a of [1.56,2.4,3.14])for(let k of ['Idle','Strike']){lab7.clip=k;lab7.time=.33;portrait=false;spin=a;pic(k+a)}
closePanel();P.time=19;activeNpc=actors.find(a=>a.id==='camp-npc0');getBond(activeNpc).value=97;P.spouse=activeNpc.id;openPanel('dialogue');request12();startScene12();stepScene12(3);pic('evening12');finishScene12(false);P.time=10;P.x=-3;P.z=-6;py=height(P.x,P.z);yaw=.13;pic('smith12');
openPanel('map');focus11(0,0,.043);fs.writeFileSync('/tmp/map12.jpg',$('chart').toBuffer('image/jpeg',90))
