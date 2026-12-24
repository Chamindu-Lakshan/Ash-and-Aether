// Only the profile is serialised. Invitations, confirmations and cameras are transient.
function profile12(){return {sculpt:[0,0,0,0,0,0],world14:true,ageConfirmed14:false,seaTrade14:[],inn14:{},ruins14:[],intimacyMode:'off',openMarriage:false,bodyType:'androgynous',clothSteps:2,bonds:{},rested:0,bonded:0,vol:[.78,.28,.36,.78,.52,.7],billet:null,forgeHistory:{},wear:0,aug:0,builds:[null,null,null],patches:{},depth:0,chains:{},lod:'auto'}}
function restore12(s,n){
 let p=n.profile=profile12(),v=s.profile||{};
 const num=(x,m=1e8)=>Number.isFinite(x)?clamp(x,0,m):0;
 p.sculpt=sculpt15(v.sculpt);p.ageConfirmed14=v.ageConfirmed14===true;p.seaTrade14=restoreSeaTrade14(v.seaTrade14);p.inn14=restoreInn14(v.inn14);p.ruins14=Array.isArray(v.ruins14)?v.ruins14.filter(x=>typeof x==="string"&&/^ruin14-[0-9]+$/.test(x)).slice(0,9):[];
 p.openMarriage=!!n.spouse&&v.openMarriage===true;
 if(p.ageConfirmed14&&['romantic','fade_to_black'].includes(v.intimacyMode))p.intimacyMode=v.intimacyMode;
 if(['masculine','feminine'].includes(v.bodyType))p.bodyType=v.bodyType;
 if(['full','light'].includes(v.lod))p.lod=v.lod;
 if(v.clothSteps===1)p.clothSteps=1;
 if(Array.isArray(v.vol)&&v.vol.length===6)p.vol=v.vol.map(x=>num(x,1));
 for(let k of ['rested','bonded'])p[k]=num(v[k]);
 p.wear=num(v.wear,100);p.depth=Math.floor(num(v.depth,3));p.aug=num(v.aug,63)|0;
 p.builds=p.builds.map((_,i)=>validBuild12(v.builds?.[i])?v.builds[i]:null);
 for(let [id,b] of Object.entries(n.bonds)){
 if(!/^[-a-zA-Z0-9,:]+$/.test(id)||Object.hasOwn(Object.prototype,id)||!b||/^family14-\d+-[0-3]$/.test(id))continue;
 let q=v.bonds?.[id]||{};
 p.bonds[id]={affinity:num(q.affinity??b.value,100),romanceFlag:q.romanceFlag===true||n.spouse===id,intimacyCount:Math.floor(num(q.intimacyCount)),lastIntimateAt:num(q.lastIntimateAt),boundary:q.boundary==='off'?'off':q.boundary==='romantic'?'romantic':'both',portrait:portraitData12(q.portrait)}
 }
 restoreForge12(v,p);restoreField12(v,p)
}
const modes12={off:'Off',romantic:'Romantic',fade_to_black:'Fade to black'};
function portraitData12(a){
 if(!a||!adult14(a)||!(a.age>=18&&a.age<=110)||!Number.isInteger(a.face10)||!subjects[a.face10])return null;
 return {kind:'npc',civil:Number.isInteger(a.civil)&&places9[a.civil]?a.civil:undefined,silk13:Number.isInteger(a.silk13)&&a.silk13>=0&&a.silk13<48?a.silk13:undefined,scale10:clamp(+a.scale10||.5,0,1),girth10:clamp(+a.girth10||.5,0,1),age:+a.age,face10:a.face10,cut10:clamp(a.cut10|0,0,2),race10:clamp(a.race10|0,0,3),woman10:!!a.woman10,dye10:a.dye10|0,color:a.color|0,phase:+a.phase||1,trait:typeof a.trait==='string'?a.trait.slice(0,30):'Practical'}
}
function relation12(a){
 let b=getBond(a),r=P.profile.bonds[a.id]??={affinity:b.value,romanceFlag:P.spouse===a.id,intimacyCount:0,lastIntimateAt:0,boundary:'both'};
 if(a.age>=18)r.portrait=portraitData12(a)||r.portrait;
 return r
}
function tier12(a,r){return P.spouse===a.id?'Married':r.romanceFlag?'Partner':r.affinity>=65?'Close friend':r.affinity>=30?'Friend':r.affinity>0?'Acquaintance':'Stranger'}
function settings12(){
 let p=P.profile;
 return `<section class="hearth"><h3>Private moments</h3><p>${p.ageConfirmed14?'<button onclick="ageConfirm14(false)">Turn off adult relationship content</button>':'<button onclick="ageConfirm14(true)">I confirm I am 18 or older</button>'} Self-confirmation, not identity verification.</p><p>Adult partners only. Every invitation requires a separate confirmation. You can leave at any time.</p><div class="row">${Object.entries(modes12).map(([k,v])=>`<button class="${p.intimacyMode===k?'primary':''}" onclick="mode14('${k}')" ${k!=='off'&&!p.ageConfirmed14?'disabled':''}>${v}</button>`).join('')}</div><p>Meet after duties at Dawnwatch, at a quiet wilderness camp or beside a bed you rented upstairs. Use Bonds to invite a partner.</p>${time9()<p.rested?'Rested · improved stamina recovery. ':''}${time9()<p.bonded?'Bonded · faster focus recovery.':''}</section>`
}
function quiet12(){
 return !arena&&!P.vault&&!P.ex&&!riding10()&&!work10&&!swing&&P.hp>0&&(leased15()||!P.room&&land9()&&!water9()&&(townNear(P.x,P.z)?.id==='camp'||!townNear(P.x,P.z)&&!place9(P.x,P.z,20)&&!onRoad10(P.x,P.z)))&&!actors.some(a=>a.kind==='enemy'&&!a.dead&&dist(a,P)<19||a.family14&&!adult14(a)&&dist(a,P)<6)
}
function boundary12(a){
 if(!adult14(a)||!P.profile.ageConfirmed14)return "Adult partners and age confirmation required.";
 let r=relation12(a),mode=P.profile.intimacyMode;
 if(!Object.hasOwn(modes12,mode)||mode==='off')return 'Choose a mode in Bonds first.';
 if(!(a.age>=18)||!r.romanceFlag||getBond(a).value<70||r.affinity<65)return 'Requires an adult partner, 70 trust and 65 affinity.';
 if(!available13(a))return 'Your marriage is exclusive.';
 if(r.boundary==='off'||r.boundary==='romantic'&&mode!=='romantic')return 'Outside your preferences for this partner.';
 if(!quiet12())return 'Meet on foot at a quiet camp or in guest quarters.';
 if(r.intimacyCount&&time9()-r.lastIntimateAt<20)return 'Let’s give it some time. Come back in '+Math.ceil(20-time9()+r.lastIntimateAt)+' hours.';
 let hour=a.trait==='Reserved'?19:18;
 if(P.time<hour||P.time>=22||a.dead>0||a.away||a.task==='Seeking shelter'||a.task==='Seeking safety')return 'I’m free from '+hour+':00 until 22:00.';
 if(a.trait==='Reserved'&&mode==='fade_to_black'&&P.spouse!==a.id)return 'I’m comfortable with a romantic evening. I’d like to wait until marriage for anything more.';
 return ''
}
function social12(){
 let list=Object.keys(P.bonds);return neighbors13()+settings12()+list.map((id,i)=>{
 let b=P.bonds[id],r=P.profile.bonds[id];if(!r?.romanceFlag||!r.portrait)return '';
 return `<div class="listitem"><div>${portrait13(r.portrait.face10)}<strong>${esc(b.name)} · ${r.intimacyCount} shared evenings</strong><p>${r.intimacyCount&&id===P.spouse?'Shared home · longer rested bonus':''}</p></div><button onclick="invite12(${i})">Invite</button></div>`
 }).join('')+`<button onclick="evening12()">Wait until 19:00</button>`
}
function evening12(){if(!quiet12())return notify('Find a quiet place first.');if(P.time>=19)P.day++;P.time=19;updateSeason8();save(true);renderPanel()}
function invite12(i){
 let id=Object.keys(P.bonds)[i],b=P.bonds[id],r=P.profile.bonds[id];if(!r?.portrait)return;
 activeNpc=actors.find(a=>a.id===id)||P.journey.convoys.map(courier13).find(a=>a.id===id)||{...r.portrait,id,name:b.name,role:b.role,x:P.x+1,z:P.z,dir:0,stride:0,dead:0,hit:0,line:'You wanted to see me?'};
 openPanel('invite12')
}
function agree12(){
 let a=activeNpc,r=relation12(a),b=getBond(a);
 if(adult14(a)&&b.lastDate&&b.value>=70&&r.affinity>=65&&available13(a)){r.romanceFlag=true;b.answer='I’d like to be your partner. Let’s take this at our own pace.';save(true);renderPanel()}
}
function partner12(){
 let a=activeNpc,r=relation12(a),b=getBond(a);
 return `<section class="hearth"><h3>${esc(a.name)} · ${tier12(a,r)}</h3><p>Affinity ${r.affinity} · Trust ${b.value} · Shared evenings ${r.intimacyCount}</p>${r.intimacyCount?'<p>“I kept the tea warm. How are you feeling this morning?”</p>':''}${r.romanceFlag?`<label>Your boundary for this partner <select onchange="relation12(activeNpc).boundary=this.value;save(true);renderPanel()">${[['both','Both modes'],['romantic','Romantic only'],['off','No scenes']].map(([k,v])=>`<option value="${k}" ${r.boundary===k?'selected':''}>${v}</option>`).join('')}</select></label><p>${boundary12(a)||'“I’d love some quiet time together. Would you?”'}</p><button onclick="request12()" ${boundary12(a)?'disabled':''}>Ask to spend the evening</button>`:`<button onclick="agree12()" ${!b.lastDate||b.value<70||r.affinity<65||!available13(a)?'disabled':''}>Ask to be partners</button><p>${available13(a)?'Go on a date with Spend Time, then reach 70 trust and 65 affinity.':'Discuss a non-exclusive marriage with your spouse first.'}</p>`}</section>`
}
const localScenes12=/*localPack*/{};
const scenes12={
 romantic:{sceneId:'lanterns',cameraRig:'twoShot',lighting:'amber',audioBed:'hearth',duration:12,beats:[[0,'The last light slips over the hills.'],[3,'“Do you remember our first walk together?”'],[7,'“Let’s stay a little longer.”']]},
 fade_to_black:{sceneId:'dawn',cameraRig:'twoShot',lighting:'indigo',audioBed:'hearth',duration:10,beats:[[0,'“Stay with me tonight?”'],[3,'The lamps go out.'],[7,'At dawn, the kettle begins to sing.']]}
};
let pending12=null,scene12=null;
function request12(){
 if(!adult14(activeNpc)||!['dialogue','invite12'].includes(modal)||boundary12(activeNpc))return;
 let mode=P.profile.intimacyMode;
 pending12={...scenes12[mode],mode,participants:[P.name,activeNpc.id],at:time9()};openPanel('confirm12')
}
function confirmPanel12(){
 if(!pending12)return '';
 return `<section class="hearth"><h3>${esc(activeNpc.name)}</h3><p>“Yes, I’d like that. Shall we?”</p><p>${modes12[pending12.mode]} · ${pending12.mode==='romantic'?'Share an hour in the lantern light.':'The screen fades out until morning.'} Cancel before the scene ends to leave without advancing time.</p><div class="row"><button onclick="closePanel()">Not tonight</button><button class="primary" onclick="startScene12()">Spend the evening together</button></div></section>`
}
function clearKeys12(){for(let k in keys)keys[k]=false;guard=false;queued=0;endJoy();release10()}
function startScene12(){
 let s=pending12,a=activeNpc;if(modal!=='confirm12'||!s||s.participants[1]!==a?.id||s.mode!==P.profile.intimacyMode||boundary12(a)||s.at!==time9())return;
 pending12=null;clearKeys12();closePanel();modal='scene12';
 scene12={...s,a,t:0,pose:playerYaw,cam:yaw,drawn:P.road.drawn,grip:swingArm10.value};
 if(leased15()){scene12.bed=bedSeat15();preparePair15(scene12)}
 let pack=null; // Built-in non-graphic scenes only.
 scene12.score=pack?.score;
 $('line12').style.backgroundImage=pack?.art?'linear-gradient(#07112199,#071121da),url('+pack.art+')':'';
 $('curtain12').style.opacity=0;$('line12').textContent=s.beats[0][1];
 swingArm10.value=0;P.road.drawn=false;velX=velZ=0;
 document.body.classList.add('evening');$('hud').inert=true;$('scene12').hidden=false;$('leave12').focus?.();sound('level')
}
function stepScene12(dt){
 let s=scene12;s.t+=dt;worldTime+=dt;
 if(s.t>=s.duration)return finishScene12(true);
 $('line12').textContent=s.beats.filter(x=>x[0]<=s.t).pop()[1];
 $('curtain12').style.opacity=s.solo&&!s.bench?clamp(Math.min(s.t-1,4-s.t)*2,0,1):s.sceneId==='dawn'?clamp(Math.min(s.t-2,8-s.t),0,1):0;
 render()
}
function finishScene12(done){
 let s=scene12;if(!s)return;scene12=null;playerYaw=s.pose;yaw=s.cam;P.road.drawn=s.drawn;swingArm10.value=s.grip;
 $('scene12').hidden=true;document.body.classList.remove('evening');modal='';$('hud').inert=false;clearKeys12();
 if(done&&s.gesture&&gestureAllowed14(s.a)){
 if(s.gesture==='walk'&&s.path>.01){P.x+=Math.sin(s.angle)*s.path;P.z+=Math.cos(s.angle)*s.path;py=height(P.x,P.z);s.a.x=P.x+Math.cos(s.angle)*.76;s.a.z=P.z-Math.sin(s.angle)*.76;bodyCache.delete(P);bodyCache.delete(s.a)}
 let r=relation12(s.a);r.affinity=Math.min(100,r.affinity+2);getBond(s.a).answer="I enjoyed that moment together.";save(true);notify("A shared moment.");}
 if(done&&s.solo&&!s.bench){P.day+=P.time>=7?1:0;P.time=7;P.hp=maxHP();P.mp=maxMP();P.sta=100;P.profile.rested=time9()+8;updateSeason8();save(true);notify('Rested until morning')}
 if(done&&!s.solo&&!s.gesture&&!boundary12(s.a)){
 let r=relation12(s.a);r.intimacyCount++;r.affinity=Math.min(100,r.affinity+4);
 if(s.sceneId==='dawn'){P.day++;P.time=7;updateSeason8()}else P.time+=1;
 r.lastIntimateAt=time9();P.profile.rested=time9()+(P.spouse===s.a.id?12:8);P.profile.bonded=time9()+8;
 getBond(s.a).answer='I slept well. Shall we make breakfast together?';notify('Rested & bonded · stamina and focus recover faster');save(true);if(s.bed&&s.sceneId==='dawn')morning15(s)
 }
 $('veil').animate([{opacity:.92},{opacity:0}],650);updateHUD()
}
const shapeTable12={masculine:[1.07,1.018,.965,1.04],androgynous:[1,1,1,1],feminine:[.958,.974,1.036,.987]};
function shape12(a,player){return shapeTable12[player?P.profile.bodyType:a.woman10?'feminine':'masculine']||shapeTable12.androgynous}
function physique(a,player){let b=baseBody12(a,player),s=shape12(a,player);let q={...b,wide:b.wide*s[0],waist:b.waist*s[1],pelvis:b.pelvis*s[2]};if(player){q.wide*=1+P.profile.sculpt[4]*.011;q.pelvis*=1+P.profile.sculpt[5]*.011}return player?q:ageShape14(a,q)}
function shapeMenu12(){return `<label class="field">Body profile<select id="profile12" onchange="P.profile.bodyType=this.value;if(started)save(true)">${Object.keys(shapeTable12).map(t=>`<option ${t===P.profile.bodyType?'selected':''} value="${t}">${t[0].toUpperCase()+t.slice(1)}</option>`).join('')}</select></label>`+sculptMenu15()}
function greeting12(a){return P.time<6?'Up before the sun? ':P.time<12?'Good morning. ':P.time<18?'I’m between errands. ':'Good evening. '}
function lockHUD12(){
 document.body.classList.toggle('fallen',modal==='defeat');$('hud').inert=!!modal;
 if(modal==='defeat')clearKeys12()
}
function panel12(id){
 let v={morning15:['Good morning',morningPanel15],family14:['Community resident',familyPanel14],gesture14:['Confirm gesture',gestureConfirm14],continents14:['Four continents',continentPanel14],directory13:['New residents',directory13],vows13:['Marriage agreement',vows13],invite12:['Private invitation',()=>bio13(activeNpc)+partner12()],confirm12:['Confirm invitation',confirmPanel12],options12:['Sound & display',mixPanel12],skills:['Mastery constellation',tree12],field12:['Field journal',fieldPanel12]}[id];
 if(!v)return false;
 $('modalTitle').textContent=v[0];$('modalSub').textContent='Harvest Winds';$('body').innerHTML=v[1]();if(id==='skills')mountTree12();return true
}
function after12(id){
 let b=$('body');
 if(id==='dialogue'){speakUntil15=worldTime+3.25;portraitTick15=0}
 if(id==='creation')$('build').parentElement?.insertAdjacentHTML('afterend',shapeMenu12());
 
 if(id==='social')b.insertAdjacentHTML('afterbegin',social12());
 if(id==='dialogue'){
 b.insertAdjacentHTML('afterbegin',bio13(activeNpc));
 b.insertAdjacentHTML('beforeend',partner12()+(P.spouse===activeNpc.id?'<button onclick="openPanel(\'vows13\')">Discuss marriage boundaries</button>':'')+gesturesPanel14(activeNpc))
 }
 if(['lesson9','ride10','roads11','explore9','market9'].includes(id)&&nearby13().length)b.insertAdjacentHTML('afterbegin',`<button onclick="openPanel('social')">Talk to someone nearby</button>`);
 if(id==='lesson9'&&room9()?.u===12)b.insertAdjacentHTML('afterbegin',settings12());if(id==='menu')b.insertAdjacentHTML('afterbegin',`<div class="row"><button onclick="openPanel('options12')">Sound & display</button><button onclick="openPanel('social')">Bonds & preferences</button><button onclick="openPanel('field12')">Field journal</button></div>`);
 if(id==='forge')meter12();
 if(id==='menu')b.insertAdjacentHTML('afterbegin',`<button onclick="openPanel('continents14')">Four continents</button>`);
 if(id==='lesson9'&&room9()&&floors14(room9()).length>1)b.insertAdjacentHTML('beforeend','<p>Use movement keys on the east stairs. Start at the front to climb or at the rear to descend.</p>')
}
