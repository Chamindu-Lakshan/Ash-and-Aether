function askTopic(topic){
 let a=activeNpc;if(!adult14(a))return;let b=getBond(a),hint;
 if(topic==='roads'){let foe=actors.filter(v=>v.kind==='enemy'&&!v.dead).sort((u,v)=>dist(u,a)-dist(v,a))[0];hint=foe?'I spotted a '+foe.name.toLowerCase()+' about '+Math.round(dist(foe,a))+' metres '+['south','southeast','east','northeast','north','northwest','west','southwest'][(Math.round(bearing(a,foe)*4/PI)+8)%8]+' of here. Wait for its wind-up, then block.':'All quiet along the roads for now.'}
 if(topic==='work')hint=a.role==='Forgekeeper'?'Your next temper takes '+(3+P.weapon)+' ore. '+(P.ore>=3+P.weapon?'You have enough ore.':'Try mining the blue outcrops.') :a.role==='Camp marshal'?(P.training>=3?'I saw your form in the yard. Strike twice, then commit to the third blow.':'The training posts are on the east side of the yard. Face one at arm’s length and strike.') :a.role==='Herbalist'?'Visit me if your wounds get serious. I carry yarrow and clean bandages.':a.role==='Merchant'?'Two pieces of ore cost fifteen gold. I can spare some if you need them.':'I mark old shrines when I find them. Traders still rest beside those stones.';
 if(topic==='work'&&a.field17!=null){
  let f=estates17[a.field17],item=stuff9[crops17[f.crop][2]][0];
  hint=P.life.cool['help17-'+f.id]>time9()?'Your delivery went through. Try the market in '+realms9[f.i].city+' for today’s prices.':winter17(f.i)?'The beds are resting until spring. We can still use supplies from the market.':'This is '+f.name+'. We need two portions of '+item.toLowerCase()+' at the north stand before 19:00. Look for the striped canopy.';
 }
 if(topic==='work'&&a.court19)hint=a.line+' My present duty is '+a.task.toLowerCase()+'.';
 if(topic==='work'&&a.night183)hint=nightLine183(a)+' '+(freeNight183(a)?'I’m off duty until ten.':'I take one evening off every three days.');
 if(topic==='join'&&(a.court19||a.night183||a.courier13||b.value<30))return;
 if(topic==='join'){buddy=buddy===a?null:a;P.journey.companion=buddy?.id||'';hint=buddy?'I’ll walk with you until we part or you travel to another settlement.':'I’ll head back to work.'}
 b.answer=hint;b.asked=P.day;renderPanel()
}
function conversation(a,b){
 let p=document.createElement('div');p.className='storyline';p.id='speech';voice12(a);p.textContent=b.answer||greeting12(a)+((b.lastGift?'I still remember your gift. ':'')+(b.asked?'Good to see you again. ':'')+a.line);
 $('body').querySelector('.storyline p').replaceWith(p);
 let r=document.createElement('div');r.className='row';
 for(let [action,name] of [['work','Ask about work'],['roads','Nearby threats'],['join',buddy===a?'Part ways':'Travel together']]){
 let btn=document.createElement('button');btn.textContent=name;btn.className='small';btn.disabled=action==='join'&&b.value<30;btn.onclick=()=>askTopic(action);if(action==='join'&&(a.courier13||a.night183||a.court19))continue;r.append(btn)}
 if(!a.court19&&!a.night183&&b.value<30)r.append('30 trust to travel together');
 let portraitButton=document.createElement('button');portraitButton.className='small';portraitButton.textContent='View portrait';portraitButton.onclick=()=>beginPortrait(a);if(!a.courier13)r.append(portraitButton);p.after(r);orders(a,b);
}
let muted=false;
function toggleSound(){muted=!muted;$('soundBtn').classList.toggle('muted',muted);$('soundBtn').setAttribute('aria-label',muted?'Enable sound':'Mute sound');if(!muted)sound('level')}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('fullBtn').hidden=true}}
if(!document.fullscreenEnabled)$('fullBtn').hidden=true;
function menuState(){$('continue').classList.toggle('hidden',!saved());$('new').classList.toggle('primary',!saved());$('continue').classList.add('primary')}
menuState();for(let i=0;i<40;i++){let el=document.createElement('i');el.style.cssText='left:'+hash(i,3)*100+'%;bottom:'+hash(i,6)*38+'%;animation-delay:-'+hash(i,4)*15+'s;animation-duration:'+(5+hash(i,1)*8)+'s';$('motes').append(el)}
const guideText=`<div class="storyline"><h3>Your first lesson</h3><p>Walk forward toward the straw targets. Get within two metres, turn toward a post and strike three times. Find Rowan in the yard and use Interact to finish your lesson.</p></div>
<div class="listitem"><div><strong>Travel</strong><p>WASD or arrows to move, Shift to sprint, Space to jump. Drag the scene to look around, scroll to zoom. On mobile, steer with your left thumb and drag elsewhere to look.</p></div></div>
<div class="listitem"><div><strong>Fight</strong><p>Click or tap Strike. Chain up to three attacks. Hold the right mouse button or Guard to block incoming attacks from the front. Start guarding just before contact to parry, then strike for bonus damage. Q dodges. T locks onto a target. Use 1, 2 and 3 for class skills. Press V or tap Power for a heavy attack. Break a block to deal 40% extra damage while the enemy is exposed. A parry opens a counterattack.</p></div></div>
<div class="listitem"><div><strong>Meet the camp</strong><p>Press E beside someone to talk. Ask about threats for directions. At 30 trust a resident can accompany you locally. Speak to your companion again to order them to attack, guard you or hold position. Fast travel ends the outing.</p></div></div>
<div class="listitem"><div><strong>Build your character</strong><p>Use C for attributes, K for mastery, I for Gear, F to temper weapons, L for The Silent Bell, G for your guild, J for quests, M to travel and R for bonds. The demon realm opens at level 5. The menu includes three graphics modes. Performance reduces resolution and disables dynamic shadows. Balanced and High add real-time shadows when WebGL is available. Use B for a clear view.</p></div></div><p>Open Realms and track a relic to find ancient ruins. Tap the route to turn toward your destination. Recover the relic with Use or E to receive a permanent stat bonus.</p><p>Use the gold quest button to locate a target, travel or start a trial. H or the green cross drinks a healing tonic. In a trial, leave the red circle before it erupts. You can withdraw from the menu. Trials restart on reload.</p><p>Progress saves locally in this browser. Use the journey menu to export your save before changing devices.</p>`;
