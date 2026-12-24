// IDs and face indices remain stable across streaming, travelling and save imports.
const names13=`Elara|Amara|Shiori|Maren|Sylva|Anika|Odelia|Celine|Yuna|Velis|Imani|Bria|Naomi|Petra|Talia|Zuri|Rowena|Dalia|Mei|Kamala|Ysolde|Inaya|Edda|Aurora|Hana|Liora|Asha|Arden|Leona|Freya|Risa|Sable|Fiona|Ada|Rin|Sarina|Eira|Kalyani|Nella|Maris|Kaori|Thalia|Lucia|Vera|Dara|Isla|Rhea|Nia`.split('|');
const jobs13=[
 ['Lantern maker','I mix powdered glass into the glaze. See how it catches the last of the light?'],
 ['Falconer','My bird knows every bend in the river. One whistle and she’ll show us the way home.'],
 ['Silk dyer','I’m trying to catch the color of the sky just before a storm.'],
 ['Pearl diver','The trick is to let the current bring you back. That took me years to learn.'],
 ['Orchard keeper','I saved a few of the first apples for the evening market.'],
 ['Cartographer','There’s a bridge on the old map that nobody remembers building.'],
 ['Glassblower','The first cup I made still sits on my windowsill. It leans a little.'],
 ['Sword tutor','Loosen your grip. You’ll feel the balance move along the blade.'],
 ['Storyteller','Every village tells a different ending to the same old tale. Which one did you hear?'],
 ['Botanist','Some of the little blue flowers only open after the sun goes down.'],
 ['Bell keeper','On a clear night the next village answers our bells.'],
 ['Weaver','That pattern on my cuff is the road I took to get here.']
];
const homes13=names13.map((name,i)=>{
 let k=i-3,n=k<0?i:k%5,p=k<0?-1:2*Math.floor(k/5)+Number(n>=3),q=places9[p];
 let [dx,dz]=p<0?[[-3,9],[4,9],[9,5]][n]:[[-4,7],[4,7],[1,-6],[-4,3],[4,3]][n];
 return {id:'silk-'+i,silk13:i,name,place:p,location:q?.name||'Dawnwatch',x:(q?.x||0)+dx,z:(q?.z||0)+dz,role:jobs13[i%12][0],line:jobs13[i%12][1],color:[0x275c59,0x8c384c,0x425580,0x743d63,0x28728a,0xa24e32,0x565c34,0x504369][(i*3+(i>>4))%8]}
});
function spawnWomen13(p,chunk){
 for(let r of homes13)if(r.place===p)addActor({...r,chunk,kind:'npc',civil:p>=0?p:undefined,setX:0})
}
function courier13(t){
 let j=t.serial,r=roadRiders11[j];
 if(!r){
 r={id:'courier-'+j,name:['Orla','Rei','Sona','June','Cal','Ren'][j],age:27+j,trait:'Adventurous',line:'You can tell the weather by the creak of the wheels.',kind:'npc',role:'Courier',courier13:true,color:realms9[j].roof,hit:0,phase:j+1,dead:0};
 identity10(r);roadRiders11[j]=r
 }
 let s=Math.sin(t.angle),c=Math.cos(t.angle);r.x=t.x+5.2*s-c;r.z=t.z+5.2*c+s;r.dir=t.angle;r.away=t.status==='lost'||t.status==='ambush';return r
}
function nearby13(){
 if(!started||arena||P.vault||P.road.trip||P.hp<=0||work10)return [];
 let list=actors.filter(a=>a.kind==='npc'&&adult14(a)&&!a.dead&&!a.away);
 if(land9())list.push(...P.journey.convoys.map(courier13).filter(a=>!a.away));
 return list.filter(a=>sameRoom15(a)&&dist(a,P)<(P.room?9:6)).sort((a,b)=>dist(a,P)-dist(b,P))
}
function meet13(id){
 let a=nearby13().find(o=>o.id===id);
 if(!a)return notify('Move closer to talk.');
 talk13(a)
}
function portrait13(face,large=false){
 if(!Number.isInteger(face)||!subjects[face])return '';
 return '<canvas class="face13'+(large?' large13':'')+'" data-portrait="'+face+'" width="240" height="240" aria-hidden="true"></canvas>'
}
function paintFaces13(){
 if(!portraitAtlas13)return;
 for(let c of document.querySelectorAll('canvas[data-portrait]')){
 let i=+c.dataset.portrait,g=c.getContext('2d'),[x,h,e,n,m,y,r]=subjects[i];
 g.imageSmoothingQuality='high';
 if(i>=104)g.drawImage(portraitAtlas13,512*(i%4)+6,2048+256*((i-104)>>2)+3,500,250,0,0,240,240);
 else if(i<4)g.drawImage(portraitAtlas13,i*512+8,8,496,496,0,0,240,240);
 else g.drawImage(portraitAtlas13,x-96,h-9,192,y-h+9,0,0,240,240)
 }
}
function neighbors13(){
 let here=nearby13();
 return '<div class="bar9"><h3>Nearby residents</h3><button onclick="openPanel(\'directory13\')">Find new residents · 48</button></div>'+
 (here.length?'<div class="people13">'+here.map(a=>`<button class="person13" onclick="meet13('${a.id}')">${portrait13(a.face10)}<span><strong>${esc(a.name)}</strong><small>${esc(a.role)} · ${a.age} yrs</small>Talk · ${Math.ceil(dist(a,P))} m</span></button>`).join('')+'</div>':'<p>Walk within six metres of a resident, or visit a shop. Open Bonds to choose who to talk to.</p>')
}
function track13(i){
 let h=homes13[i];if(!h||!land9()||arena)return notify('Track a resident on the surface.');
 let a=actors.find(o=>o.id===h.id&&!o.dead&&!o.away)||h;
 closePanel();guide10({name:h.name+' · '+h.location,x:a.x,z:a.z});notify('Tracking '+h.name+' · '+h.location)
}
function directory13(){
 return `<div class="bar9"><button onclick="openPanel('social')">‹ Bonds</button><input type="search" placeholder="Name, place or profession" oninput="filterSilk13(this.value)" aria-label="Search residents"></div><p>Track a meeting point, then use Bonds nearby. People move as the day passes.</p><div class="people13">`+
 homes13.map((a,i)=>`<button class="person13" onclick="track13(${i})">${portrait13(104+i%16)}<span><strong>${a.name}</strong><small>${a.role} · ${a.location}</small>${P.bonds[a.id]?'Met · ':''}Track ↗</span></button>`).join('')+'</div><p id="none13" hidden>No matching residents.</p>'
}
function filterSilk13(value){
 let n=0;for(let b of document.querySelectorAll('.person13')){b.hidden=!b.textContent.toLowerCase().includes(value.trim().toLowerCase());if(!b.hidden)n++}
 $('none13').hidden=!!n
}
function bio13(a){
 return `<div class="bio13">${portrait13(a.face10,true)}<div><small>${esc(a.role||'Resident')} · ${a.age} years</small><h2>${esc(a.name)}</h2><span>${esc(a.trait||'')} · ${esc(a.location||races8[a.race10]||'Traveler')}</span></div></div>`
}
function available13(a){return !P.spouse||P.spouse===a.id||P.profile.openMarriage}
function spouseHere13(){
 return activeNpc&&activeNpc.id===P.spouse&&confirmed183&&adult14(activeNpc)&&nearby13().includes(activeNpc)
}
function vows13(){
 if(!spouseHere13())return '<p>Talk to your spouse in person.</p>';
 let a=activeNpc,can=getBond(a).value>=90;
 return bio13(a)+(P.profile.openMarriage?
 '<p>“We can go back to being exclusive. Our other friendships will stay intact.”</p><button onclick="chooseVows13(false)">Agree to be exclusive</button>':
 can?'<p>“I’m comfortable with each of us dating other people, if we both agree. We can change our minds later.”</p><button onclick="chooseVows13(true)">Agree to a non-exclusive marriage</button>':
 '<p>“I’d like us to stay exclusive for now.” Reach 90 trust to revisit the conversation.</p>')+
 ` <button onclick="openPanel('dialogue')">Keep current agreement</button>`
}
function chooseVows13(open){
 if(modal!=='vows13'||!spouseHere13()||open&&getBond(activeNpc).value<90)return;
 P.profile.openMarriage=!!open;save(true);openPanel('dialogue')
}
// Local-space details share the neck and spine transforms of the existing rig.
const locks13=Array.from({length:4},(_,style)=>meshFrom(b=>{
 b.mat=11;
 if(style===0){
 oval(b,0,.105,-.162,.082,.079,.078,white,22,14);
 for(let s=-1;s<2;s++)cord(b,Array.from({length:19},(_,i)=>[.078*Math.sin(i*.35),.117+s*.022+.009*Math.cos(.7*i),-.16+.078*Math.cos(i*.35)]),.011,col(white,.7+.12*s),6)
 }else if(style===1){
 for(let j=0;j<3;j++){
 let path=[],width=[];for(let k=0;k<29;k++){
 let t=k/28,u=t*22+j*TAU/3;
 path.push([Math.sin(u)*.021*(1-.56*t),-.055-t*.414,-.148-.111*Math.sin(t*2)+Math.cos(u)*.019]);width.push(.025*(1-t*.6))
 }cord(b,path,width,col(white,.79+.1*j),8)
 }
 }else for(let s of [-1,1]){
 for(let j=0;j<3;j++){
 let length=style===2?.21:.33;
 cord(b,[[s*.08,.109,.069],[s*.11,.054,.084],[s*(.116+j*.005),-.038,.07-j*.026],[s*(.128+j*.005),-.142,.076-j*.03],[s*(.098+j*.01),-length,.099-j*.033]],[.005,.015,.017,.011,.001],col(white,.76+j*.1),8)
 }}
}));
const ornaments13=Array.from({length:4},(_,k)=>meshFrom(b=>{
 b.mat=5;
 for(let d of [-1,1]){
 oval(b,d*.115,-.052,.027,.009,.01,.01,gold);
 cord(b,[[d*.115,-.052,.027],[d*.12,-.071,.032],[d*.121,-.086,.032]],.0028,gold,6);
 gem6(b,d*.121,-.088,.032,.009,k+1)
 }
 if(k===0||k===2){
 let arc=Array.from({length:25},(_,j)=>{let a=(j-12)*.102;return [.114*Math.sin(a),.105-.034*Math.cos(2*a),.152*Math.cos(a)]});
 cord(b,arc,.0038,gold,7);gem6(b,0,.072,.153,.013,k+1)
 }else{
 for(let j=0;j<6;j++){let a=j*TAU/6;oval(b,-.119,.074+.021*Math.sin(a),.062+.021*Math.cos(a),.008,.015,.013,k===1?linen:hex(0xd67a71),8,5)}
 oval(b,-.127,.074,.062,.011,.012,.011,gold)
 }
}));
function attireHead13(nx,a,player,hair,i){
 let k=((player?i:a.silk13??i)+(player?0:Math.round(a.girth10*3)||0))%4;
 let f=motionCloth14(a,player),sway=f.side*.35+(f.trail||0)*.6+Math.sin(worldTime*2.3+i)*.009;
 draw(locks13[k],pose(pose(nx,0,-.055,-.148,k===1?clamp(f.back*.65+sway*.3,-.02,.23):0,0,k?sway:0),0,.055,.148),hair);
 if(!player||P.helm==='Open')draw(ornaments13[k],nx)
}
const skirts13=[.35,.45,.54].map((len,k)=>meshFrom(b=>{
 b.mat=10;
 loft(b,[[-len,.312,.26],[.016-len,.308,.257],[.033-len,.305,.25],[-len*.55,.245,.211],[-.084,.203,.184],[.022,.159,.146]],(i,j)=>j===1?hex(0xf6dc96):col(white,.81+.113*Math.cos(i*2.094)),48,(p,a,j)=>{
 let folds=1+.037*Math.sin(16*a+.5*j);return [p[0]*folds,p[1]+.016*Math.cos(4*a)*(1-j/5),p[2]*folds]
 })
}));
const lace13=meshFrom(b=>{
 b.mat=5;
 for(let side of [-1,1]){
 cord(b,[[side*.095,.494,.066],[side*.103,.46,.117],[side*.071,.408,.151],[0,.374,.172]],.006,gold,7);
 for(let j=0;j<3;j++)oval(b,side*(.069-j*.021),.41-j*.012,.158+.006*j,.006,.008,.006,white,7,5)
 }gem6(b,0,.368,.176,.023,1)
});
function fashion13(a,bones){
 let i=a.silk13??a.face10;
 if(i%5!==4)draw(skirts13[i%3],hemPose15(a,bones),hex(a.color).map(x=>.19+x));
 if(dist(a,P)<7||closeup?.person===a){
 let scarf=scaled7(bones.spine,bones.cfg.wide,1,bones.cfg.waist**.61);
 draw(collar13,scarf,hex(a.color).map(v=>.27+.73*v));draw(lace13,pose(scarf,0,-.014,.02))
 }
}
const collar13=meshFrom(b=>{
 b.mat=10;
 loft(b,[[.38,.262,.176],[.415,.284,.17],[.464,.259,.159],[.503,.164,.128],[.527,.117,.105],[.539,.116,.103],[.541,.077,.074]],(i,j)=>j===4?hex(0xf5cd7a):col(white,.67+.17*Math.cos(i*1.57)),40,(p,t,j)=>[p[0],p[1]-(j<3?.048:.015)*Math.cos(t)-.004*Math.sin(t*6),p[2]]);
});
