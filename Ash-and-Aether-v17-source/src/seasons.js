const races8=['Human','Sylvan','Stonekin','Drakeborn'], gifts8=['Balanced · +10 health','Leaf ears · +20 mana and faster steps','Stout build · +34 health','Crown horns · +5 attack'];
const months8='March April May June July August September October November December January February'.split(' ');
const seasons8=['Spring','Summer','Autumn','Winter'];
function date8(){
 let d=Math.max(0,Math.floor(P.day)-1),m=Math.floor(d/30)%12;
 return {d:d%30+1,m,y:Math.floor(d/360)+1,s:Math.floor(m/3)}
}
function clock8(){return String(P.time|0).padStart(2,'0')+':'+String(Math.floor(P.time%1*60)).padStart(2,'0')}
const zones8={
 meadow:['Dawn meadows','Deciduous woods, wildflowers and winter snow.'],
 highland:['Ironpeak highlands','Short green summers and a long snow season.'],
 grove:['Silverleaf rainforest','Evergreen canopy, humid days and seasonal rain.'],
 coast:['Amber oasis','Arid dunes with palms around springs. Cool nights and drifting sand.'],
 summit:['Frostgate glacier','Permanent snow and hardy conifers.'],
 cinder:['Ember wastes','Volcanic heat and ash throughout the year.']
};
function zone8(x=P.x,z=P.z){
 if(P.ex)return underground9()?'cave':'coast';
 if(land9()){
 let f=estate17(x,z,11);if(f)return [0,1,2,4,6].includes(f.i)?'meadow':f.i===3?'coast':'grove';
 let p=place9(x,z,13);if(p)return ['meadow','summit','meadow','coast','meadow','meadow','coast','meadow','grove'][p.k.i]}

 if(land9()&&Math.hypot(x,z)>910){let c=continentAt14(x,z),f=outer12(x,z);if(c===1)return f.elevation>31||f.temperature<.18?"summit":"highland";if(c===2)return f.elevation>55?"highland":"grove";if(c===3)return f.elevation>48?"highland":f.moisture<.47?"coast":"meadow";return f.temperature<.24?'summit':f.elevation>36?'highland':f.moisture<.22?'coast':f.moisture>.62?'grove':'meadow'}
 if(P.vault)return 'cave';
 if(P.realm==='abyss')return 'cinder';
 if(Math.abs(x)<64&&Math.abs(z)<64||Math.hypot(x-180,z+170)<65)return 'meadow';
 if(Math.hypot(x-210,z-220)<80)return 'summit';
 if(Math.hypot(x+210,z+150)<82)return 'grove';
 if(Math.hypot(x+130,z-166)<77)return 'coast';
 if(Math.hypot(x-135,z-105)<58)return 'highland';
 let n=noise(x*.004,z*.004,20);
 return n>.67?'highland':n<.27?'coast':noise(x*.006,z*.006,21)>.66?'grove':'meadow'
}
function phen8(b){
 let s=date8().s;
 return b==='summit'?3:b==='highland'&&s!==1?3:b==='cinder'?4:b==='coast'?5:b==='grove'?6:s
}
function skyState8(){
 let b=zone8(),d=date8(),k=phen8(b),h=P.time;
 let hours=b==='meadow'||b==='highland'||b==='summit'?12+3*Math.sin(TAU*(P.day-19)/360):12;
 let sun=clamp(Math.sin((h-12+hours*.5)*PI/hours),0,1),twilight=smooth(clamp((hours*.5+1.1-Math.abs(h-12))/1.92,0,1));
 let rain=k===6&&(d.s===1||d.s===2||h>=15&&h<17);
 let weather=P.vault?'Underground':k===4?'Cinderfall':k===5?'Dry wind':rain?'Warm rain':k===6?'Humid':k===3?'Snow':k===0?'Blossoms':k===2?'Falling leaves':'Fair';
 return {b,k,sun,twilight,rain,weather,night:twilight<.46,wind:.68+.36*Math.sin(.51*worldTime)+.13*Math.sin(.93*worldTime)}
}
function sky8(sky,lit){
 let o=skyState8(),night=$('night8');
 night.style.backgroundPosition=sky.style.backgroundPosition;
 night.style.opacity=P.vault||P.realm==='abyss'?'0':String(1-o.twilight);
 if(P.vault){sky.style.filter='brightness(.14)';return}
 if(P.realm==='abyss')return;
 sky.style.filter='brightness('+(.59+lit*.46-(o.rain?.27:0))+') saturate('+(o.rain?.53:1.09)+') sepia('+(o.twilight*(1-lit)**3*.66)+')';
}
function soil8(x,z,s=phen8(zone8(x,z))){
 let grass=[0x91b168,0x789343,0xb89352,0xd5e2ed,0x664034,0xd4ae71,0x508956][s];
 let g=hex(grass),earth=hex([0xd6c69a,0xc8b37d,0xc26c31,0xa2b9ce,0x882f28,0xfce3a3,0x809554][s]);
 let n=noise(x*.063,z*.063,54),q=noise(x*.55,z*.55,32);
 return col(lerp7(g,earth,smooth(clamp((n-.43)*2,0,1))*.72),.78+.27*q+.17*noise(x*.25,z*.25,1))
}
function updateSeason8(){
 let phase=date8().s;
 if(P.vault||P.ex||phase===seasonLoaded8)return;
 seasonLoaded8=phase;
 if(!started||!chunks.size)return;
 let prev=actors;actors=[];releaseSpare11();
 for(let c of chunks.values())if(!soft)gl.deleteBuffer(c.mesh.b);
 chunks.clear();colliders=[];stream();actors=prev;shadeRealm='';worldCache='';wild8=[];
}
let seasonLoaded8=0;
function setupSave8(s,n){
 n.race=races8.includes(s.race)?s.race:'Human';
 n.day=Math.max(1,Math.floor(Number(s.day)||1));n.time=clamp(Number.isFinite(s.time)?s.time:9.3,0,23.9999);
 n.depths=Array.isArray(s.depths)?s.depths.filter(i=>[0,1,2].includes(i)):[];
 n.vault=null;
 if(s.vault&&[0,1,2].includes(s.vault.id)&&[0,1,2].includes(s.vault.floor)){
 let v=s.vault;n.vault={id:v.id,floor:v.floor,mask:(v.mask|0)&7,from:towns.some(t=>t.id===v.from)?v.from:'camp'};
 n.x=clamp(n.x,-8,8);n.z=clamp(n.z,-10,10)
 }
}
function racePick8(v){
 if(!races8.includes(v))return;
 P.race=v;$('gift8').textContent=gifts8[races8.indexOf(v)]
}
function changeClock8(days,time){
 if(P.vault||arena)return;
 P.day+=days;P.time=time;updateSeason8();save(true);closePanel();updateHUD();notify(months8[date8().m]+' '+date8().d+' · '+clock8()+' · '+skyState8().weather)
}
const routes8=[
 ['Dawn meadows',1,18,0],['Silverleaf rainforest',-211,-99,0],['Amber oasis',-130,166,0],
 ['Ironpeak highlands',135,105,0],['Frostgate glacier',211,238,0],['Ember wastes',0,18,5]
];
function venture8(i){if(i<5)return guide10(wildSpots10[i]);
 if(arena||P.vault||P.level<routes8[i][3])return;
 P.ex=P.voy=null;P.room=null;resetAction();let [label,x,z]=routes8[i];P.realm=i===5?'abyss':'surface';
 P.x=x;P.z=z;playerYaw=PI;yaw=0;pitch=.11;vy=velX=velZ=0;
 closePanel();clearWorld();
 let best=0;
 for(let n=0;n<150;n++){
 let a=n*2.4,r=Math.sqrt(n)*1.5,xx=x+r*Math.cos(a),zz=z+r*Math.sin(a);
 if(!blocked(xx,zz,1.1)&&!blocked(xx,zz+4,.63)&&!blocked(xx,zz+2,.47)&&zone8(xx,zz)===['meadow','grove','coast','highland','summit','cinder'][i]){
 let score=Math.min(16,...actors.filter(a=>a.kind==='enemy').map(a=>Math.hypot(a.x-xx,a.z-zz)));
 if(score>best){P.x=xx;P.z=zz;best=score}if(score>=16)break
 }}
 py=height(P.x,P.z);save(true);updateHUD();notify(label+' · '+skyState8().weather)
}
function almanac8(){
 let d=date8(),o=skyState8(),v=P.vault;
 if(v)return vaultPanel8();
 return `<section class="forecast8 s${d.s}"><small>YEAR ${d.y} &nbsp; / &nbsp; ${seasons8[d.s].toUpperCase()} &nbsp; / &nbsp; ${clock8()}</small>
 <h3>${months8[d.m]} ${d.d} · ${o.weather}</h3><p>${zones8[o.b][0]} · ${zones8[o.b][1]}</p></section>
 <div class="tools6"><button onclick="openPanel('map')">Map</button><button onclick="openPanel('bestiary')">Field guide</button><button onclick="openPanel('delves')">Dungeons</button></div>
 ${arena?'<p>Finish your trial to travel or wait.</p>':`
 <h3>Wait until</h3><div class="grid8">${[6,12,18,22].map((h,i)=>`<button onclick="changeClock8(${Number(P.time>=h)},${h})">${['06:00','12:00','18:00','22:00'][i]}</button>`).join('')}</div>
 <p>Each month lasts 30 days. Waiting advances your journey.</p>
 <div class="grid8"><button onclick="changeClock8(1,8)">Next day</button><button onclick="changeClock8(${31-d.d},9)">Month</button><button onclick="changeClock8(${90-(P.day-1)%90},9)">Season</button><button onclick="changeClock8(${361-((P.day-1)%360+1)},9)">Year</button></div>
 <div class="sepline8">Wild destinations</div><div class="grid">${routes8.map(([label,x,z,l],i)=>`<button class="tile" ${P.level<l?'disabled':''} onclick="venture8(${i})"><strong>${label}</strong><p>${P.level<l?'Level '+l:'Mark trail →'}</p></button>`).join('')}</div>`}
 <p>One year runs from March through February. The highlands thaw in summer. The rainforest follows wet and dry periods. Volcanic lands, dunes and the glacier keep their own climates.</p>`
}
function guide8(){
 return '<div class="tools6"><button onclick="openPanel(\'wilds\')">Calendar</button><button onclick="openPanel(\'delves\')">Dungeons</button></div>'+[
 ['Meadow deer & hares','Look along field edges. Approach quietly or they will bolt.'],
 ['Swifts & butterflies','Swifts bank above the trees. Butterflies feed in warm daylight and shelter from rain.'],
 ['Fireflies & bees','Watch flowering plants by day and sheltered paths after dark.'],
 ['Briar widow','Eight legs. Dodge sideways when the abdomen lifts before its leap.'],
 ['Tusk boar','Charges straight ahead. Sidestep and counter as it slows.'],
 ['Thorn stag','A horned forest guardian. Back away from the expanding ring before the shock wave.'],
 ['Frost & ember drakes','Winged hunters. Watch for the glowing target and move before their breath lands.'],
 ['Wild prowler & sentinels','Prowlers flank. Armored sentinels can block weapon strikes.']
 ].map(([t,n])=>'<div class="tile"><h3>'+t+'</h3><p>'+n+'</p></div>').join('')
}

let floraPixels=null;
const flora8=new Image;
flora8.onload=()=>{
 let sheet=document.createElement('canvas');sheet.width=sheet.height=1024;
 let g=sheet.getContext('2d');g.drawImage(flora8,0,0,1024,1024);
 if(soft)floraPixels=g.getImageData(0,0,1024,1024).data;
 else{gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet);gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.activeTexture(gl.TEXTURE0)}
 worldCache=''
};
flora8.src='@@assets/10.webp@@';
function palm8(b,x,z,h,k){
 let y=height(x,z),sx=Math.sin(k*81)*h*.15,sz=Math.cos(k*81)*h*.15;
 b.mat=3;
 let row=[],r=[];
 for(let i=0;i<=9;i++){let u=i/9;row.push([x+sx*u*u,y+h*u-.2,z+sz*u*u]);r.push((.044-.024*u)*h)}
 cord(b,row,r,hex(0x926540),7);
 for(let i=0;i<11;i++){
 let a=i*2.4+k,w=h*(.41+.12*hash(i,x,2));
 sprig(b,x+sx+Math.cos(a)*w*.41,y+h-w*.49-.15,z+sz+Math.sin(a)*w*.41,w,w*.79,a,5,.94+.2*hash(z,i),.14*w*Math.sin(i*1.9))
 }
 b.mat=0
}
function understory8(b,x,z,r,i){
 if(land9()&&i%3===1)return grove17(b,x,z,r,i);
 let k=phen8(zone8(x,z)),y=height(x,z);
 if(k===4||k===5){if(i%3===0)shrub(b,x,y-.1,z,1,.52,i,2,.73);return}
 if(k===3&&i%3!==0)return;
 let size=.53+r*.92;
 if(i%7===0)shrub(b,x,y-.12,z,1.55*size,1.01*size,i,3,.83);
 for(let j=0;j<4;j++){
 let u=x+Math.cos(j*2+i)*r*1.4,v=z+Math.sin(j*2+i)*r*1.4;
 let fl=(k===0||k===1||k===6);
 let type=fl&&j===0&&i%4===1?7:fl&&j===1?6:2;
 let h=(type===7?.77:type===6?.52:.4)*size;
 shrub(b,u,height(u,v)-.09,v,h*(type===2?2.72:1.19),h,i+j*1.3,type,.98)
 }
}
function planters8(b,t){
 for(let j of [-1,1]){
 for(let i=0;i<8;i++){
 let x=t.x+j*(i<=2?5.1+i*3.1:13+Math.sin(i)*1.4),z=t.z+(i<=2?13.9:-10+(i-3)*5);
 tree(b,x,z,5.65+hash(i,j)*3.05,i%3===1?.68:.27+.02*i);
 colliders.push({x,z,rx:.29,rz:.29});
 for(let k=0;k<4;k++)understory8(b,x+j*(hash(i,k)-.55)*3,z+hash(k,i)*2,.8,k+5)
 }
 for(let i=0;i<17;i++){
 let x=t.x+j*(2.33+i*.91),z=t.z+12.28+.38*hash(i,43);
 understory8(b,x,z,.45+hash(i,51)*.39,i);
 if(phen8(zone8(x,z))<2)shrub(b,x,.01,z,.65,.63,i,7,1)
 }
 }
}
const raceMarks8=[null,meshFrom(b=>{
 for(let j of [-1,1]){
 let v=[[j*.079,-.038,.017],[j*.122,-.027,.006],[j*.218,.068,-.057]];
 cord(b,v,[.031,.034,.001],hex(0xffe1be),9);cord(b,[[j*.102,-.017,.038],[j*.134,.002,.023],[j*.195,.051,-.039]],[.011,.012,.001],hex(0xbe6a55));
 b.mat=5;oval(b,j*.118,-.047,.016,.009,.015,.009,brass);b.mat=0
 }
}),meshFrom(b=>{
 for(let j of [-1,1])for(let i=0;i<3;i++){
 let x=j*(.069+.009*i);
 cord(b,[[x,-.029,.096-i*.007],[x+j*.009,-.042,.089-i*.007],[x,-.061,.085-i*.007]],[.003,.004,.001],hex(0x533742));
 b.mat=5;oval(b,j*.105,-.054+i*.018,.021,.009,.011,.009,brass)
 }
}),meshFrom(b=>{
 for(let j of [-1,1]){
 let line=[[j*.079,.088,.047],[j*.132,.139,.032],[j*.16,.187,-.022],[j*.158,.226,-.072],[j*.135,.25,-.095]];
 cord(b,line,[.049,.038,.029,.016,.001],hex(0x422337),12);
 b.mat=5;cord(b,[line[1],[j*.141,.153,.017]],[.041,.038],brass,12);b.mat=0;
 for(let i=0;i<3;i++)oval(b,j*(.08+.006*i),-.046+.012*i,.081-i*.008,.007,.009,.004,hex(0x91363a),7,4)
 }
})];
function traits8(a,neck,player,skin){
 let id=player?races8.indexOf(P.race):a.race10!=null?a.race10:a.setX===-210?1:a.setX===210?2:a.id.startsWith('ash-')?3:0;
 if(id>0)draw(raceMarks8[id],neck,id===1?skin.map(x=>.4+x*.89):white)
}
const leaf8=meshFrom(b=>{
 let c=white;
 for(let j of [-1,1]){
 b.tri([0,0,-.068],[j*.034,.012,0],[0,.003,.052],c,[0,1,0]);
 b.tri([0,0,-.068],[j*.028,-.003,-.028],[j*.034,.012,0],c,[0,1,0])
 }
});
let dust8=[],scuffs8=0;
function scuff8(dt){
 scuffs8-=dt;
 if(Math.hypot(velX,velZ)>3&&vy===0&&scuffs8<=0){
 scuffs8=.12;
 for(let i=0;i<5;i++)dust8.push({x:P.x+(Math.random()-.5)*.42,z:P.z+(Math.random()-.5)*.42,y:py+.13,dx:(Math.random()-.5)*1.4,dy:.65+Math.random(),age:0})
 }
 for(let p of dust8){p.age+=dt;p.x+=dt*(p.dx+.65);p.dy-=dt*3.7;p.y+=dt*p.dy}
 dust8=dust8.filter(p=>p.age<.56&&p.y>height(p.x,p.z))
}
function air8(){
 let o=skyState8(),k=o.k,t=worldTime,rain=o.rain;
 for(let p of dust8){
 let r=.031*(1-p.age/.56);
 draw(leaf8,pose(model(p.x,p.y,p.z,p.age*6,r*14,r*19,r*11),0,0,0,p.age*9),k===3?white:[.89,.73,.51])
 }
 let count=(rain?240:k===3?127:k===0||k===2?88:45)*(quality==='Performance'?.48:1);
 for(let i=0;i<count;i++){
 let speed=rain?10:k===3?1.16:k===4?-.92:k===1||k===5?.22:.78;
 let f=((hash(i,9)*9-t*speed)%9+9)%9;
 let xp=hash(i,4)*24+t*(.87+.5*hash(i,74))+Math.sin(t*1.1+i)*.57;
 let zp=hash(i,5)*24+Math.cos(t*1.22+i)*.56+t*.24;
 let x=xp+24*Math.round((P.x-xp)/24),z=zp+24*Math.round((P.z-zp)/24);
 let y=height(x,z)+f;
 if(rain||k===3||k===4||k===1||P.vault||k===6||k===5){
 let color=P.vault?vaults8[P.vault.id].glow:k===4?[1,.38,.12]:rain?[.53,.71,.79]:k===3?[.9,.96,1]:[.98,.81,.48];
 let r=rain?.22:k===3?.62:.36;
 draw(rig.spark,pose(model(x,y,z,0,r,rain?5.3:r,r),0,0,0,0,0,rain?.013:0),color)
 }else{
 let r=k===0?.62:1.27;
 draw(leaf8,pose(model(x,y,z,t*1.9+i,r,r,r),0,0,0,.9*Math.sin(t*3+i),0,t*1.7+i),hex(k===0?i%3?0xffb7ce:0xfff6ed:i%3?0xe97622:0xffbf44))
 }
 }
}
