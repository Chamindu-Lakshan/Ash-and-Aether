// Scripted capture with separate caption and CSS-sky compositing for the headless renderer.
await flora8.decode();const W=960,H=540;innerWidth=can.clientWidth=W;innerHeight=can.clientHeight=H;
let skyDay=wrapSky12(bg),skyNight=wrapSky12(await loadImage('assets/4.webp'));
let c=createCanvas(W,H),g=c.getContext('2d'),count=0;
const path=process.argv[4]||'/tmp/ash12';fs.mkdirSync(path,{recursive:true});
function pic(label,title,atlas=false){
 g.fillStyle='#0e1927';g.fillRect(0,0,W,H);
 if(!atlas){
 let s=skyState8(),x=parseFloat($('sky').style.backgroundPosition);
 for(let [img,a] of [[skyDay,1],[skyNight,1-s.twilight]]){
 g.globalAlpha=a;g.drawImage(img,x,-64,H*6,H*1.2);g.drawImage(img,x+H*6,-64,H*6,H*1.2)
 }
 g.globalAlpha=1;g.drawImage(can,0,0,W,H)
 }else g.drawImage($('chart'),0,0,W,H);
 let glow=g.createLinearGradient(0,H-160,0,H);glow.addColorStop(0,'#040b1600');glow.addColorStop(1,'#040b16ef');g.fillStyle=glow;g.fillRect(0,H-160,W,161);
 g.fillStyle='#ffcf86';g.font='bold 14px DejaVu Sans';g.fillText(label,35,H-70);
 g.fillStyle='#fff5d8';g.font='30px DejaVu Serif';g.fillText(title,34,H-29);
 fs.writeFileSync(path+'/'+String(count++).padStart(4,'0')+'.jpg',c.toBuffer('image/jpeg',94))
}
P=mkState();begin();resize();P.time=10;P.classId='Ranger';keys.w=true;
for(let i=0;i<36;i++){if(i===25)keys.w=false;for(let j=0;j<5;j++)update(1/60);yaw=-.13+i*.006;render();pic('ASH & AETHER    /    XIII','Dawnwatch • Silk & Starlight')}
P.x=-4;P.z=-6;py=0;playerYaw=PI;P.road.drawn=false;
for(let i=0;i<35;i++){yaw=.37-i*.023;worldTime+=1/12;render();pic('BLACKSMITHING','The four stations of the forge')}
openPanel('map');chart11.fog=false;focus11(0,0,.043);
for(let j=0;j<23;j++)pic('CARTOGRAPHY','The outer islands',true);
closePanel();P.x=0;P.z=12;P.time=19;activeNpc=actors.find(a=>a.id==='camp-npc0');getBond(activeNpc).value=97;P.spouse=activeNpc.id;P.profile.intimacyMode='romantic';openPanel('dialogue');request12();startScene12();
for(let i=0;i<48;i++){stepScene12(.228);pic('DAWNWATCH    /    DUSK',$('line12').textContent)}
console.log(count+' frames')
