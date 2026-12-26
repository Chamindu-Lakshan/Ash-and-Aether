// Navigation stays out of encounters, confirmations and scene controls.
const groups182=[
 ['Character', [['inventory','Equipment'],['pack9','Satchel'],['system','Attributes'],['skills','Skill tree'],['social','Relationships'],['belt11','Quick bar']]],
 ['Travel', [['nine192','Nine Kingdoms'],['sol191','Solcourt • Grand capital'],['map','World atlas'],['plans19','City & court plans'],['palaces','Royal castles'],['night','Nightlife'],['kingdom9','Kingdoms'],['ride10','Mounts & coaches'],['explore9','Ports & trails'],['roads11','Caravans'],['continents14','Continents'],['farms','Farms']]],
 ['Adventure', [['journal','Quests'],['book','Story'],['field12','Field notes'],['wilds','Weather & time'],['delves','Dungeons'],['bestiary','Wildlife']]],
 ['Workshop', [['trades9','Professions'],['forge','Forge'],['tools10','Tools'],['hall','Guild']]],
 ['Settings', [['options11','Controls & saves'],['options12','Sound & display'],['guide','Field guide']]]
];
const menuGlyphs182=[
 'M12 3a4 4 0 1 0 .01 8A4 4 0 0 0 12 3M4 21a8 8 0 0 1 16 0',
 'M12 2a10 10 0 1 0 .01 20A10 10 0 0 0 12 2M16 8l-3 6-5 2 3-6Z',
 'M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5Q17 2 12 6v14',
 'M3 9l6-6 6 6-6 6zM12 12l9 9M6 6l-3-3',
 'M3 7h4m4 0h10M3 17h10m4 0h4M9 5a2 2 0 1 0 .01 4A2 2 0 0 0 9 5M15 15a2 2 0 1 0 .01 4A2 2 0 0 0 15 15'
];
function glyph182(i){return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${menuGlyphs182[i]}"/></svg>`}
function destination182(id){
 if(id==='farms'||id==='palaces'||id==='night'){
  if(!land9()||arena)return notify('Return to the surface to use this map.');
  openPanel('map');$('queryMap11').value='';quick16(id==='night'?'night':id==='farms'?'farm':'palace')
 }else openPanel(id)
}
function filterMenu182(value){
 const term=value.trim().toLowerCase();let count=0;
 for(const section of document.querySelectorAll('.group182')){
  let any=false;
  for(const el of section.querySelectorAll('button')){
   el.hidden=!(el.textContent+' '+section.dataset.group+' '+(el.dataset.alias||'')).toLowerCase().includes(term);
   if(!el.hidden){any=true;count++}
  }
  section.hidden=!any
 }
 $('none182').hidden=count>0
}
function hub182(){
 return `<div class="intro182"><div><small>DAY ${P.day} · ${clock8()}</small><h3>${esc(P.name)} · Level ${P.level}</h3></div>
 <button class="primary" onclick="closePanel()">Resume</button></div>
 <button class="primary" onclick="openPanel('nine192')">Nine Kingdoms · V19.3.6</button><button onclick="openPanel('sol191')">Explore Solcourt</button><div class="short182"><button onclick="save();closePanel()">Save game</button><button onclick="loadSave()">Load save</button><button onclick="rest()">Rest</button><button onclick="exportSave()">Export save</button></div>
 ${arena?'<button onclick="travel(arena.id)">Leave trial</button>':''}
 <input type="search" class="find182" placeholder="Find a menu, such as atlas, forge or skills" aria-label="Find a menu" oninput="filterMenu182(this.value)">
 <div class="groups182">${groups182.map(([name,items],i)=>`<section class="group182" data-group="${name}"><h3>${glyph182(i)}${name}</h3>${items.map(([id,label])=>`<button data-alias="${({inventory:'gear inventory',pack9:'bag items inventory',map:'maps',forge:'craft crafting',night:'brothel courtesan adult lounge salon',palaces:'moat drawbridge palace royal castle',skills:'skills abilities'})[id]||''}" onclick="destination182('${id}')">${label}<span>›</span></button>`).join('')}</section>`).join('')}</div>
 <p hidden id="none182" role="status">No matching menus. Try a shorter word.</p>
 <details class="fold182"><summary>Camera, graphics & shortcuts</summary>
 <div class="bar9"><button onclick="mouseMode10();renderPanel()">Mouse look · ${mouse10?'On':'Off'}</button><button onclick="beginPortrait(P)">Portrait</button><button onclick="qualityChange()">Graphics · ${quality}</button><button onclick="distanceH()">View distance &middot; ${labelsH[presetH]} (${rangesH[presetH]} m)</button><button onclick="closePanel();toggleView()">Hide HUD</button><button onclick="toggleSound();renderPanel()">Sound · ${muted?'Off':'On'}</button></div>
 <p>${soft?'Software 3D':'WebGL'} · WASD to move, Shift to sprint, Space to jump, E to interact. Click to strike, right click to guard, Q to dodge and V for a heavy strike. On touchscreens use the joystick and action buttons.</p></details>
 <details class="fold182"><summary>Recent events</summary>${P.log.slice(0,8).map(t=>'<p>'+esc(t)+'</p>').join('')||'<p>No events yet.</p>'}</details>
 <button class="exit182" onclick="returnTitle()">Save and return to title</button>`
}
function top182(id){
 const el=$('back182'),available=groups182.some(g=>g[1].some(v=>v[0]===id))||id==='court182';
 el.hidden=!available||!started;
 $('modalbox').setAttribute('data-screen',id);
 if(id!=='defeat')$('close').classList.remove('hidden');
 if(id==='menu'){
  $('modalSub').textContent='PAUSED   /   ASH & AETHER';
  $('modalTitle').textContent='Journey menu';$('body').innerHTML=hub182();return true
 }
 return false
}
function packHead182(){
 const mass=mass11(),limit=capacity11();
 return `<div class="tabs182">${[['inventory','Gear'],['pack9','Satchel'],['belt11','Quick bar']].map(([k,n])=>`<button aria-pressed="${modal===k}" onclick="openPanel('${k}')">${n}</button>`).join('')}</div>
 <div class="load182"><strong>${P.gold} gold</strong><span>${mass.toFixed(1)} / ${limit} kg</span><progress max="${limit}" value="${mass}" aria-label="Pack weight"></progress></div>
 ${mass>limit?'<p>Heavy load reduces walking speed by 14%. Sell supplies at a market.</p>':''}`
}
let bagQuery182='',bagSort182='name',bagKind182='all';
function goods182(){
 const kinds={food:'Food & medicine',supply:'Materials',gear:'Utility'};
 let rows=Object.entries(stuff9).filter(([k])=>qty9(k)>0).map(([k,[name,price]])=>{
  const kind=dishes9[k]||k==='tonics'?'food':['ring','rod','box','scarf'].includes(k)?'gear':'supply';
  const count=qty9(k),weight=count*unitWeight182(k);
  return {k,name,count,price,kind,weight}
 }).filter(o=>(bagKind182==='all'||bagKind182===o.kind)&&(o.name+' '+kinds[o.kind]).toLowerCase().includes(bagQuery182.trim().toLowerCase()));
 rows.sort((a,b)=>(bagSort182==='name'?0:b[bagSort182]-a[bagSort182])||a.name.localeCompare(b.name));
 return rows.map(({k,name,count,price,kind,weight})=>{
  const dish=dishes9[k],info=dish?[dish[0]?'+'+dish[0]+' HP':'',dish[1]?'+'+dish[1]+' MP':'','Full stamina'].filter(Boolean).join(' · '):({tonics:'Restore 45% HP · Press H in play',ring:'+8 maximum mana',box:'Furnish a guest room',rod:'Improves fishing'})[k]||kinds[kind];
  return `<article class="goods182 ${kind}"><strong>${name}</strong><b>× ${count}</b><small>${info}</small><span>${weight.toFixed(1)} kg · ${price} gold each</span>${dish?`<button onclick="eat9('${k}')">Use</button>`:''}</article>`
 }).join('')||'<p role="status">No matching items. Change the filter or clear your search.</p>'
}
function bag182(){
 return packHead182()+msg9()+`<div class="sort182"><input type="search" aria-label="Search satchel" placeholder="Search supplies" value="${esc(bagQuery182)}" oninput="bagQuery182=this.value;$('goods182').innerHTML=goods182()">
 ${[['Category','bagKind182',bagKind182,{all:'All items',food:'Food & medicine',supply:'Materials',gear:'Utility'}],['Sort by','bagSort182',bagSort182,{name:'Name A–Z',count:'Quantity',weight:'Heaviest',price:'Base price'}]].map(([label,key,val,options])=>`<select aria-label="${label}" onchange="${key}=this.value;$('goods182').innerHTML=goods182()">${Object.entries(options).map(([id,n])=>`<option value="${id}" ${id===val?'selected':''}>${n}</option>`).join('')}</select>`).join('')}</div>
 <div id="goods182" class="goodsGrid182">${goods182()}</div><p>Prices are base values. Local markets set the final price.</p>`
}
