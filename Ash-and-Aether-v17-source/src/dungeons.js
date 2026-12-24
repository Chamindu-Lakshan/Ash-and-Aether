const vaults8=[
 {name:'The Root Choir',stone:0x52665d,glow:[.32,1,.77],path:['Fern cloister','The old cistern','Heartwood shrine'],mobs:[['widow'],['boar','widow'],['hart']],boss:'Crown of Thorns',loot:'Verdant seal · +15 health'},
 {name:'Vault of Rime',stone:0x607998,glow:[.43,.8,1],path:['Glacial passage','Mirror hall','Frozen aerie'],mobs:[['boar','boar'],['hart','widow'],['drake']],boss:'Hoarfrost matriarch',loot:'Rime seal · +15 mana'},
 {name:'Caldera Below',stone:0x684346,glow:[1,.36,.11],path:['Ash mouth','Scoria bridge','The red furnace'],mobs:[['widow','wyrm'],['boar','widow','boar'],['wyrm']],boss:'The Cinder Lord',loot:'Cinder seal · +8 attack'}
];
function delves8(){
 if(P.vault)return vaultPanel8();
 return '<p>Track each entrance on the surface map. Walk or ride to the arch and use it on foot. Three chambers per dungeon. Defeat each group and walk into the glowing arch. Seals give permanent bonuses on the first clear. Leaving early ends the run.</p>'+vaults8.map((v,i)=>`<article class="tile"><small>Recommended level ${[1,3,6][i]}${P.depths.includes(i)?' · CLEARED':''}</small><h3>${v.name}</h3><p>${v.path.join(' → ')}</p><p>${v.loot}</p><button class="primary" ${arena?'disabled':''} onclick="guide10(doors10[${i}])">${P.road.found.includes('d'+i)?'Track entrance':'Mark on map'}</button></article>`).join('')+'<button onclick="openPanel(\'wilds\')">Back to calendar</button>'
}
function vaultPanel8(){
 let v=P.vault,d=vaults8[v.id],finished=cleared8();
 return `<div class="storyline"><small>CHAMBER ${v.floor+1} / 3</small><h3>${d.path[v.floor]}</h3><p>${finished?'The northern gate is open.':actors.filter(a=>!a.dead).length+' guardians remain. Defeat them to unlock the arch.'}</p><p>${d.loot}</p></div><div class="row"><button class="primary" onclick="closePanel()">Resume</button>${finished?'<button onclick="nextRoom8()">Use gate</button>':''}<button onclick="return8()">Retreat</button></div>`
}
function enter8(id){
 if(arena||P.vault||!vaults8[id]||!land9()||dist(P,doors10[id])>4.25||riding10())return;discover10(doors10[id]);
 P.ex=P.voy=null;P.room=null;P.vault={id,floor:0,mask:0,from:home()?.id||(P.realm==='abyss'?'ash':'camp')};
 room8()
}
function room8(){
 resetAction();P.x=0;P.z=6.55;py=velX=velZ=vy=0;playerYaw=PI;yaw=0;pitch=.13;
 closePanel();clearWorld();save(true);updateHUD();
 let v=P.vault;notify(vaults8[v.id].path[v.floor]+' · Chamber '+(v.floor+1))
}
function cleared8(){return !!P.vault&&actors.every(a=>a.dead>0)}
function return8(){if(!P.vault)return;let q=doors10[P.vault.id];P.vault=null;move9(null,q.x,q.z+3.6,PI,'Outside '+q.name)}
function nextRoom8(){
 if(!cleared8())return;
 let v=P.vault;
 if(v.floor<2){v.floor++;v.mask=0;P.hp=Math.min(maxHP(),P.hp+Math.round(maxHP()*.27));P.mp=maxMP();room8();return}
 let fresh=!P.depths.includes(v.id),d=vaults8[v.id];
 if(fresh)P.depths.push(v.id);
 let cash=(v.id+1)*53;P.gold+=cash;P.kit.spark+=3;P.tonics+=1;
 return8();sound('level');notify((fresh?d.loot:'Dungeon cleared')+' · +'+cash+' gold · 3 shards')
}
function recordKill8(a){
 if(P.vault&&a.delve!==undefined){P.vault.mask|=1<<a.delve;a.dead=1e9;save(true);if(cleared8())notify('Gate unlocked · Enter the north arch')}
}
function makeVault8(){
 if(chunks.size)return;
 let v=P.vault,id=v.id,f=v.floor,q=vaults8[id],b=new MeshBuilder,c=hex(q.stone),r=q.glow;
 let stone=(x,z,w,d,h)=>{
 b.mat=4;let n=Math.ceil(h/.79);
 for(let j=0;j<n;j++)b.box(x,j*h/n+h/n*.5,z,w+.09*hash(x,z,j),h/n-.009,d+.075*hash(z,x,j),col(c,.75+.38*hash(x*37,z*17,j)));
 colliders.push({x,z,rx:w*.5,rz:d*.5})
 };
 b.mat=2;
 for(let x=-13;x<13;x+=2)for(let z=-15;z<15;z+=2)b.quad([x,0,z],[x,0,z+2],[x+2,0,z+2],[x+2,0,z],col(c,.78+.25*hash(x,z,f)),[0,1,0]);
 b.mat=4;b.box(0,9.6,0,30,.6,32,col(c,.28));
 for(let i=-7;i<=7;i++)for(let j of [-1,1]){
 if(Math.abs(i)<6)stone(i*2,13*j,2,1.6,10);
 stone(j*11,i*2,1.6,2,10)
 }
 for(let k of [-9,-3,3,9]){
 let x0=8.96;
 let arc=Array.from({length:23},(_,i)=>[Math.cos(PI*i/22)*x0,4.14+4.86*Math.sin(PI*i/22),k]);
 b.mat=4;cord(b,arc,.48,col(c,1.27),12);
 for(let j of [-1,1]){
 let x=j*x0;
 b.mat=4;b.cone(x,0,k,.72,.59,4.27,col(c,1.28),14);
 colliders.push({x,z:k,rx:.68,rz:.68});
 for(let h of [0,.21,3.72,4.06])b.cone(x,h,k,.89,.86,.24,col(c,1.42),14);
 b.mat=6;oval8(b,x-j*.61,2.57,k,.147,.41,.22,r);
 for(let i=0;i<4;i++){
 let u=x-j*(.48+hash(k,i)*1.1),z=k+(i-2)*.57;
 if(id===0){shrub(b,u,-.08,z,1.7,1.6,i,i%2?7:3,1.28);b.mat=3;cord(b,[[u,0,z],[x,.91,k+.57],[x-j*.52,2,k],[x,3,k-.6],[x,5.3,k]],[.23,.16,.12,.094,.036],leather,7)}
 else {b.mat=5;let size=.39+hash(i,k)*1.84;b.cone(u,0,z,.33,.015,size,col(r,.53),6);b.mat=6;b.cone(u,size*.71,z,.097,.001,size*.29,r,6)}
 }
 }
 }
 b.mat=0;
 for(let j=0;j<32;j++){
 let x=-1.8+j*.1125,y=3+1.99*Math.sqrt(Math.max(0,1-(x/1.8)**2));
 b.box(x+.056,y*.5,-11.68,.115,y,.052,col(r,.085+.064*Math.cos(j*.44)));
 }
 b.mat=6;
 for(let i=0;i<12;i++){
 let a=i*TAU/12;
 oval8(b,Math.sin(a)*1.06,2.06+Math.cos(a)*1.06,-11.49,.044,.079,.045,col(r,.76))
 }
 b.mat=5;
 cord(b,Array.from({length:41},(_,j)=>[1.33*Math.cos(TAU*j/40),2.06+1.33*Math.sin(TAU*j/40),-11.48]),.04,brass,7);
 let layout=[[[5,-2]],[[4,3],[4,-5]],[[6,0]]][(f+id)%3];
 for(let [x,z] of layout)for(let j of [-1,1]){
 stone(j*x,z,1.75,1.72,2.51);
 b.mat=5;b.cone(j*x,2.5,z,.94,1.15,.17,brass,10);b.mat=6;oval8(b,j*x,2.82,z,.27,.37,.27,r)
 }
 for(let j of [-1,1]){
 let line=Array.from({length:10},(_,i)=>[j*(2.55-i*.161),.015,10-i*2.39]);
 b.mat=6;cord(b,line,.021,r);
 b.mat=5;b.cone(j*2,0,-11.72,.478,.441,3.25,brass,12);colliders.push({x:j*2,z:-11.72,rx:.44,rz:.44})
 }
 b.mat=5;cord(b,Array.from({length:19},(_,i)=>[2*Math.cos(i*PI/18),3.02+2.45*Math.sin(i*PI/18),-11.82]),.49,brass,13);
 for(let h=0;h<18;h++){let a=Math.PI*h/17;b.mat=6;oval8(b,2*Math.cos(a),3.02+2.45*Math.sin(a),-11.34,.049,.077,.058,r)}
 chunks.set('0,0',{mesh:b.mesh(),colliders});
 q.mobs[f].forEach((form,i)=>{
 if(v.mask&1<<i)return;
 let chief=f===2,x=(i-(q.mobs[f].length-1)*.5)*3;
 addActor({kind:'enemy',id:'chamber'+i,delve:i,species:'beast',form,chief,name:chief?q.boss:names8[form],x,z:-3-i*1.24,chunk:'0,0',hp:(chief?192:68)+id*(chief?121:42)+f*13,rank:1+id*2+f,color:0x8ab1dc})
 })
}
function vaultGlow8(){
 let v=P.vault,o=cleared8(),r=vaults8[v.id].glow;
 draw(ringMesh,model(0,.071,-10.65,0,1.85,1,1.65),o?r:[.56,.13,.14]);
 for(let i=0;i<44;i++){
 let t=(worldTime*.35+hash(i,1))%1,w=1.37*Math.sin(3*worldTime*.43+i);
 draw(rig.spark,model(w,t*4.22,-11.32,i,1,o?3:.8,1),o?r:[.44,.13,.09])
 }
}
function updateDungeon8(){
 if(!modal&&P.vault&&cleared8()&&Math.abs(P.x)<1.83&&P.z< -9.34)nextRoom8()
}
