// Only this browser can answer the launch prompt. Save files never supply the answer.
const ageKey183='ash-aether-adult-confirmation-1';
let confirmed183=false,resume183=null,offer183=null;
function gate183(next=null){
 if(confirmed183)return true;
 const el=$('age183');resume183=next;
 $('title').inert=true;el.hidden=false;
 if(el.showModal&&!el.open)el.showModal();
 $('decline183').focus?.();return false
}
function answer183(accept){
 const el=$('age183');if(el.hidden)return;
 const next=resume183;resume183=null;el.close?.();el.hidden=true;$('title').inert=false;
 if(accept!==true){$('new').focus?.();return}
 confirmed183=true;
 try{localStorage.setItem(ageKey183,'yes')}catch{}
 next?.()
}
function launch183(){
 try{confirmed183=localStorage.getItem(ageKey183)==='yes'}catch{confirmed183=false}
 $('age183').oncancel=e=>{e.preventDefault();answer183(false)};
 gate183()
}
function stage183(trust){
 return trust>=100?'Marriage proposal available':trust>=90?'Committed relationship':trust>=80?'Romance available':trust>=60?'Close friend':trust>=40?'Friend':trust>=20?'Acquaintance':'Stranger'
}
function status183(id,b){
 if(id===P.spouse)return 'Married';
 const r=P.profile.bonds[id];
 if(r?.romanceFlag&&b.value>=80)return b.value>=100&&!P.spouse?'Marriage proposal available':b.value>=90?'Committed relationship':'Dating';
 return b.value>=90?'Romance available':stage183(b.value)
}
function together183(a){
 return confirmed183&&adult14(a)&&a.kind==='npc'&&!!a.id&&!a.dead&&!a.away&&
  available13(a)&&getBond(a).value>=80&&relation12(a).boundary!=='off'&&
  !['Seeking shelter','Seeking safety'].includes(a.task)
}
function companion183(){
 if(!buddy||!confirmed183||!adult14(buddy)||buddy.dead||buddy.away||buddy.night183||!available13(buddy)||dist(P,buddy)>8||!sameRoom15(buddy))return false;
 const r=P.profile.bonds[buddy.id];
 return !!r?.romanceFlag&&!r.tension&&r.boundary!=='off'&&P.bonds[buddy.id]?.value>=90
}
function sceneMode183(a){
 return leased15()&&relation12(a).boundary!=='romantic'&&(a.trait!=='Reserved'||a.id===P.spouse)?'fade_to_black':'romantic'
}
function remember183(a,text){
 remember(a,text);const r=relation12(a);
 r.history=[...(r.history||[]),{day:P.day,text}].slice(-8)
}
function restoreMemories183(q){
 return {
  history:(Array.isArray(q.history)?q.history:[]).filter(m=>Number.isSafeInteger(m?.day)&&m.day>0&&typeof m.text==='string').slice(-8).map(m=>({day:m.day,text:m.text.slice(0,144)})),
  tension:['jealous','missed','heard'].includes(q.tension)?q.tension:'',
  reconcileDay:Number.isSafeInteger(q.reconcileDay)?q.reconcileDay:0
 }
}
function conflict183(a){
 const r=relation12(a);
 return r.tension==='jealous'?'I felt left out when you went on that date. Can we talk?':r.tension==='missed'?'I was looking forward to our supper. I wish you had come home.':r.tension==='heard'?'Thanks for listening. Let’s take a little time and talk tomorrow.':''
}
function consent183(a,kind){
 if(!confirmed183||!adult14(a)||!nearby13().includes(a)||!land14Safe())return 'Meet in person somewhere safe.';
 const b=getBond(a),r=relation12(a);
 if(!freeNight183(a))return 'I’m working tonight. Let’s talk on my next evening off.';
 if(!available13(a))return 'Your marriage is exclusive.';
 if(r.boundary==='off')return 'You agreed to keep things platonic.';
 if(b.value<80)return 'Reach 80 trust to ask for a date.';
 if(!together183(a))return 'I need some space right now.';
 if(conflict183(a))return conflict183(a);
 if(P.time<7||P.time>=22)return 'Let’s talk between 07:00 and 22:00.';
 if(a.trait==='Reserved'&&P.time<17)return 'I prefer a quiet evening. Ask after 17:00.';
 if(kind==='date'&&b.lastDate===P.day)return 'We’ve already had our date today.';
 if(kind==='marry'){
  if(P.spouse)return 'You are already married.';
  if(!r.romanceFlag)return 'Start a relationship before proposing.';
  if(b.value<100)return 'Proposals unlock at 100 trust.';
  if(P.gold<100)return 'Save 100 gold for the ceremony.'
 }
 return ''
}
function ask183(kind){
 const a=activeNpc;
 if(modal!=='dialogue'||!['date','marry'].includes(kind)||!adult14(a))return;
 const reason=consent183(a,kind);if(reason){getBond(a).answer=reason;renderPanel();return}
 offer183={id:a.id,kind,at:time9()};openPanel('offer183')
}
function proposal183(){
 const a=activeNpc,q=offer183;
 if(!q||!adult14(a)||a.id!==q.id)return '';
 const wedding=q.kind==='marry';
 const answer=wedding?'Yes. I want to build a life with you.':({Reserved:'Yes, somewhere quiet would be lovely.',Adventurous:'Yes! I know a path with a beautiful view.',Curious:'I’d love that. Tell me more about your travels.',Practical:'Yes. I’ve saved us a table.'})[a.trait]||'Yes. I would like that.';
 return bio13(a)+`<div class="where9"><h3>${wedding?'Marriage proposal':relation12(a).romanceFlag?'Another date':'Start dating'}</h3><p>“${answer}”</p><p>${wedding?'The ceremony costs 100 gold. You can buy a home together after the wedding.':'A shared date adds 10 trust. Nothing else is agreed to.'}</p></div><div class="row"><button onclick="offer183=null;openPanel('dialogue')">Not now</button><button class="primary" onclick="accept183()">${wedding?'Celebrate · 100 gold':'Go on a date'}</button></div>`
}
function accept183(){
 const a=activeNpc,q=offer183;offer183=null;
 if(modal!=='offer183'||!q||q.id!==a?.id||q.at!==time9()||consent183(a,q.kind))return;
 const b=getBond(a),r=relation12(a);
 if(q.kind==='date'){
  if(!P.profile.openMarriage)for(const [id,other] of Object.entries(P.profile.bonds)){
   if(id===a.id||!other.romanceFlag||other.tension||other.boundary==='off'||!adult14({...other.portrait,id})||!(P.bonds[id]?.value>=90))continue;
   other.tension='jealous';P.bonds[id].answer='I wanted to talk about our plans.'
  }
  b.lastDate=P.day;b.value=Math.min(100,b.value+10);r.romanceFlag=true;
  r.affinity=Math.max(b.value,r.affinity);
  b.answer='I’m glad we made time for each other.';
  remember183(a,'we shared a date in '+biome(a.x,a.z)+'.')
 }else{
  P.gold-=100;P.spouse=a.id;b.married=true;P.profile.openMarriage=false;
  remember183(a,'we exchanged our vows.');b.answer='Let’s choose a home together.'
 }
 save(true);openPanel('dialogue')
}
function resolve183(){
 const a=activeNpc;
 if(modal!=='dialogue'||!confirmed183||!adult14(a)||!nearby13().includes(a))return;
 const r=relation12(a),b=getBond(a);
 if(!r.tension)return;
 if(r.tension==='heard'){
  if(P.day<r.reconcileDay)return;
  r.tension='';b.answer='I’m glad we talked. Let’s make new plans together.';
  remember183(a,'we made peace and started again.')
 }else{
  r.tension='heard';r.reconcileDay=P.day+1;b.answer=conflict183(a);
  remember183(a,'we listened to each other.')
 }
 save(true);renderPanel()
}
function partner183(a){
 if(!confirmed183||!adult14(a))return '';
 const r=relation12(a),b=getBond(a),dating=consent183(a,'date'),wed=consent183(a,'marry');
 const issue=conflict183(a),near=modal==='dialogue',why=r.romanceFlag?boundary12(a):'';
 return `<section class="hearth"><h3>${esc(a.name)} · ${status183(a.id,b)}</h3>
 ${r.romanceFlag&&b.value>=90&&!a.court19&&!a.night183&&!a.courier13&&available13(a)&&!issue?'<p>Travel together within 8 m for 1 extra focus per second.</p>':''}
 <p>Trust ${b.value}/100 · Affinity ${r.affinity} · ${r.intimacyCount} shared evenings</p>
 ${issue?`<p>“${issue}”</p>${near?`<button onclick="resolve183()" ${r.tension==='heard'&&P.day<r.reconcileDay?'disabled':''}>${r.tension==='heard'?'Make peace':'Listen and apologize'}</button>`:''}`:''}
 ${near&&!issue?`<div class="row"><button onclick="say('date')" ${dating?'disabled':''}>Ask for a date</button>${!P.spouse?`<button onclick="say('marry')" ${wed?'disabled':''}>Propose · 100 gold</button>`:''}</div><p>${dating||(!P.spouse&&r.romanceFlag?wed:'')||'You can ask for a date.'}</p>`:''}
 ${r.romanceFlag&&!issue?`<p>${why||'“I’d love some quiet time together. Would you?”'}</p><button onclick="request12()" ${why?'disabled':''}>Ask to share the evening</button>`:''}
 ${r.history?.length?`<details class="fold182"><summary>Our memories</summary>${r.history.slice().reverse().map(m=>'<p>Day '+m.day+' · '+esc(m.text)+'</p>').join('')}</details>`:''}</section>`
}
