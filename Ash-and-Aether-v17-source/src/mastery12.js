let zoomTree12=.86,treeSlot12=0;
function validBuild12(b){return b&&Array.isArray(b.skills)&&b.skills.length===3&&b.skills.every(x=>Number.isInteger(x)&&x>=0&&x<=5)&&Number.isInteger(b.perks)&&b.perks>=0&&b.perks<=255&&Number.isInteger(b.aug)&&b.aug>=0&&b.aug<=63&&b.skills.every((x,i)=>x||!(b.aug&(3<<2*i)))&&paths.every((_,j)=>!(b.perks&(2<<2*j))||(b.perks&(1<<2*j)))}
const aug12=i=>!!(P.profile.aug&(1<<i));
function build12(){return {skills:P.skills.slice(),perks:P.perks,aug:P.profile.aug}}
function points12(b){return b.skills.reduce((v,x)=>v+x,0)+(b.perks|(b.aug<<8)).toString(2).split('1').length-1}
function preset12(op){
 let slot=treeSlot12,p=P.profile,b=op==='refund'?{skills:[0,0,0],perks:0,aug:0}:p.builds[slot];
 if(op==='save')p.builds[slot]=build12();
 else{
 let wallet=P.points+points12(build12());
 if(!validBuild12(b)||points12(b)>wallet||P.gold<25||b.skills.some((x,i)=>x&&P.level<[1,3,5][i])||P.level<4&&(b.perks&170))return $('skillHint12').textContent='Check level, mastery points and 25 gold cost.';
 P.gold-=25;P.points=wallet-points12(b);P.skills=b.skills.slice();P.perks=b.perks;p.aug=b.aug;P.hp=Math.min(maxHP(),P.hp);P.mp=Math.min(maxMP(),P.mp)
 }
 save(true);renderPanel()
}
function augment12(i){if(P.points&&P.skills[i>>1]&&!aug12(i)){P.profile.aug|=1<<i;P.points--;save(true);renderPanel()}}
function tree12(){
 let nodes=[],edges=[],c=classDefs[P.classId];
 function add(x,y,title,detail,on,fn,status,parent){
 if(parent){let [u,v]=parent;edges.push(`<path d="M${u} ${v} C${u} ${(v+y)/2} ${x} ${(v+y)/2} ${x} ${y}" stroke="${on?'#ecc880':'#55707e'}" stroke-width="3" fill="none"/>`)}
 nodes.push(`<button class="star12 ${on?'lit':''}" style="left:${x}px;top:${y}px" title="${detail}" onfocus="hint12(this)" onmouseenter="hint12(this)" onclick="${fn}"><strong>${title}</strong><br><small>${status}</small></button>`)
 }
 c.skills.forEach((s,i)=>{
 let x=170+320*i,l=P.skills[i];
 add(x,51,s,skillDetails[P.classId][i]+' · '+skillCost(i)+' MP · '+((3+2*i)*(perk(7)?.75:1)*(aug12(2*i+1)?.8:1)).toFixed(1)+'s · '+(l===5?'Mastered':'Next rank +25% attack scaling'),l,'learn('+i+')',l+'/5 · Lv '+[1,3,5][i]);
 for(let k=0;k<2;k++){let n=i*2+k;add(x+76*(k*2-1),156,k?'Quick cast':'Infusion',k?'20% shorter cooldown':'Restore 6 focus on cast',aug12(n),'augment12('+n+')',aug12(n)?'Active':'Needs rank 1',[x,51])}
 });
 paths.forEach((a,j)=>a.forEach(([n,d],k)=>add(120+j*245,281+k*102,n,d,perk(j*2+k),'acquire('+(j*2+k)+')',perk(j*2+k)?'Learned':k?'Lv 4 · linked':'1 point',k?[120+j*245,281]:null)));
 return `<div class="row"><strong>${P.points} mastery · ${P.gold}g</strong><input type="search" placeholder="Find talent" oninput="filterTree12(this.value)"><button onclick="sizeTree12(-.14)">−</button><button onclick="sizeTree12(.14)">+</button></div><p id="skillHint12">Hover or focus a node for details. Select it to spend one point.</p>
 <div id="tree12"><div id="stars12"><svg width="980" height="434">${edges.join('')}</svg>${nodes.join('')}</div></div><div class="row"><canvas id="overview12" width="154" height="67"></canvas><select onchange="treeSlot12=+this.value;renderPanel()">${['Boss','Exploration','Gathering'].map((n,i)=>`<option value="${i}" ${i===treeSlot12?'selected':''}>${n} · ${P.profile.builds[i]?'saved':'empty'}</option>`).join('')}</select><button onclick="preset12('save')">Save build</button><button onclick="preset12('load')" ${P.profile.builds[treeSlot12]?'':'disabled'}>Apply · 25g</button><button onclick="preset12('refund')">Respec · 25g</button></div>`
}
function hint12(el){$('skillHint12').textContent=el.title}
function filterTree12(q){let first;for(let e of document.querySelectorAll('.star12')){let yes=e.textContent.toLowerCase().includes(q.toLowerCase());e.style.opacity=yes?1:.3;if(yes&&!first)first=e}if(q)first?.scrollIntoView({block:'nearest',inline:'center'})}
function sizeTree12(d){zoomTree12=clamp(zoomTree12+d,.45,1.6);$('stars12').style.zoom=zoomTree12;overview12()}
function overview12(){
 let el=$('tree12'),g=$('overview12').getContext('2d');g.fillStyle='#091b29';g.fillRect(0,0,154,67);
 for(let e of document.querySelectorAll('.star12')){g.fillStyle=e.classList.contains('lit')?'#ffd187':'#7395a0';g.fillRect(e.offsetLeft*.157-9,e.offsetTop*.154-3,18,6)}
 g.strokeStyle='white';g.strokeRect(el.scrollLeft*.157/zoomTree12,el.scrollTop*.154/zoomTree12,el.clientWidth*.157/zoomTree12,el.clientHeight*.154/zoomTree12)
}
function mountTree12(){
 let el=$('tree12');if(!$('overview12').getContext)return;
 sizeTree12(0);el.onscroll=overview12;let drag;
 el.onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX+el.scrollLeft,e.clientY+el.scrollTop];el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(drag){el.scrollLeft=drag[0]-e.clientX;el.scrollTop=drag[1]-e.clientY}};el.onlostpointercapture=()=>drag=null;
 $('overview12').onclick=e=>{el.scrollLeft=e.offsetX*zoomTree12/.157-el.clientWidth/2;el.scrollTop=e.offsetY*zoomTree12/.154-el.clientHeight/2}
}
