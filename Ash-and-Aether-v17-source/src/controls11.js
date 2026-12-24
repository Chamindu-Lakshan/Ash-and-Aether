const actions11={
 tonics:['Tonic','✚',tonic],bread:['Bread','◒',()=>snack11('bread')],stew:['Stew','♨',()=>snack11('stew')],tea:['Tea','♧',()=>snack11('tea')],
 horse:['Ride','♞',mountKey10],draw:['Weapon','⚔',drawWeapon10],tools:['Tools','⚒',()=>openPanel('tools10')],atlas:['Atlas','◈',()=>openPanel('map')],pack:['Pack','▤',()=>openPanel('pack9')],
 forge:['Forge','♨',()=>openPanel('forge')],stables:['Stables','Ω',()=>openPanel('ride10')],roads:['Roads','✧',()=>openPanel('roads11')],gear:['Gear','♜',()=>openPanel('inventory')],use:['Use','✥',interact],jump:['Jump','↑',jump],dodge:['Dodge','↝',dodge]
};
const bindable11={w:'Forward',a:'Left',s:'Back',d:'Right',e:'Use',q:'Dodge',t:'Lock',v:'Power',h:'Tonic',m:'Map',z:'Ride',x:'Weapon',i:'Gear',u:'Trades',o:'Ports',g:'Guild',b:'HUD'};
const settings11={shake:.68,dead:.17,keys:{},show:true};
let rebinding11='',prevButtons11=[],padMove11=[0,0],lastBelt11='',lastFlight11='',debug11=false,dev11=false;
function persistKeys11(){try{localStorage.setItem('aa11.controls',JSON.stringify(settings11))}catch{}}
function setupControls11(){
 try{let s=JSON.parse(localStorage.getItem('aa11.controls'));if(s){settings11.shake=clamp(+s.shake||0,0,1);settings11.dead=clamp(+s.dead||.17,.05,.45);settings11.keys=s.keys||{};settings11.show=s.show!==false}}catch{}
 dev11=typeof location!=='undefined'&&location.hash==='#dev';
 window.addEventListener('pointerup',()=>{if(flight11)flight11.up=flight11.down=false});
 window.addEventListener('pointercancel',()=>{if(flight11)flight11.up=flight11.down=false});
}
function relKey11(x){return Object.keys(bindable11).find(k=>(settings11.keys[k]||k)===x)||(settings11.keys[x]?'':x)}
function resolveKey11(e){
 let k=e.key.toLowerCase();
 if(rebinding11&&modal==='options11'){
 if(k==='escape'){rebinding11='';renderPanel();return ''}
 if(!/^[a-z]$/.test(k)||'rckfnjlyp'.includes(k)){notify('Use a free letter or swap a listed key.');return ''}
 let other=relKey11(k);if(other&&other!==rebinding11&&bindable11[other])settings11.keys[other]=settings11.keys[rebinding11]||rebinding11;
 settings11.keys[rebinding11]=k;rebinding11='';persistKeys11();renderPanel();return ''
 }
 rebinding11='';
 if(['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName)&&k!=='escape')return '';
 if(k==='f3'&&started){e.preventDefault();if(!e.repeat)toggleDebug11();return ''}
 if(!e.repeat&&started&&!modal&&e.altKey&&/^[1-9]$/.test(k)){e.preventDefault();beltUse11(+k-1);return ''}
 return relKey11(k)
}
function quickKey11(k){
 if(airborne11()&&(k==='r'||k==='c'))return true;
 if(k==='['||k===']'){P.journey.slot=(P.journey.slot+(k==='['?8:1))%9;return true}
 if(k==='enter'){beltUse11(P.journey.slot);return true}
 if(k==='tab'){openPanel('belt11');return true}
 return false
}
function inputs11(dt){
 parallax11(dt);padMove11=[0,0];
 if(typeof navigator==='undefined'||!started||!navigator.getGamepads)return;
 let pad;try{pad=Array.from(navigator.getGamepads()).find(Boolean)}catch{return}
 if(!pad){if(prevButtons11.length){if(flight11)flight11.up=flight11.down=false;defend(false)}prevButtons11=[];return}
 let b=pad.buttons.map(v=>v.pressed),once=i=>b[i]&&!prevButtons11[i];
 if(once(9))modal?(modal!=='defeat'&&closePanel()):openPanel('menu');
 if(!modal&&!closeup){
 let axis=i=>{let x=pad.axes[i]||0;return Math.sign(x)*Math.max(0,Math.abs(x)-settings11.dead)/(1-settings11.dead)};
 padMove11=[axis(0),axis(1)];yaw-=axis(2)*dt*2.7;pitch=clamp(pitch+axis(3)*dt*1.83,-.18,.95);
 if(once(0))jump();if(once(1))dodge();if(once(2))attack();if(once(3)&&!airborne11())interact();if(once(5))powerStrike();if(once(4))mountKey10();if(once(8))openPanel('map');
 if(airborne11()){flight11.up=!!b[3];flight11.down=!!b[1]}
 if(!!b[6]!==!!prevButtons11[6])defend(b[6]);if(once(7))attack();
 if(once(14))quickKey11('[');if(once(15))quickKey11(']');if(once(12))quickKey11('enter')
 }
 prevButtons11=b
}
function snack11(k){if(!qty9(k))return notify('No '+stuff9[k][0].toLowerCase()+' in pack.');eat9(k);notify('Used '+stuff9[k][0])}
function beltUse11(i){if(!started||modal)return;P.journey.slot=i;actions11[P.journey.belt[i]][2]();hud11()}
function beltPanel11(){
 return `<p>Tap an item, press Alt + 1–9, or select with [ and ] and use with Enter. Keys 1–3 still cast skills. Equipment changes in Gear.</p>
 <div class="grid">${P.journey.belt.map((key,i)=>`<label class="field">Slot ${i+1}<select onchange="P.journey.belt[${i}]=this.value;save(true)">${Object.entries(actions11).map(([k,a])=>`<option value="${k}" ${k===key?'selected':''}>${a[0]}</option>`).join('')}</select></label>`).join('')}</div>`
}
function toggleDebug11(){debug11=!debug11;$('debug11').hidden=!debug11}
function options11(){
 return `<div class="bar9"><button onclick="openPanel('belt11')">Edit quick bar</button><button onclick="settings11.show=!settings11.show;persistKeys11();renderPanel()">Bar · ${settings11.show?'Shown':'Hidden'}</button><button onclick="toggleDebug11()">Diagnostics · F3</button><button onclick="dump11()">Export measurements</button></div>
 <div class="grid"><label>Camera shake<input type="range" min="0" max="1" step=".01" value="${settings11.shake}" oninput="settings11.shake=+this.value;persistKeys11()"></label><label>Controller deadzone<input type="range" min=".05" max=".45" step=".01" value="${settings11.dead}" oninput="settings11.dead=+this.value;persistKeys11()"></label></div>
 <p>Left stick moves, right stick looks. A jumps, B rolls, X attacks and Y interacts. Left bumper calls your mount. Start pauses. In flight hold Y to climb or B to descend. Use the D-pad to select and use items.</p>
 <h3>Rebind keys</h3><p>Choose an action and press a letter to swap it. Escape cancels.</p><div class="bar9">${Object.entries(bindable11).map(([k,name])=>`<button onclick="rebinding11='${k}';renderPanel()">${name} · ${rebinding11===k?'Press key':(settings11.keys[k]||k).toUpperCase()}</button>`).join('')}<button onclick="settings11.keys={};persistKeys11();renderPanel()">Reset keys</button></div>
 <h3>Progress</h3><div class="bar9"><button onclick="exportSave()">Export JSON</button><button onclick="backup11()">Restore previous save</button><label>Import JSON<input type="file" accept=".json" onchange="importSave(this)"></label></div><p id="importMessage"></p>
 ${dev11?`<h3>Developer</h3><button onclick="move9(null,0,146,0,'Solcourt')">Jump to Solcourt</button><button onclick="devSpawn11()">Spawn opponent</button><button onclick="download11('balance.json',balance11)">Export tuning</button><input type="file" accept=".json" onchange="this.files[0].text().then(x=>tune11(JSON.parse(x))).then(()=>notify('Tuning applied')).catch(()=>notify('Invalid tuning'))">`:''}`
}
function customPanel11(id){
 let section={options11:['Controls & saves',options11],belt11:['Quick bar',beltPanel11],roads11:['Trade routes',roadside11]}[id];
 if(!section)return false;
 $('modalTitle').textContent=section[0];$('modalSub').textContent='Ash & Aether';$('body').innerHTML=section[1]();return true
}
function filters11(name){
 return `<div class="bar9 filter11"><input id="filter11" type="search" placeholder="Search" oninput="filterRows11()"><label><input type="checkbox" id="only11" onchange="filterRows11()"> ${name}</label></div>`
}
function filterRows11(){let q=$('filter11').value.toLowerCase(),only=$('only11').checked;
 for(let e of document.querySelectorAll('#body [data-filter]'))e.style.display=(!only||e.dataset.have==='1')&&e.dataset.filter.includes(q)?'':'none'}
function extraUI11(p){
 let b=$('body');
 if(p==='guide')b.insertAdjacentHTML('afterbegin','<div class="where9"><h3>The Wild Frontier</h3><p>Choose Wild frontier on the map and track a site. Dismount within 18 m of its marker and interact to record field notes. Survey all five for a guild bonus.</p><h3>Harvest Winds</h3><p>Open Map → Farms to find crops. Track a farm and walk into a planted bed. Use the interact button to gather, then deliver two portions at the striped stand. Find a scenic view at the flower arch on the south path.</p></div><div class="where9"><h3>Open doors</h3><p>Walk into a city or village building on foot. Use the east stairs from the front to climb and from the back to descend. Walk around the landing to take another flight. Press E at a counter, bench or guest bed.</p></div>');
 if(p==='guide')b.insertAdjacentHTML('afterbegin',`<div class="where9"><small>FIRST RIDE · XVIII</small><h3>Take the road to Dawnwatch Stables</h3><p>Choose World → Stable and track Dawnwatch. Use the instructor for a free horse and bait. Fit tack at a yard. Strike while riding, or choose Convoys in the menu to protect a wagon.</p><p>Track the Sun griffin or Cinder dragon under Wild mount. Approach slowly with fish or a gem. Space takes off and lands. Hold R to rise or C to descend. Touch controls appear beside the flight status.</p><p>Tab edits your nine slots. Alt + 1–9 uses a slot. The menu includes control settings, JSON saves and a frame graph.</p></div>`);
 if(p==='menu')b.insertAdjacentHTML('afterbegin',`<div class="bar9"><strong>Paused</strong>${land9()&&!arena?'<button onclick="farms17()">Find a farm</button>':''}<button onclick="openPanel('options11')">Controls & saves</button><button onclick="openPanel('belt11')">Quick bar</button><button onclick="openPanel('roads11')">Convoys</button></div>`);
 if(p==='pack9'||p==='inventory')b.insertAdjacentHTML('afterbegin',`<div class="bar9"><button onclick="openPanel('belt11')">Edit quick bar</button><span>${mass11().toFixed(1)} / ${capacity11()} kg ${mass11()>capacity11()?'· Heavy load, walking speed −14%':''}</span></div>`);
 if(p==='kingdom9')b.insertAdjacentHTML('beforeend',commission11(loc9)+roadside11()+seaPanel14());
 if(p==='lesson9'&&room9()?.u===0)b.insertAdjacentHTML('afterbegin',commission11(room9().p.k.i,true));
 if(p==='inventory')b.insertAdjacentHTML('beforeend',`<h3>Equipment comparison</h3><div class="bar9">${filters11('Owned')}</div>`+compareGear11());
 if(p==='system')b.insertAdjacentHTML('afterbegin',`<p>${race11().gift} · Local trade bonus in ${realms9[race11().home].name}</p>`);
 if(p==='tools10')b.insertAdjacentHTML('afterbegin',filters11('Craftable now'));
 if(p==='pack9'||p==='trades9'||p==='lesson9'){
 let rows=document.querySelectorAll('#body '+(p==='trades9'?'.tile':'.row9'));
 if(rows.length){b.insertAdjacentHTML('afterbegin',filters11(p==='lesson9'?'Available now':'Show actions'));for(let e of rows){e.dataset.filter=e.textContent.toLowerCase();e.dataset.have=e.querySelector('button:not(:disabled)')?'1':'0'}}
 }
}
function faceMenu11(){
 let el=$('face');el.insertAdjacentHTML('beforeend',Array.from({length:subjects.length-4},(_,i)=>`<option value="${i+4}">${feminine10(i+4)?'F':'M'} · Portrait ${String(i+1).padStart(3,'0')}</option>`).join(''));
 el.insertAdjacentHTML('afterend',`<div class="bar9"><button onclick="cycle11(-1)">‹</button><button onclick="cycle11(1)">›</button><button onclick="cycle11(1,true)">Random</button></div>`);
 el.onchange=()=>skinMatch11(+el.value)
}
function skinMatch11(i){P.face=i;if(i>=4){P.skin='#'+subjects[i][8].toString(16).padStart(6,'0');$('skin').value=P.skin;if(i>=104){P.hair='#'+dyes13[i-104].toString(16).padStart(6,'0');$('hair').value=P.hair}P.cut=feminine10(i)?1:0;$('cut').value=P.cut}}
function cycle11(delta,random=false){skinMatch11(random?Math.floor(Math.random()*subjects.length):(P.face+subjects.length+delta)%subjects.length);$('face').value=P.face;portrait=true}
function hud11(){
 let j=P.journey,el=$('belt11');
 let tag=[j.slot,...j.belt,settings11.show,P.tonics,qty9('tea'),qty9('stew'),qty9('bread')].join('/');
 if(tag!==lastBelt11){
 lastBelt11=tag;let slots=j.belt.map((k,i)=>`<button aria-label="${actions11[k][0]}" class="${i===j.slot?'chosen':''}" onclick="beltUse11(${i})" title="Alt + ${i+1} · ${actions11[k][0]}"><b>${actions11[k][1]}</b><small>${actions11[k][0]}</small>${k==='tonics'?`<em>${P.tonics}</em>`:stuff9[k]?`<em>${qty9(k)}</em>`:''}</button>`);
 if(!settings11.show)el.innerHTML='';
 else if(el.children?.length===10&&el.slots12){let dirty=new Set(slots.map((s,i)=>s!==el.slots12[i]?i:-1));dirty.delete(-1);for(let i of dirty)el.children[i].outerHTML=slots[i]}
 else el.innerHTML=slots.join('')+`<button onclick="openPanel('belt11')" aria-label="Configure quick bar">⋯</button>`;
 el.slots12=slots}
 let fly=airborne11()?(flight11.landing?'Cancel landing':'Land'):canFly11()?'Take off':'';
 if(fly!==lastFlight11){
 lastFlight11=fly;$('skykeys11').innerHTML=fly?`<button onclick="flyToggle11()">${airborne11()?(flight11.landing?'Cancel landing':'Land'):fly}</button>${airborne11()?'<button onpointerdown="if(flight11)flight11.up=true">↑</button><button onpointerdown="if(flight11)flight11.down=true">↓</button>':''}`:''
 }
 let t=land9()&&!arena&&nearestRaid11(),msg=danger.length?'Move out · '+Math.max(0,Math.min(...danger.map(q=>q.t))).toFixed(1)+' s':warning11>0?'Incoming strike':airborne11()?Math.round(py-height(P.x,P.z))+' m above ground':t&&dist(t,P)<60?'Ambush · '+Math.round(dist(t,P))+' m · Cargo '+Math.ceil(100*t.hp/120)+'%':performance.now()-saveAt11<2400?saveStatus11:'';
 if($('alerts11').textContent!==msg)$('alerts11').textContent=msg;
 if(land9())for(let p of j.marks)if(dist(p,P)<62){
 mini.fillStyle='#ff9975';mini.fillRect(77+(p.x-P.x)*1.25,77+(p.z-P.z)*1.25,5,5)
 }
 if(land9())for(let t of j.convoys){if(dist(t,P)>62)continue;mini.fillStyle=t.status==='ambush'?'#ff5939':'#dbff9d';mini.fillRect(77+(t.x-P.x)*1.25,77+(t.z-P.z)*1.25,6,6)}
}

// Compare the whole set, so breaking a set bonus is visible before equipping.
let comparison12={};
function compareGear11(){
 let key=JSON.stringify([P.kit.worn,P.kit.owned,P.life.wear,P.kit.name,P.kit.rune,P.kit.legacy,P.classId,qty9('ring')]);
 if(comparison12.key===key)return comparison12.out;
 let out='',base=bonuses6();
 for(let [i,slot] of slots6.entries())for(let [t,grade] of grades6.entries()){
 let a=P.kit.worn.slice();a[i]=t;
 let b=bonuses6(a),name=item6(i,t),delta=Object.keys(base).map(k=>[k,+(b[k]-base[k]).toFixed(2)]).filter(([k,v])=>v)
 .map(([k,v])=>(v>0?'+':'')+v+(k==='def'?'%':'')+' '+k.toUpperCase()).join(' · ');
 out+=`<div class="row9" data-filter="${[slot,grade,name].join(' ').toLowerCase()}" data-have="${+has6(i,t)}"><div><small>${grade} · ${slot}</small><h3 style="color:${colors6[t]}">${name}</h3><p>${delta||'Same stats'}</p></div><button title="${stat6(i,t)}" onclick="inspect6(${i},${t})">${P.kit.worn[i]===t?'Worn':'Preview'}</button></div>`
 }
 comparison12={out,key};return out
}
